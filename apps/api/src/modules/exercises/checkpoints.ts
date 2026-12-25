import type { CheckpointCode, CheckpointCriterion, CheckpointEvaluation, CheckpointReport, ExerciseAttempt, PracticeAssessment } from '@english-checkpoint/shared';

export type CheckpointAttempt = Pick<ExerciseAttempt, 'correct_count' | 'question_count' | 'rubric_scores' | 'response'>;
export const checkpointCodes: CheckpointCode[] = ['placement', 'week4', 'week8', 'week12'];
export function evaluateCheckpoints(attempts: ReadonlyMap<string, CheckpointAttempt>): CheckpointReport {
  const assessment = (id: string): PracticeAssessment => {
    const response = attempts.get(id)?.response;
    return response?.mode === 'practice' ? response.assessment ?? {} : {};
  };
  const criterion = (id: string, exercise_id: string, label: string, target: string, value: string | null, met: boolean): CheckpointCriterion =>
    ({ id, exercise_id, label, target, value, state: value === null ? 'missing' : met ? 'met' : 'not_met' });
  const num = (id: string, exercise: string, label: string, target: string, n: number | undefined | null, pass: (n:number)=>boolean, suffix='') =>
    criterion(id, exercise, label, target, typeof n === 'number' && Number.isFinite(n) ? n+suffix : null, typeof n === 'number' && pass(n));
  const rubric = (id: string) => {
    const scores = attempts.get(id)?.rubric_scores;
    return scores && Object.keys(scores).length === 4 && Object.values(scores).every(s=>Number.isInteger(s)&&s>=0&&s<=2) ? Object.values(scores).reduce((a,b)=>a+b,0) : null;
  };
  const rubricCriterion = (id:string) => num(id+'-rubric',id,'Điểm tự đánh giá','≥ 6/8',rubric(id),n=>n>=6,'/8');
  const accuracy = (id:string) => num(id+'-accuracy',id,'Độ chính xác','2/2',attempts.get(id)?.rubric_scores?.accuracy,n=>n===2,'/2');
  const speech = (id:string,min:number,max?:number) => num(id+'-speech',id,'Thời lượng nói',max===undefined?`≥ ${min} giây`:`${min}–${max} giây`,assessment(id).speaking_seconds,n=>n>=min&&(max===undefined||n<=max),' giây');
  const listen = (id:string) => num(id+'-listen',id,'Dữ liệu nghe đúng','≥ 9/10',assessment(id).listening_total===10?assessment(id).listening_correct:null,n=>n>=9,'/10');
  const yes = (id:string,field:'schedule_day'|'schedule_time'|'schedule_timezone'|'pending_status_confirmed',label:string) => {
    const v=assessment(id)[field];return criterion(id+'-'+field,id,label,'Có',typeof v==='boolean'?(v?'Có':'Không'):null,v===true);
  };
  const schedule = ['schedule_day','schedule_time','schedule_timezone'] as const;
  const scheduling=schedule.map((field,i)=>yes('T04-checkpoint',field,['Chốt ngày','Chốt giờ','Chốt múi giờ'][i]!));
  const quiz=attempts.get('placement-quiz');
  const quizScore=quiz?.question_count===10 ? quiz.correct_count : null;
  const placementCore=[
    num('placement-quiz','placement-quiz','Trắc nghiệm đầu vào','≥ 8/10 để vào tuần 5',quizScore,n=>n>=8,'/10'),
    listen('placement-listening'),speech('placement-speaking',30),rubricCriterion('placement-speaking'),
    criterion('placement-writing','placement-writing','Bài viết đầu vào','Đã nộp',attempts.has('placement-writing')?'Đã nộp':null,attempts.has('placement-writing')),
  ];
  let recommendation: CheckpointEvaluation['recommendation']=null;
  if (placementCore.every(c=>c.state!=='missing')) {
    if (quizScore!<=5 || assessment('placement-speaking').speaking_seconds!<30) recommendation='week1';
    else if (quizScore!>=8 && placementCore.every(c=>c.state==='met') && scheduling.every(c=>c.state==='met')) recommendation='week5';
    else recommendation='review_weeks1_4';
  }
  const placement: CheckpointEvaluation={code:'placement',status:recommendation?'assessed':'pending',recommendation,
    criteria:[...placementCore,...scheduling],explanation:recommendation==='week5'?'Đủ điều kiện bắt đầu tuần 5.':recommendation==='week1'?'Nên bắt đầu từ tuần 1 để củng cố nền tảng.':recommendation==='review_weeks1_4'?'Nên ôn tuần 1–4; chỉ chuyển tuần 5 khi đạt các tiêu chí nâng cao và đủ thông tin chốt lịch.':'Hoàn thành bài đầu vào để nhận gợi ý lộ trình.'};
  const result=(code:CheckpointCode,criteria:CheckpointCriterion[]):CheckpointEvaluation=>({code,criteria,status:criteria.some(c=>c.state==='missing')?'pending':criteria.every(c=>c.state==='met')?'passed':'needs_review'});
  return {checkpoints:[placement,
    result('week4',[speech('T04-checkpoint',45,60),rubricCriterion('T04-checkpoint'),listen('T04-checkpoint'),...scheduling]),
    result('week8',[speech('T08-checkpoint',60,90),rubricCriterion('T08-checkpoint'),accuracy('T08-checkpoint'),num('week8-measure','T08-checkpoint','Phân loại kết quả đo','≥ 4/5',assessment('T08-checkpoint').measurement_correct,n=>n>=4,'/5')]),
    result('week12',[num('week12-words','T12-final-writing','Số từ thân email','80–120 từ',assessment('T12-final-writing').email_word_count,n=>n>=80&&n<=120,' từ'),rubricCriterion('T12-final-writing'),accuracy('T12-final-writing'),yes('T12-final-writing','pending_status_confirmed','Email: nêu đúng lô đang xem xét'),speech('T12-final-speaking',120,180),rubricCriterion('T12-final-speaking'),accuracy('T12-final-speaking'),yes('T12-final-speaking','pending_status_confirmed','Cuộc gọi: nêu đúng lô đang xem xét')]),
  ]};
}
