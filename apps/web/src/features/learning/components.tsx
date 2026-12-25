import type { LessonOverview, StudyStatus } from '@english-checkpoint/shared';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, Circle, Clock3, Layers3, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { completedCount, lessonStage, lessonStatus, percent, statusLabel } from './model';

export function ProgressBar({ value, className = '' }: { value: number; className?: string }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Tiến độ hoàn thành"
      className={`h-2 overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/50 ${className}`}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#146c5c] to-[#1f9d84] transition-all duration-500 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function StatusPill({ status }: { status: StudyStatus }) {
  const Icon = status === 'completed' ? CheckCircle2 : status === 'in_progress' ? Clock3 : Circle;
  const tone =
    status === 'completed'
      ? 'border-emerald-200/80 bg-emerald-50 text-emerald-800'
      : status === 'in_progress'
        ? 'border-amber-200/80 bg-amber-50 text-amber-800'
        : 'border-slate-200/80 bg-slate-50 text-slate-600';
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}>
      <Icon size={12} aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}

const stageColors = {
  mint: 'bg-[#e3f3ea] text-[#1c5e48] ring-1 ring-inset ring-[#c7e6d4]',
  blue: 'bg-[#e8eefb] text-[#3d5488] ring-1 ring-inset ring-[#d1ddf6]',
  amber: 'bg-[#fbf0df] text-[#8d561e] ring-1 ring-inset ring-[#f3dcba]',
};

export function LessonCard({ lesson }: { lesson: LessonOverview }) {
  const done = completedCount(lesson);
  const total = lesson.sessions.length;
  const pct = percent(done, total);
  const stage = lessonStage(lesson.week_number);

  return (
    <Link
      to={`/roadmap/${lesson.code}`}
      className="surface-card-interactive group flex flex-col p-4 sm:min-h-[224px] sm:p-5 focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums ${stageColors[stage.color]}`}>
            {String(lesson.week_number).padStart(2, '0')}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Tuần {lesson.week_number}
          </span>
        </div>
        <StatusPill status={lessonStatus(lesson)} />
      </div>

      <h3 className="mt-3.5 text-base font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#14584c] sm:text-[17px]">
        {lesson.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-500">
        {lesson.objective}
      </p>

      <div className="mt-auto pt-4 sm:pt-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span className="tabular-nums">
            <strong className="font-semibold text-slate-700">{done}</strong>/{total} buổi
          </span>
          <span className="inline-flex items-center gap-1 text-teal-800">
            <Layers3 size={13} className="text-teal-600" />
            {lesson.vocabulary_count} từ
            <ChevronRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
        <ProgressBar value={pct} />
      </div>
    </Link>
  );
}

export function LoadingState() {
  return (
    <div
      role="status"
      className="surface-card flex min-h-60 flex-col items-center justify-center gap-3 p-8 text-center"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-[#e7f3ec] text-teal-700">
        <RefreshCw size={22} className="animate-spin" />
      </span>
      <div>
        <p className="text-sm font-semibold text-slate-800">Đang tải nội dung học...</p>
        <p className="mt-1 text-xs text-slate-500">Vui lòng chờ trong giây lát</p>
      </div>
    </div>
  );
}

export function ErrorState({
  retry,
  title = 'Không tải được dữ liệu học tập',
}: {
  retry: () => void;
  title?: string;
}) {
  return (
    <div role="alert" className="surface-card border-amber-200/90 p-6 text-center sm:p-10">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-700">
        <BookOpen size={24} />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        Hãy kiểm tra kết nối mạng, Node.js API và phiên đăng nhập. Nếu vừa cập nhật code, hãy khởi động lại <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">npm run dev</code>.
      </p>
      <button type="button" onClick={retry} className="btn-primary mx-auto mt-5">
        <RefreshCw size={16} /> Thử lại
      </button>
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center sm:p-12">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-500">
        <BookOpen size={24} />
      </span>
      <h2 className="mt-4 text-base font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-slate-500">{description}</p>
      <Link to="/roadmap" className="btn-secondary mt-5">
        Lộ trình học <ArrowRight size={15} />
      </Link>
    </div>
  );
}
