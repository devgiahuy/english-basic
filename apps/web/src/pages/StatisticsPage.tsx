import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Layers3,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRoadmap } from '../features/learning/hooks';
import { useCheckpoints, useExercises } from '../features/exercises/hooks';
import { useJournal, useReviews } from '../features/review/hooks';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';
import { checkpointStatusLabel, skills } from '../features/exercises/model';
import type { ExerciseKind } from '@english-checkpoint/shared';

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

export function StatisticsPage() {
  const roadmap = useRoadmap();
  const exercises = useExercises();
  const reviews = useReviews();
  const journal = useJournal();
  const checkpoints = useCheckpoints();

  if (
    roadmap.isPending ||
    exercises.isPending ||
    reviews.isPending ||
    journal.isPending
  ) {
    return <LoadingState />;
  }

  if (
    roadmap.isError ||
    exercises.isError ||
    reviews.isError ||
    journal.isError
  ) {
    return (
      <ErrorState
        title="Không tải được báo cáo tiến độ"
        retry={() => {
          void roadmap.refetch();
          void exercises.refetch();
          void reviews.refetch();
          void journal.refetch();
        }}
      />
    );
  }

  const road = roadmap.data;
  const tasks = exercises.data.exercises;
  const reviewsData = reviews.data;
  const logs = journal.data;
  const attempted = tasks.filter((e) => e.latest_attempt);
  const quizAttempts = attempted.filter(
    (e) => e.kind === 'quiz' && e.latest_attempt?.question_count !== null,
  );
  const correct = quizAttempts.reduce((sum, e) => sum + (e.latest_attempt?.correct_count ?? 0), 0);
  const total = quizAttempts.reduce((sum, e) => sum + (e.latest_attempt?.question_count ?? 0), 0);
  const activity = reviewsData.activity;
  const max = Math.max(1, ...activity.map((day) => day.again + day.remembered));
  const totalReviews = activity.reduce((sum, day) => sum + day.again + day.remembered, 0);
  const enrolled = reviewsData.cards.length - reviewsData.counts.new;
  const levels = [
    { label: 'Đầu vào', code: 'placement' },
    { label: 'Tuần 4', code: 'week4' },
    { label: 'Tuần 8', code: 'week8' },
    { label: 'Cuối khóa', code: 'week12' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Thống kê học tập
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Theo dõi dữ liệu tiến độ thực tế từ các buổi học, bài tập, vòng ôn SRS và nhật ký lỗi.
        </p>
      </header>

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: 'Buổi đã hoàn thành',
            value: `${road.completed_sessions}/${road.total_sessions}`,
            Icon: CheckCircle2,
            color: 'bg-[#e6f3ec] text-teal-800',
          },
          {
            label: 'Phút học đã ghi',
            value: road.minutes_spent,
            Icon: Clock3,
            color: 'bg-blue-50 text-blue-800',
          },
          {
            label: 'Bài tập đã làm',
            value: `${attempted.length}/${tasks.length}`,
            Icon: BookOpen,
            color: 'bg-violet-50 text-violet-800',
          },
          {
            label: 'Thẻ hoàn thành D14',
            value: `${reviewsData.counts.mastered}/${enrolled}`,
            Icon: Layers3,
            color: 'bg-emerald-50 text-emerald-800',
          },
        ].map(({ label, value, Icon, color }) => (
          <article key={label} className="surface-card p-4 sm:p-5">
            <span className={`grid size-10 place-items-center rounded-xl ${color}`}>
              <Icon size={19} />
            </span>
            <p className="mt-3.5 text-2xl font-bold tracking-tight tabular-nums text-[#14393d] sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</p>
          </article>
        ))}
      </section>

      {/* 7-Day Review Chart + Skill Breakdown */}
      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <section className="surface-card flex flex-col justify-between p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                Hoạt động ôn từ 7 ngày qua
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Tổng {totalReviews} lượt đánh giá · theo múi giờ Việt Nam
              </p>
            </div>
            <Link
              to="/flashcards"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
            >
              Ôn từ ngay <ArrowRight size={15} />
            </Link>
          </div>

          <div
            className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2.5"
            aria-label="Biểu đồ số lượt ôn từng ngày"
          >
            {activity.map((day) => {
              const dayTotal = day.remembered + day.again;
              return (
                <div className="flex min-w-0 flex-col items-center gap-1.5" key={day.date}>
                  <span className="text-xs font-semibold tabular-nums text-slate-700">
                    {dayTotal}
                  </span>
                  <div
                    className="flex h-32 w-full max-w-12 flex-col justify-end overflow-hidden rounded-xl bg-slate-100/90 ring-1 ring-inset ring-slate-200/60 sm:h-36"
                    role="img"
                    aria-label={`${day.date}: nhớ ${day.remembered}, chưa nhớ ${day.again}`}
                  >
                    <div
                      style={{ height: `${(day.again / max) * 100}%` }}
                      className="bg-amber-300 transition-all duration-300"
                    />
                    <div
                      style={{ height: `${(day.remembered / max) * 100}%` }}
                      className="bg-[#157a66] transition-all duration-300"
                    />
                  </div>
                  <span className="text-[10px] font-medium tabular-nums text-slate-500 sm:text-xs">
                    {day.date.slice(8)}/{day.date.slice(5, 7)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-2">
              <span className="size-3 rounded-sm bg-[#157a66]" /> Đã nhớ
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-3 rounded-sm bg-amber-300" /> Chưa nhớ
            </span>
          </div>
        </section>

        <section className="surface-card p-4 sm:p-6">
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">Bài tập theo kỹ năng</h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Số bài tập đã nộp ít nhất một lần trên mỗi nhóm kỹ năng.
          </p>

          <div className="mt-5 space-y-3.5">
            {(Object.keys(skills) as ExerciseKind[]).map((kind) => {
              const group = tasks.filter((e) => e.kind === kind);
              const done = group.filter((e) => e.latest_attempt).length;
              const Icon = skills[kind].icon;
              return (
                <div key={kind}>
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className={`grid size-7 place-items-center rounded-lg ${skills[kind].color}`}>
                        <Icon size={14} />
                      </span>
                      {skills[kind].label}
                    </span>
                    <span className="font-semibold tabular-nums text-slate-800">
                      {done}/{group.length}
                    </span>
                  </div>
                  <ProgressBar value={pct(done, group.length)} />
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-teal-100 bg-[#eff7f2] p-3.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">
              Độ chính xác trắc nghiệm gần nhất
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#14393d]">
              {total ? pct(correct, total) + '%' : 'Chưa có điểm'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {total
                ? `${correct}/${total} câu đúng, tính trên lần nộp gần nhất của từng bài trắc nghiệm.`
                : 'Không gộp điểm tự đánh giá rubric với điểm chấm trắc nghiệm tự động.'}
            </p>
          </div>
        </section>
      </div>

      {/* Weekly Progress Grid */}
      <section className="surface-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">Tiến độ theo 12 tuần</h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Mỗi buổi hoàn thành được ghi nhận một lần duy nhất.
            </p>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
          >
            Mở lộ trình <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {road.lessons.map((lesson) => {
            const done = lesson.sessions.filter((s) => s.progress?.status === 'completed').length;
            const minutes = lesson.sessions.reduce(
              (sum, s) => sum + (s.progress?.minutes_spent ?? 0),
              0,
            );
            const weekPct = pct(done, lesson.sessions.length);

            return (
              <Link
                key={lesson.code}
                to={`/roadmap/${lesson.code}`}
                className="rounded-xl border border-slate-200/90 bg-[#fafcfb] p-4 transition hover:border-teal-400 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2 text-sm font-semibold">
                  <span className="text-slate-900">Tuần {lesson.week_number}</span>
                  <span className="rounded-full bg-[#e8f4ed] px-2.5 py-0.5 text-xs tabular-nums text-teal-800">
                    {done}/{lesson.sessions.length} buổi
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {lesson.title}
                </p>
                <ProgressBar value={weekPct} className="mt-3" />
                <p className="mt-2 text-xs tabular-nums text-slate-500">{minutes} phút đã ghi nhận</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Checkpoints & Items Needing Attention */}
      <div className="grid gap-4 xl:grid-cols-2">
        <section className="surface-card p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
            <Target size={19} className="text-teal-700" /> Tổng hợp mốc đánh giá
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Thống kê số bài đã nộp và trạng thái đối chiếu tiêu chí; chưa phải chứng nhận đạt trình độ.
          </p>

          <div className="mt-4 divide-y divide-slate-100">
            {levels.map((level) => {
              const rows = tasks.filter((e) => e.checkpoint_code === level.code);
              const cpStatus =
                checkpoints.data?.checkpoints.find((c) => c.code === level.code)?.status ??
                'pending';
              const statusText = checkpoints.data
                ? checkpointStatusLabel(cpStatus)
                : checkpoints.isError
                  ? 'Không tải được'
                  : 'Đang tải…';

              return (
                <div
                  key={level.code}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm first:pt-0 last:pb-0"
                >
                  <span className="font-medium text-slate-800">{level.label}</span>
                  <span className="text-xs font-semibold tabular-nums text-teal-800 sm:text-sm">
                    {rows.filter((e) => e.latest_attempt).length}/{rows.length} bài · {statusText}
                  </span>
                </div>
              );
            })}
          </div>

          <Link
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
            to="/checkpoints"
          >
            Xem chi tiết checkpoint <ArrowRight size={15} />
          </Link>
        </section>

        <section className="surface-card flex flex-col justify-between p-4 sm:p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">Mục cần ưu tiên ôn thêm</h2>
            <p className="mt-1 text-xs text-slate-500">
              Giải quyết thẻ từ đến hạn và lỗi chưa sửa để giữ nhịp tiến bộ đều đặn.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/flashcards"
                className="rounded-xl border border-amber-200/70 bg-amber-50/80 p-4 transition hover:border-amber-300"
              >
                <p className="text-2xl font-bold tabular-nums text-amber-900 sm:text-3xl">
                  {reviewsData.counts.due}
                </p>
                <p className="mt-1 text-xs font-semibold text-amber-800 sm:text-sm">
                  Thẻ từ đến hạn
                </p>
              </Link>

              <Link
                to="/journal"
                className="rounded-xl border border-slate-200/90 bg-[#f8faf9] p-4 transition hover:border-teal-300"
              >
                <p className="text-2xl font-bold tabular-nums text-[#14393d] sm:text-3xl">
                  {logs.unresolved_count}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                  Lỗi chưa sửa
                </p>
              </Link>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3.5">
            <Link
              to="/flashcards"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
            >
              Mở trang ôn từ <ArrowRight size={14} />
            </Link>
            <Link
              to="/journal"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:underline sm:text-sm"
            >
              Mở nhật ký lỗi <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
