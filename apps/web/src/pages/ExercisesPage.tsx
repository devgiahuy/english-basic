import { useState } from 'react';
import { ArrowRight, CheckCircle2, Search, Target, Layers3 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import type { CheckpointCode, ExerciseKind, ExerciseSummary } from '@english-checkpoint/shared';
import { useCheckpoints, useExercises } from '../features/exercises/hooks';
import { checkpointStatusLabel, dateLabel, scoreLabel, skills } from '../features/exercises/model';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';

const stages: { code: CheckpointCode; title: string; description: string }[] = [
  { code: 'placement', title: 'Đánh giá đầu vào', description: 'Xác định khả năng hiện tại trước khi học.' },
  { code: 'week4', title: 'Checkpoint tuần 4', description: 'Giới thiệu bản thân, nghe dữ liệu và chốt lịch.' },
  { code: 'week8', title: 'Checkpoint tuần 8', description: 'Mô tả lỗi, đọc thông số và báo cáo kết quả.' },
  { code: 'week12', title: 'Checkpoint cuối khóa', description: 'Viết email và thực hành cuộc gọi tổng hợp.' },
];
export function GradingNotice() {
  return <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Bạn vẫn có thể xem đề bài. Để nộp bài và xem kết quả, cần cấu hình SUPABASE_SECRET_KEY ở Node.js API rồi khởi động lại server.</div>;
}
function ExerciseCard({ exercise }: { exercise: ExerciseSummary }) {
  const { icon: Icon, label, color } = skills[exercise.kind];
  return <Link to={`/exercises/${exercise.id}`} className="group flex min-h-44 flex-col rounded-2xl border border-[#e0e7e3] bg-white p-5 transition hover:border-teal-400 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-teal-700">
    <div className="flex items-start justify-between gap-2"><span className={`grid size-10 place-items-center rounded-xl ${color}`}><Icon size={20}/></span>{exercise.latest_attempt ? <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800"><CheckCircle2 size={13}/> {scoreLabel(exercise.latest_attempt, exercise.rubric)}</span> : <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">Chưa làm</span>}</div>
    <p className="mt-3 text-xs font-medium text-slate-500">{label} · {exercise.session_code ?? 'Đánh giá đầu vào'}</p>
    <h3 className="mt-1 text-[17px] font-semibold tracking-tight">{exercise.title}</h3>
    <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-medium text-teal-800"><span>{exercise.latest_attempt ? `Lần gần nhất: ${dateLabel(exercise.latest_attempt.created_at)}` : 'Bắt đầu luyện tập'}</span><ArrowRight size={17} className="shrink-0 transition group-hover:translate-x-1"/></div>
  </Link>;
}

export function ExercisesPage() {
  const query = useExercises();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState<ExerciseKind | 'all'>('all');
  const [status, setStatus] = useState('all');
  const session = params.get('session') ?? '';
  const week = params.get('week') ?? '';
  if (query.isPending) return <LoadingState/>;
  if (query.isError) return <ErrorState title="Không tải được bài tập" retry={() => void query.refetch()}/>;
  const exercises = query.data.exercises;
  const terms = search.trim().toLocaleLowerCase('vi');
  const visible = exercises.filter(e => (kind === 'all' || e.kind === kind) && (!session || e.session_code === session) && (!week || e.session_code?.startsWith(week + '-')) && (status === 'all' || Boolean(e.latest_attempt) === (status === 'done')) && (!terms || [e.title, e.id, skills[e.kind].label].some(t => t.toLocaleLowerCase('vi').includes(terms))));
  const completed = exercises.filter(e => e.latest_attempt).length;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold tracking-tight">Bài tập luyện tập</h1><p className="mt-2 text-sm text-slate-500">Luyện 4 kỹ năng và củng cố ngôn ngữ theo từng tuần học.</p></div><Link to="/checkpoints" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-teal-800"><Target size={17}/> Xem checkpoint</Link></div>
    {!query.data.grading_available && <GradingNotice/>}
    <section className="grid gap-4 sm:grid-cols-[1fr_1fr]"><div className="rounded-2xl border border-[#e0e7e3] bg-white p-5"><div className="flex items-center justify-between text-sm text-slate-500"><span>Bài đã luyện</span><Layers3 size={18} className="text-teal-700"/></div><p className="mt-2 text-3xl font-bold text-[#173e43]">{completed}<span className="text-lg font-medium text-slate-400"> / {exercises.length}</span></p><ProgressBar value={exercises.length ? completed / exercises.length * 100 : 0} className="mt-3"/></div><div className="rounded-2xl bg-[#173e43] p-5 text-white"><p className="text-sm text-teal-100">Luyện theo mục tiêu</p><p className="mt-2 text-xl font-semibold">Mỗi bài là một lần tiến bộ</p><p className="mt-2 text-sm leading-5 text-teal-50/80">Xem lại kết quả, học từ đáp án và thử lại bất cứ lúc nào.</p></div></section>
    <section className="space-y-4"><div className="flex flex-wrap gap-2">{(['all', ...Object.keys(skills)] as (ExerciseKind|'all')[]).map(k => <button key={k} onClick={() => setKind(k)} type="button" aria-pressed={kind === k} className={`rounded-full border px-4 py-2 text-sm font-medium ${kind === k ? 'border-teal-800 bg-teal-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300'}`}>{k === 'all' ? 'Tất cả kỹ năng' : skills[k].label}</button>)}</div>
    <div className="flex flex-wrap items-center gap-3"><label className="flex min-w-48 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-500"><Search size={18}/><input aria-label="Tìm bài tập" placeholder="Tìm bài tập..." value={search} onChange={e=>setSearch(e.target.value)} className="w-full text-sm outline-none"/></label><select aria-label="Tuần học" value={week} onChange={e=>{const next=new URLSearchParams(params); next.delete('session'); if(e.target.value) next.set('week',e.target.value); else next.delete('week'); setParams(next);}} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="">Tất cả tuần</option>{Array.from({length:12},(_,i)=>{const v=`T${String(i+1).padStart(2,'0')}`;return <option key={v} value={v}>Tuần {i+1}</option>})}</select><select aria-label="Trạng thái" value={status} onChange={e=>setStatus(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="all">Mọi trạng thái</option><option value="new">Chưa làm</option><option value="done">Đã làm</option></select>{session && <button type="button" className="rounded-full bg-teal-100 px-3 py-2 text-sm text-teal-900" onClick={()=>{const next=new URLSearchParams(params);next.delete('session');setParams(next);}}>Buổi {session} ×</button>}</div>
    <p className="text-sm text-slate-500">{visible.length} bài tập</p>
    {visible.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{visible.map(e=><ExerciseCard key={e.id} exercise={e}/>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-9 text-center text-sm text-slate-500">Không có bài tập phù hợp. Hãy thử thay đổi bộ lọc.</div>}
    </section></div>;
}
export function CheckpointsPage() {
  const query = useExercises(), report = useCheckpoints();
  if (query.isPending || report.isPending) return <LoadingState/>;
  if (query.isError || report.isError) return <ErrorState title="Không tải được checkpoint" retry={()=>{void query.refetch();void report.refetch();}}/>;
  return <div className="space-y-6"><header><h1 className="text-3xl font-bold tracking-tight">Mốc đánh giá</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Kết quả dựa trên lần nộp gần nhất, điểm trắc nghiệm và chỉ số do bạn tự đánh giá. Đây không phải chứng nhận trình độ. Bài cũ thiếu số liệu cần được bổ sung.</p></header>
  {!query.data.grading_available && <GradingNotice/>}
  {stages.map(stage=>{
    const items=query.data.exercises.filter(e=>e.checkpoint_code===stage.code);
    const done=items.filter(e=>e.latest_attempt).length;
    const result=report.data.checkpoints.find(c=>c.code===stage.code);
    const status=result?.status??'pending';
    return <section key={stage.code} className="space-y-4 rounded-2xl border border-[#e0e7e3] bg-[#edf4ef] p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold">{stage.title}</h2><p className="mt-1 text-sm text-slate-600">{stage.description}</p></div><div className="min-w-32"><span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${status==='passed'||status==='assessed'?'bg-emerald-100 text-emerald-800':status==='needs_review'?'bg-amber-100 text-amber-900':'bg-white text-slate-600'}`}>{checkpointStatusLabel(status)}</span><p className="mb-2 mt-2 text-xs text-slate-600">{done}/{items.length} bài đã nộp</p><ProgressBar value={items.length?done/items.length*100:0}/></div></div>
      {result?.explanation&&<p className="rounded-lg border border-teal-100 bg-white p-3 text-sm font-medium text-teal-900">{result.explanation}</p>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {result?.criteria.map(c=><Link key={c.id} to={'/exercises/'+c.exercise_id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-b border-slate-100 px-4 py-3 last:border-b-0 hover:bg-slate-50"><span className="text-sm font-medium">{c.label}</span><span className={`text-right text-xs font-semibold ${c.state==='met'?'text-emerald-700':c.state==='not_met'?'text-amber-800':'text-slate-500'}`}>{c.state==='met'?'Đạt':c.state==='not_met'?'Chưa đạt':'Thiếu dữ liệu'}</span><span className="text-xs text-slate-500">Mục tiêu: {c.target}</span><span className="text-right text-xs text-slate-600">{c.value??'—'}</span></Link>)}
      </div>
      {items.length?<div className="grid gap-3 sm:grid-cols-2">{items.map(e=><ExerciseCard key={e.id} exercise={e}/>)}</div>:<p className="text-sm text-slate-500">Chưa có bài đánh giá ở mốc này.</p>}
    </section>
  })}</div>;
}
