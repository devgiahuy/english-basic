import { assessmentFields, countEmailWords, fixedListeningTotal, type ExerciseDetail, type PracticeAssessment, type PracticeAssessmentInput } from '@english-checkpoint/shared';

type NumericKey = 'speaking_seconds'|'listening_correct'|'listening_total'|'measurement_correct';
type BooleanKey = 'schedule_day'|'schedule_time'|'schedule_timezone'|'pending_status_confirmed';
const numberLabels: Record<NumericKey,string> = {speaking_seconds:'Thời lượng nói thực tế (giây)',listening_correct:'Số dữ liệu nghe đúng',listening_total:'Tổng số dữ liệu nghe',measurement_correct:'Số phép phân loại kết quả đo đúng (0–5)'};
const boolLabels: Record<BooleanKey,string> = {schedule_day:'Tin nhắn chốt đúng ngày',schedule_time:'Tin nhắn chốt đúng giờ',schedule_timezone:'Tin nhắn chốt đúng múi giờ',pending_status_confirmed:'Nêu đúng trạng thái lô đang chờ xem xét'};
const inputClass='mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-700';
export function validAssessment(value:PracticeAssessmentInput, exercise:ExerciseDetail) {
  const fields=assessmentFields(exercise.id,exercise.kind);
  return Object.entries(value).every(([key,v])=>v===undefined || (new Set<string>(fields).has(key)&& (typeof v==='boolean'||(Number.isInteger(v)&&typeof v==='number'&&v>=0&&v<=(key==='speaking_seconds'?3600:key==='measurement_correct'?5:100))))) &&
    (value.listening_correct===undefined&&value.listening_total===undefined || (value.listening_correct!==undefined&&value.listening_total!==undefined&&value.listening_total>0&&value.listening_correct<=value.listening_total));
}
export function AssessmentFields({exercise, value, onChange, note, disabled}:{exercise:ExerciseDetail;value:PracticeAssessmentInput;onChange:(v:PracticeAssessmentInput)=>void;note:string;disabled:boolean}) {
  const fields=assessmentFields(exercise.id,exercise.kind);
  if(!fields.length)return null;
  const fixed=fixedListeningTotal(exercise.id);
  function setNumber(key:NumericKey, raw:string){
    const next={...value};
    if(raw==='')delete next[key];else next[key]=Number(raw);
    if(key==='listening_correct'&&fixed!==undefined){if(raw==='')delete next.listening_total;else next.listening_total=fixed;}
    onChange(next);
  }
  return <fieldset disabled={disabled} className="space-y-4 rounded-xl border border-slate-200 p-4">
    <legend className="px-2 font-semibold">Chỉ số thực hành</legend>
    <p className="text-sm leading-6 text-slate-500">Tự đối chiếu với đề và đáp án. Có thể bỏ trống khi chưa biết; mốc đánh giá sẽ chờ đủ dữ liệu. Sau khi xem kết quả, bạn có thể bổ sung và nộp lại.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      {fields.filter((key):key is NumericKey=>key in numberLabels).filter(key=>key!=='listening_total'||fixed===undefined).map(key=><label key={key} className="text-sm font-medium">{numberLabels[key]}{key==='listening_correct'&&fixed!==undefined?` / ${fixed}`:''}<input type="number" min={key==='listening_total'?1:0} max={key==='speaking_seconds'?3600:key==='measurement_correct'?5:key==='listening_correct'&&fixed!==undefined?fixed:100} step={1} placeholder="Chưa xác định" value={value[key]??''} onChange={e=>setNumber(key,e.target.value)} className={inputClass}/></label>)}
      {fields.filter((key):key is BooleanKey=>key in boolLabels).map(key=><label key={key} className="text-sm font-medium">{boolLabels[key]}<select value={value[key]===undefined?'':String(value[key])} onChange={e=>{const next={...value};if(e.target.value==='')delete next[key];else next[key]=e.target.value==='true';onChange(next);}} className={inputClass}><option value="">Chưa xác định</option><option value="true">Có</option><option value="false">Không</option></select></label>)}
    </div>
    {exercise.id==='T12-final-writing'&&<p className="rounded-lg bg-teal-50 p-3 text-sm text-teal-900">Thân email: <strong>{countEmailWords(note)} từ</strong> / mục tiêu 80–120 từ. Nhập Subject, lời chào và chữ ký trên dòng riêng để đếm đúng.</p>}
    {!validAssessment(value,exercise)&&<p role="alert" className="text-sm text-red-700">Kiểm tra số liệu: nhập cả số đúng và tổng số, số đúng không vượt quá tổng.</p>}
  </fieldset>;
}
export function AssessmentResult({assessment}:{assessment:PracticeAssessment}){
  return <div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold text-sm">Chỉ số thực hành đã lưu</h3><dl className="mt-2 space-y-2 text-sm">{Object.entries(assessment).map(([key,value])=><div key={key} className="flex justify-between gap-3"><dt className="text-slate-600">{numberLabels[key as NumericKey]??boolLabels[key as BooleanKey]??(key==='email_word_count'?'Số từ thân email':key)}</dt><dd className="font-semibold text-teal-800">{typeof value==='boolean'?(value?'Có':'Không'):value}</dd></div>)}</dl></div>;
}
