import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, CircleX, Clock3, Headphones, RotateCcw, Square } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { assessmentFields, type PracticeAssessmentInput, type ExerciseAttempt, type ExerciseDetail, type ExerciseSubmission } from '@english-checkpoint/shared';
import { isAxiosError } from 'axios';
import { useAttempt, useExercise, useListeningScript, useSubmitAttempt } from '../features/exercises/hooks';
import { dateLabel, hasRubric, scoreLabel, skills } from '../features/exercises/model';
import { AssessmentFields, AssessmentResult, validAssessment } from '../features/exercises/AssessmentFields';
import { DraftControls } from '../features/review/DraftControls';
import { SpeakingRecorder } from '../features/exercises/SpeakingRecorder';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';
import { Markdown } from '../features/learning/Markdown';
import { GradingNotice } from './ExercisesPage';

const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#173e43] px-5 py-3 font-semibold text-sm text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50';
const secondary = 'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-teal-800 hover:border-teal-400';
function ListeningPlayer({ exercise }: { exercise: ExerciseDetail }) {
  const script = useListeningScript(exercise.id);
  const alive = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;if ('speechSynthesis' in window) window.speechSynthesis.cancel();};}, []);
  async function listen() {
    setMessage('');
    if (!('speechSynthesis' in window)) {setMessage('Trình duyệt chưa hỗ trợ đọc văn bản. Hãy dùng nguồn nghe hoặc nhờ người đọc theo đề.');return;}
    try {
      const data=script.data ?? await script.mutateAsync();
      if (!alive.current) return;
      if (!data.script) {setMessage('Bài này chưa có kịch bản riêng để đọc tự động. Hãy dùng nguồn hoặc người đọc được chỉ định trong đề.');return;}
      window.speechSynthesis.cancel();
      const utterance=new SpeechSynthesisUtterance(data.script);
      utterance.lang='en-US';utterance.rate=0.85;
      utterance.onend=()=>{if(alive.current)setPlaying(false);};
      utterance.onerror=()=>{if(alive.current){setPlaying(false);setMessage('Không phát được giọng đọc. Hãy thử lại hoặc dùng nguồn nghe trong đề.');}};
      setPlaying(true);window.speechSynthesis.speak(utterance);
    } catch {if(alive.current)setMessage('Không tải được đoạn nghe. Hãy thử lại hoặc dùng nguồn được ghi trong đề.');}
  }
  return <div className="space-y-3 rounded-xl border border-slate-200 bg-[#f5f8fa] p-4"><p className="text-sm font-semibold">Nghe kịch bản bằng giọng đọc trình duyệt</p><p className="text-xs leading-5 text-slate-500">Nếu bài có kịch bản riêng, nghe hai lượt rồi ghi dữ liệu. Đây là giọng tổng hợp, không phải bản thu người bản xứ.</p><div className="flex flex-wrap gap-2"><button type="button" disabled={!exercise.grading_available||script.isPending||playing} onClick={()=>void listen()} className={primary}><Headphones size={17}/>{script.isPending?'Đang tải...':'Phát đoạn nghe'}</button>{playing && <button type="button" className={secondary} onClick={()=>{window.speechSynthesis.cancel();setPlaying(false);}}><Square size={15}/> Dừng</button>}</div>{message && <p role="status" className="text-sm text-slate-600">{message}</p>}</div>;
}
function AttemptResult({ attempt, exercise }: { attempt: ExerciseAttempt; exercise: ExerciseDetail }) {
  const response=attempt.response;
  return <section className="space-y-5 rounded-2xl border border-[#d4e7d8] bg-white p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="flex items-center gap-2 text-sm font-medium text-emerald-800"><CheckCircle2 size={19}/> Bài làm đã lưu</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-[#173e43]">{scoreLabel(attempt,exercise.rubric)}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{attempt.feedback}</p></div><span className="flex items-center gap-1.5 text-xs text-slate-500"><Clock3 size={14}/>{dateLabel(attempt.created_at)}</span></div>
    {response.mode==='quiz' ? <><ProgressBar value={attempt.question_count ? (attempt.correct_count??0)/attempt.question_count*100:0}/><div className="space-y-3">{response.review.map((review,i)=>{const question=exercise.questions.find(q=>q.id===review.questionId);return <div key={review.questionId} className={`rounded-xl border p-4 ${review.correct?'border-emerald-200 bg-emerald-50/40':'border-amber-200 bg-amber-50/40'}`}><h3 className="flex items-start gap-2 font-medium">{review.correct?<CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700"/>:<CircleX size={19} className="mt-0.5 shrink-0 text-amber-700"/>}<span>{i+1}. {question?.prompt??review.questionId}</span></h3><p className="mt-2 text-sm text-slate-600">Bạn chọn: {review.selected}. {question?.options.find(o=>o.id===review.selected)?.text}</p><p className="mt-1 text-sm font-semibold text-teal-800">Đáp án: {review.answer}. {question?.options.find(o=>o.id===review.answer)?.text}</p><p className="mt-2 text-sm leading-6 text-slate-700">{review.explanation}</p></div>})}</div></>:response.mode==='practice'?<div className="space-y-4"><div className="rounded-xl bg-slate-50 p-4"><h3 className="font-semibold text-sm">Bài làm của bạn</h3><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6">{response.text}</p></div>{attempt.rubric_scores&&hasRubric(exercise.rubric)&&<div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold text-sm">Điểm tự đánh giá</h3>{exercise.rubric.criteria.map(c=><div key={c.id} className="mt-3 flex justify-between gap-3 text-sm text-slate-600"><span>{c.label}</span><span className="font-semibold text-teal-800">{attempt.rubric_scores?.[c.id]??0}/{c.max}</span></div>)}</div>}{response.assessment&&<AssessmentResult assessment={response.assessment}/>} {response.references.length>0?<section className="space-y-4"><h3 className="font-semibold">Nội dung tham khảo</h3>{response.references.map((reference,i)=><div key={i} className="rounded-xl border border-slate-200 p-4"><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal-800">{reference.kind==='script'?'Kịch bản nghe':reference.kind==='model'?'Bài mẫu':'Đáp án / gợi ý'}</p><Markdown text={reference.markdown}/></div>)}</section>:<p className="text-sm text-slate-500">Bài này không có nội dung tham khảo riêng. Hãy đối chiếu với đề bài và giáo trình.</p>}</div>:null}
  </section>;
}
function ExerciseWorkspace({ exercise }: { exercise: ExerciseDetail }) {
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [note,setNote]=useState('');
  const [scores,setScores]=useState<Record<string,number>>({});
  const [assessment,setAssessment]=useState<PracticeAssessmentInput>({});
  const [requestId,setRequestId]=useState(()=>crypto.randomUUID());
  const [started,setStarted]=useState(()=>Date.now());
  const [current,setCurrent]=useState<string|null>(null);
  const [submitted,setSubmitted]=useState<ExerciseAttempt|null>(null);
  const submit=useSubmitAttempt(exercise.id);
  const past=useAttempt(exercise.id,current);
  const shown=submitted??past.data;
  const {icon:Icon,label,color}=skills[exercise.kind];
  const rubric=hasRubric(exercise.rubric)?exercise.rubric:null;
  const isQuiz=exercise.kind==='quiz';
  const answered=Object.keys(answers).length;
  const ready=isQuiz?exercise.questions.length>0&&answered===exercise.questions.length:Boolean(note.trim())&&validAssessment(assessment,exercise)&&(!rubric||rubric.criteria.every(c=>Object.hasOwn(scores,c.id)));
  function reset(){setCurrent(null);setSubmitted(null);setAnswers({});setNote('');setScores({});setAssessment({});setRequestId(crypto.randomUUID());setStarted(Date.now());submit.reset();}
  function resumeAssessment(attempt:ExerciseAttempt){if(attempt.response.mode!=='practice')return;const {email_word_count: _wordCount,...saved}=attempt.response.assessment??{};void _wordCount;reset();setNote(attempt.response.text);setScores(attempt.rubric_scores??{});setAssessment(saved);}
  async function onSubmit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!ready||!exercise.grading_available||submit.isPending)return;
    const common={request_id:requestId,duration_seconds:Math.min(86400,Math.max(0,Math.floor((Date.now()-started)/1000)))};
    const payload:ExerciseSubmission=isQuiz?{...common,mode:'quiz',answers}:{...common,mode:'practice',text:note.trim(),rubric_scores:scores,assessment};
    try{const result=await submit.mutateAsync(payload);setSubmitted(result);setCurrent(null);}catch{/* Mutation renders the error. Keep request_id for safe retry. */}
  }
  return <div className="space-y-5"><nav className="flex flex-wrap items-center gap-3 text-sm"><Link to={exercise.checkpoint_code?'/checkpoints':'/exercises'} className="flex items-center gap-1 font-medium text-teal-800"><ArrowLeft size={16}/> {exercise.checkpoint_code?'Mốc đánh giá':'Thư viện bài tập'}</Link>{exercise.session_code&&<Link to={`/roadmap/${exercise.session_code.split('-')[0]}/${exercise.session_code}`} className="text-slate-500 hover:text-teal-800">Về buổi học {exercise.session_code}</Link>}</nav>
    <header className="flex items-start gap-4"><span className={`grid size-12 shrink-0 place-items-center rounded-xl ${color}`}><Icon size={24}/></span><div><p className="text-xs font-medium text-slate-500">{label} · {exercise.session_code??'Đánh giá đầu vào'}</p><h1 className="mt-1 text-3xl font-bold tracking-tight">{exercise.title}</h1></div></header>{!exercise.grading_available&&<GradingNotice/>}
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_280px]"><div className="min-w-0 space-y-5">
    <section className="space-y-3 rounded-2xl border border-[#e0e7e3] bg-white p-5 sm:p-7"><h2 className="font-semibold text-lg">Yêu cầu bài tập</h2><Markdown text={exercise.prompt_markdown}/></section>
    {shown?<><AttemptResult attempt={shown} exercise={exercise}/>{shown.response.mode==='practice'&&assessmentFields(exercise.id,exercise.kind).length>0&&<button type="button" onClick={()=>resumeAssessment(shown)} className={secondary}>Bổ sung tự đánh giá (nộp lần mới)</button>}<Link to="/journal" className={secondary}>Ghi lỗi vào nhật ký <ArrowRight size={16}/></Link><button type="button" onClick={reset} className={primary}><RotateCcw size={17}/> Làm lại bài</button></>:current?(past.isError?<ErrorState title="Không tải được kết quả" retry={()=>void past.refetch()}/>:<LoadingState/>):
      <form onSubmit={event=>void onSubmit(event)} className="space-y-5 rounded-2xl border border-[#e0e7e3] bg-white p-5 sm:p-7">{isQuiz?<><div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Chọn đáp án</h2><span className="text-sm font-medium text-teal-800">{answered}/{exercise.questions.length} câu</span></div><ProgressBar value={exercise.questions.length?answered/exercise.questions.length*100:0}/>
      {exercise.questions.map((question,i)=><fieldset key={question.id} disabled={submit.isPending} className="space-y-2 rounded-xl border border-slate-200 p-4"><legend className="px-2 text-sm font-medium text-slate-500">Câu {i+1}</legend><p className="mb-3 font-semibold">{question.prompt}</p>{question.options.map(option=><label key={option.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-6 ${answers[question.id]===option.id?'border-teal-700 bg-teal-50 text-teal-950':'border-slate-200 hover:bg-slate-50'}`}><input type="radio" className="mt-1.5 accent-teal-700" name={question.id} value={option.id} checked={answers[question.id]===option.id} onChange={()=>setAnswers(prev=>({...prev,[question.id]:option.id}))}/><span><span className="mr-2 font-semibold">{option.id}.</span>{option.text}</span></label>)}</fieldset>)}</>:<>
      {(exercise.kind==='listening'||['T04-checkpoint','T12-final-speaking','T12-final-writing'].includes(exercise.id))&&<ListeningPlayer exercise={exercise}/>}
      {exercise.kind==='speaking'&&<SpeakingRecorder/>}
      <label className="block text-sm font-medium">{exercise.kind==='speaking'?'Ghi lại nội dung bạn đã nói hoặc ghi chú tự đánh giá':'Bài làm của bạn'}<textarea value={note} maxLength={8000} rows={8} required disabled={submit.isPending} onChange={e=>setNote(e.target.value)} placeholder={exercise.kind==='speaking'?'Viết nội dung đã thực hành, hoặc nhận xét sau khi nói...':'Nhập câu trả lời của bạn tại đây...'} className="mt-2 w-full resize-y rounded-xl border border-slate-300 p-3 text-[15px] leading-6 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10"/><span className="mt-1 block text-right text-xs text-slate-400">{note.length}/8000</span></label>
      <DraftControls exerciseId={exercise.id} kind={exercise.kind} note={note} onLoad={setNote}/><AssessmentFields exercise={exercise} value={assessment} onChange={setAssessment} note={note} disabled={submit.isPending}/>
      {rubric&&<section className="space-y-4 rounded-xl border border-slate-200 p-4"><div><h3 className="font-semibold">Tự đánh giá theo rubric</h3><p className="mt-1 text-sm leading-6 text-slate-500">Chọn điểm cho từng tiêu chí dựa trên bài làm thực tế. Không phải điểm AI chấm.</p></div>{rubric.criteria.map(c=><fieldset disabled={submit.isPending} className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3" key={c.id}><legend className="sr-only">{c.label}</legend><span className="text-sm font-medium">{c.label}</span><div className="flex gap-2">{Array.from({length:c.max+1},(_,i)=><label key={i} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${scores[c.id]===i?'border-teal-700 bg-teal-50 font-semibold text-teal-900':'border-slate-200 text-slate-600'}`}><input type="radio" name={'criterion-'+c.id} className="sr-only" checked={scores[c.id]===i} onChange={()=>setScores(prev=>({...prev,[c.id]:i}))}/>{i}</label>)}</div></fieldset>)}<p className="text-right text-sm font-medium text-teal-800">Điểm tự chấm: {Object.values(scores).reduce((a,b)=>a+b,0)}/{rubric.maxScore}</p></section>}</>}
      {submit.isError&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-800">{isAxiosError(submit.error)&&submit.error.response?.status===503?'Dịch vụ chấm bài chưa được cấu hình.':isAxiosError(submit.error)&&submit.error.response?.status===400?'Kiểm tra lại đáp án hoặc điểm tự đánh giá.':'Không xác nhận được lần nộp bài. Hãy thử nộp lại; hệ thống không tạo bản ghi trùng.'}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4"><p className="max-w-sm text-xs leading-5 text-slate-500">Kết quả sẽ được lưu vào tài khoản của bạn khi bấm nộp bài.</p><button type="submit" disabled={!ready||!exercise.grading_available||submit.isPending} className={primary}>{submit.isPending?'Đang lưu bài...':'Nộp bài'}<ArrowRight size={17}/></button></div></form>}
    </div><aside className="space-y-3 rounded-2xl border border-[#e0e7e3] bg-white p-4 xl:sticky xl:top-24"><div className="flex items-center justify-between gap-2"><h2 className="font-semibold">Lịch sử làm bài</h2><Clock3 size={17} className="text-slate-400"/></div><p className="text-xs text-slate-500">Tối đa 30 lần gần nhất.</p>{exercise.attempts.length? <div className="space-y-2">{exercise.attempts.map((a,i)=><button type="button" key={a.id} onClick={()=>{setCurrent(a.id);setSubmitted(null);}} disabled={submit.isPending} className={`w-full rounded-xl border p-3 text-left ${(shown?.id??current)===a.id?'border-teal-500 bg-teal-50':'border-slate-200 hover:bg-slate-50'}`}><p className="text-sm font-medium">{i===0?'Gần nhất':dateLabel(a.created_at)}</p><p className="mt-1 text-xs text-teal-800">{scoreLabel(a,exercise.rubric)} · {i===0?dateLabel(a.created_at):''}</p></button>)}</div>:<p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-500">Chưa có lần nộp bài nào.</p>}{(current||submitted)&&<button type="button" className={secondary} onClick={reset}><RotateCcw size={16}/> Bài làm mới</button>}</aside></div></div>;
}
export function ExercisePage(){
  const {exerciseId=''}=useParams();
  const query=useExercise(exerciseId);
  if(query.isPending)return <LoadingState/>;
  if(query.isError)return <ErrorState title="Không tải được bài tập" retry={()=>void query.refetch()}/>;
  return <ExerciseWorkspace key={exerciseId} exercise={query.data}/>;
}
