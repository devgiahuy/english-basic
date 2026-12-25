import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  CircleCheck,
  Clock3,
  Layers3,
  ListChecks,
  NotebookPen,
  Sparkles,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReviews, useJournal } from '../features/review/hooks';
import { checkpointStatusLabel } from '../features/exercises/model';
import { useCheckpoints, useExercises } from '../features/exercises/hooks';
import { useRoadmap } from '../features/learning/hooks';
import {
  EmptyState,
  ErrorState,
  LessonCard,
  LoadingState,
  ProgressBar,
} from '../features/learning/components';
import {
  completedCount,
  lessonStage,
  nextSession,
  percent,
  sessionUrl,
} from '../features/learning/model';
import { inlineMarkdown } from '../features/learning/Markdown';

export function DashboardPage() {
  const query = useRoadmap();
  const reviews = useReviews();
  const journal = useJournal();
  const exercises = useExercises();
  const checkpoints = useCheckpoints();

  if (query.isPending) return <LoadingState />;
  if (query.isError) return <ErrorState retry={() => void query.refetch()} />;

  const data = query.data;
  if (!data.lessons.length) {
    return (
      <EmptyState
        title="Chưa có lộ trình học"
        description="Nội dung sẽ xuất hiện khi giáo trình được nạp vào Supabase."
      />
    );
  }

  const next = nextSession(data.lessons);
  const active = data.lessons.find((lesson) => lesson.code === next?.lesson_code) ?? data.lessons[0]!;
  const activeStage = lessonStage(active.week_number);
  const totalDone = percent(data.completed_sessions, data.total_sessions);
  const weeksDone = data.lessons.filter(
    (lesson) => lesson.sessions.length > 0 && completedCount(lesson) === lesson.sessions.length,
  ).length;
  const activeDone = completedCount(active);
  const dueCount = reviews.data?.counts.due;
  const unresolvedErrors = journal.data?.unresolved_count;
  const practicedExercises = exercises.data?.exercises.filter((e) => e.latest_attempt).length;

  const metrics = [
    {
      icon: CalendarDays,
      title: 'Tuần hoàn thành',
      value: `${weeksDone}/${data.lessons.length}`,
      color: 'bg-[#e3f3ea] text-[#1c664c]',
    },
    {
      icon: CircleCheck,
      title: 'Buổi hoàn thành',
      value: `${data.completed_sessions}/${data.total_sessions}`,
      color: 'bg-[#e8effc] text-[#3d5a99]',
    },
    {
      icon: Layers3,
      title: 'Cụm từ giáo trình',
      value: data.total_vocabulary,
      color: 'bg-[#fef1de] text-[#9a611b]',
    },
    {
      icon: Clock3,
      title: 'Phút học ghi nhận',
      value: data.minutes_spent,
      color: 'bg-[#eee8fb] text-[#684ea0]',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium capitalize text-teal-800 sm:text-sm">
            {new Date().toLocaleDateString('vi-VN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Học tiếng Anh của bạn
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Theo dõi tiến độ và tiếp tục buổi học phù hợp ngay hôm nay.
          </p>
        </div>
        <Link to="/roadmap" className="btn-secondary self-start sm:self-auto">
          Xem toàn bộ lộ trình <ArrowRight size={16} />
        </Link>
      </div>

      {/* Primary Hero Next-Session Card + Overall Progress */}
      <section className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#12363a] via-[#17464a] to-[#1e5c52] p-5 text-white shadow-md sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 z-[-1] size-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 -right-6 z-[-1] size-44 rounded-full border border-white/10"
          />

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#c5eed7]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                <Sparkles size={13} /> Tuần {active.week_number}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">{activeStage.title}</span>
            </div>

            <div className="mt-5 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-200/90">
                {next ? 'Buổi học tiếp theo' : 'Lộ trình đã hoàn thành'}
              </p>
              <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-tight sm:text-2xl lg:text-[28px]">
                {next ? `Buổi ${next.session_number}: ${next.title}` : active.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-teal-100/80 sm:text-sm">
                {active.title}
              </p>
              <div className="mt-3 max-w-[520px] text-sm leading-relaxed text-teal-50/85">
                {next ? inlineMarkdown(next.task) : 'Bạn đã hoàn thành toàn bộ các buổi học. Hãy mở lại lộ trình để ôn tập.'}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to={next ? sessionUrl(next) : '/roadmap'}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#d6f5e3] px-5 py-3 text-sm font-bold text-[#103834] shadow-xs transition hover:bg-white sm:w-auto"
            >
              {next
                ? next.progress?.status === 'in_progress'
                  ? 'Tiếp tục buổi học'
                  : 'Bắt đầu buổi học'
                : 'Ôn tập lộ trình'}
              <ArrowRight size={17} />
            </Link>
            {next && (
              <span className="text-center text-xs font-medium text-teal-100/85 sm:text-left">
                Mã buổi: {next.code} · {activeDone}/{active.sessions.length} buổi trong tuần
              </span>
            )}
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#e4f3eb] text-[#1a624b]">
                  <Target size={20} />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Tiến độ toàn khóa</h2>
                  <p className="text-xs text-slate-500">12 tuần · 72 buổi học</p>
                </div>
              </div>
              <span className="rounded-full bg-[#edf6f1] px-2.5 py-1 text-xs font-semibold tabular-nums text-teal-800">
                {weeksDone}/{data.lessons.length} tuần
              </span>
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-3">
              <p className="text-3xl font-bold tracking-tight tabular-nums text-[#14393d] sm:text-4xl">
                {totalDone}%
              </p>
              <p className="text-xs font-medium tabular-nums text-slate-500 sm:text-sm">
                {data.completed_sessions}/{data.total_sessions} buổi hoàn thành
              </p>
            </div>
            <div className="mt-3">
              <ProgressBar value={totalDone} />
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-100 bg-[#f8fbf9] p-3.5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700">
              <span>Tuần đang theo học</span>
              <span className="tabular-nums text-teal-800">
                {activeDone}/{active.sessions.length} buổi
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-slate-500">{active.title}</p>
            <ProgressBar
              className="mt-2.5"
              value={percent(activeDone, active.sessions.length)}
            />
          </div>
        </div>
      </section>

      {/* Actionable Today Strip */}
      <section aria-label="Hoạt động hôm nay" className="grid gap-3 sm:grid-cols-3">
        <Link
          to="/flashcards"
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${dueCount ? 'bg-amber-50 text-amber-700' : 'bg-[#e6f3ec] text-teal-700'}`}>
              <Layers3 size={20} />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500">Thẻ đến hạn hôm nay</p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums text-[#14393d]">
                {dueCount ?? '—'}
              </p>
              <p className="text-xs font-semibold text-teal-800">Ôn từ vựng SRS</p>
            </div>
          </div>
          <ArrowRight size={18} className="shrink-0 text-teal-700" />
        </Link>

        <Link
          to="/journal"
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-700">
              <NotebookPen size={20} />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500">Lỗi chưa sửa</p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums text-[#14393d]">
                {unresolvedErrors ?? '—'}
              </p>
              <p className="text-xs font-semibold text-teal-800">Mở nhật ký lỗi</p>
            </div>
          </div>
          <ArrowRight size={18} className="shrink-0 text-teal-700" />
        </Link>

        <Link
          to="/statistics"
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
              <ChartNoAxesColumn size={20} />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500">Bài tập đã luyện</p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums text-[#14393d]">
                {practicedExercises ?? '—'}
              </p>
              <p className="text-xs font-semibold text-teal-800">Xem báo cáo chi tiết</p>
            </div>
          </div>
          <ArrowRight size={18} className="shrink-0 text-teal-700" />
        </Link>
      </section>

      {/* 4 Key Metrics Grid */}
      <section aria-label="Chỉ số học tập" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(({ icon: Icon, title, value, color }) => (
          <div key={title} className="surface-card p-4 sm:p-5">
            <div className={`grid size-10 place-items-center rounded-xl ${color}`}>
              <Icon size={19} />
            </div>
            <p className="mt-3.5 text-2xl font-bold tracking-tight tabular-nums text-slate-900 sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{title}</p>
          </div>
        ))}
      </section>

      {/* Skill Practice & Checkpoints Quick Access */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/exercises"
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-[#e6f3ec] text-teal-800">
              <ListChecks size={20} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Luyện tập theo kỹ năng</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                Trắc nghiệm, nghe kịch bản, luyện nói ghi âm, đọc thông số và viết báo cáo
              </p>
            </div>
          </div>
          <ArrowRight size={18} className="shrink-0 text-teal-700" />
        </Link>

        <Link
          to="/checkpoints"
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-[#fef1de] text-[#9a611b]">
              <Target size={20} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Đánh giá theo checkpoint</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                Kiểm tra mốc đầu vào, tuần 4, tuần 8 và tổng kết cuối khóa tuần 12
              </p>
            </div>
          </div>
          <ArrowRight size={18} className="shrink-0 text-teal-700" />
        </Link>
      </section>

      {/* Checkpoint Milestones Overview */}
      {exercises.data && (
        <section className="surface-card p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Mốc đánh giá</h2>
              <p className="mt-0.5 text-xs text-slate-500">Tiến độ hoàn thành 4 cột mốc kiểm tra</p>
            </div>
            <Link to="/checkpoints" className="text-xs font-semibold text-teal-800 hover:underline sm:text-sm">
              Xem chi tiết
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { code: 'placement', label: 'Đầu vào' },
              { code: 'week4', label: 'Tuần 4' },
              { code: 'week8', label: 'Tuần 8' },
              { code: 'week12', label: 'Cuối khóa' },
            ].map((m) => {
              const items = exercises.data.exercises.filter((e) => e.checkpoint_code === m.code);
              const done = items.filter((e) => e.latest_attempt).length;
              const cpStatus = checkpoints.data?.checkpoints.find((c) => c.code === m.code)?.status ?? 'pending';
              const statusText = checkpoints.data
                ? checkpointStatusLabel(cpStatus)
                : checkpoints.isError
                  ? 'Không tải được'
                  : 'Đang tải…';
              const pillTone =
                cpStatus === 'passed' || cpStatus === 'assessed'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
                  : cpStatus === 'needs_review'
                    ? 'bg-amber-50 text-amber-800 border-amber-200/80'
                    : 'bg-slate-100 text-slate-600 border-slate-200/70';

              return (
                <Link
                  key={m.code}
                  to="/checkpoints"
                  className="rounded-xl border border-slate-200/90 bg-[#fafcfb] p-3.5 transition hover:border-teal-400 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">{m.label}</p>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${pillTone}`}>
                      {statusText}
                    </span>
                  </div>
                  <p className="mt-2 text-xs tabular-nums text-slate-500">
                    {done}/{items.length} bài đã nộp
                  </p>
                  <ProgressBar className="mt-2" value={percent(done, items.length)} />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Current Stage Weeks */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              <BookOpen size={20} className="shrink-0 text-teal-700" />
              <span>Chặng hiện tại: {activeStage.title}</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">{activeStage.description}</p>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
          >
            Tất cả <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {data.lessons
            .filter((lesson) => lessonStage(lesson.week_number).id === activeStage.id)
            .map((lesson) => (
              <LessonCard key={lesson.code} lesson={lesson} />
            ))}
        </div>
      </section>
    </div>
  );
}
