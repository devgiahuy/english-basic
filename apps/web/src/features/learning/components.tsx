import type { LessonOverview, StudyStatus } from '@english-checkpoint/shared';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, Circle, Clock3, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { completedCount, lessonStage, lessonStatus, percent, statusLabel } from './model';

export function ProgressBar({ value, className = '' }: { value: number; className?: string }) {
  return <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ hoàn thành" className={`h-2 overflow-hidden rounded-full bg-slate-100 ${className}`}><div className="h-full rounded-full bg-[#16806c] transition-all duration-300" style={{ width: `${Math.min(100, Math.max(0, value))}%` }}/></div>;
}

export function StatusPill({ status }: { status: StudyStatus }) {
  const Icon = status === 'completed' ? CheckCircle2 : status === 'in_progress' ? Clock3 : Circle;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status === 'completed' ? 'bg-emerald-50 text-emerald-800' : status === 'in_progress' ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-600'}`}><Icon size={12} aria-hidden="true"/>{statusLabel[status]}</span>;
}

const stageColors = { mint: 'bg-[#e2f2e8] text-[#23674f]', blue: 'bg-[#e8edf9] text-[#4f6191]', amber: 'bg-[#f9eddd] text-[#925b24]' };

export function LessonCard({ lesson }: { lesson: LessonOverview }) {
  const done = completedCount(lesson);
  const stage = lessonStage(lesson.week_number);
  return <Link to={`/roadmap/${lesson.code}`} className="group flex min-h-[218px] flex-col rounded-2xl border border-[#e0e7e3] bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-700">
    <div className="flex items-center justify-between gap-2"><span className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-semibold ${stageColors[stage.color]}`}>{String(lesson.week_number).padStart(2, '0')}</span><StatusPill status={lessonStatus(lesson)}/></div>
    <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight text-slate-900">{lesson.title}</h3>
    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{lesson.objective}</p>
    <div className="mt-auto pt-5"><div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500"><span>{done}/{lesson.sessions.length} buổi học</span><span className="flex items-center gap-1">{lesson.vocabulary_count} từ <ChevronRight size={14} className="transition group-hover:translate-x-1"/></span></div><ProgressBar value={percent(done, lesson.sessions.length)}/></div>
  </Link>;
}

export function LoadingState() {
  return <div role="status" className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white"><RefreshCw size={21} className="mr-3 animate-spin text-teal-700"/><span className="text-sm text-slate-600">Đang tải nội dung học...</span></div>;
}

export function ErrorState({ retry, title = 'Không tải được dữ liệu học tập' }: { retry: () => void; title?: string }) {
  return <div role="alert" className="rounded-2xl border border-amber-200 bg-white p-8 text-center"><BookOpen className="mx-auto text-amber-700" size={28}/><h2 className="mt-3 text-lg font-semibold">{title}</h2><p className="mx-auto mt-2 max-w-md text-sm text-slate-500">Hãy kiểm tra kết nối mạng, Node.js API và phiên đăng nhập. Nếu vừa cập nhật code, hãy khởi động lại npm run dev.</p><button type="button" onClick={retry} className="mx-auto mt-5 flex items-center gap-2 rounded-xl bg-[#173e43] px-4 py-2.5 text-sm font-semibold text-white"><RefreshCw size={15}/> Thử lại</button></div>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><BookOpen size={28} className="mx-auto text-slate-400"/><h2 className="mt-3 font-semibold">{title}</h2><p className="mt-2 text-sm text-slate-500">{description}</p><Link to="/roadmap" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal-800">Lộ trình học <ArrowRight size={15}/></Link></div>;
}
