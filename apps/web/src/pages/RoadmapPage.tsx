import { useState } from 'react';
import { BookOpen, Search, Target } from 'lucide-react';
import type { StudyStatus } from '@english-checkpoint/shared';
import { useRoadmap } from '../features/learning/hooks';
import { ErrorState, LessonCard, LoadingState, ProgressBar } from '../features/learning/components';
import { lessonStage, lessonStatus, percent, stages, statusLabel } from '../features/learning/model';

export function RoadmapPage() {
  const data = useRoadmap();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StudyStatus | 'all'>('all');
  if (data.isPending) return <LoadingState/>;
  if (data.isError) return <ErrorState retry={() => void data.refetch()}/>;
  const { lessons, completed_sessions, total_sessions } = data.data;
  const normalize = (value: string) => value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const filtered = lessons.filter(lesson => (status === 'all' || status === lessonStatus(lesson)) && normalize(`${lesson.title} ${lesson.objective} ${lesson.code} ${lesson.week_number}`).includes(normalize(search.trim())));
  return <div className="space-y-8"><div><h1 className="text-3xl font-bold tracking-tight sm:text-[35px]">Lộ trình học tiếng Anh</h1><p className="mt-2 text-sm leading-6 text-slate-500">{lessons.length} tuần · {total_sessions} buổi học · Từ giao tiếp cơ bản đến tiếng Anh QA/QC.</p></div>
    <section className="flex flex-col gap-4 rounded-2xl border border-[#e0e7e3] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div className="flex items-center gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e4f1e9] text-teal-800"><Target size={24}/></span><div><p className="font-semibold">Tiến độ lộ trình</p><p className="mt-1 text-sm text-slate-500">{completed_sessions}/{total_sessions} buổi đã hoàn thành</p></div></div><div className="flex items-center gap-3 sm:w-1/3"><div className="flex-1"><ProgressBar value={percent(completed_sessions, total_sessions)}/></div><span className="font-semibold text-teal-800">{percent(completed_sessions, total_sessions)}%</span></div></section>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><label className="flex max-w-md flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3"><Search size={18} className="text-slate-400"/><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm kiếm bài học..." aria-label="Tìm kiếm bài học" className="w-full bg-transparent text-sm outline-none"/></label><label className="flex items-center gap-2 text-sm text-slate-500">Trạng thái<select value={status} onChange={e=>setStatus(e.target.value as typeof status)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700"><option value="all">Tất cả</option>{Object.entries(statusLabel).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
    {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><BookOpen size={28} className="mx-auto text-slate-400"/><p className="mt-4 font-semibold">Không tìm thấy bài học phù hợp</p><button onClick={()=>{setSearch('');setStatus('all')}} className="mt-3 text-sm font-semibold text-teal-800 underline">Xóa bộ lọc</button></div>}
    {stages.map(stage => { const group = filtered.filter(lesson => lessonStage(lesson.week_number).id === stage.id); if (!group.length) return null; return <section key={stage.id}><div className="mb-4 flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e6eeea] text-sm font-semibold text-teal-900">{stage.id}</span><div><h2 className="text-xl font-semibold tracking-tight">{stage.title}</h2><p className="mt-1 text-sm text-slate-500">{stage.description}</p></div></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{group.map(lesson => <LessonCard key={lesson.code} lesson={lesson}/>)}</div></section>})}
  </div>;
}
