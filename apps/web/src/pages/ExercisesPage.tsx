import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  Search,
  Target,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import type { CheckpointCode, ExerciseKind, ExerciseSummary } from '@english-checkpoint/shared';
import { useCheckpoints, useExercises } from '../features/exercises/hooks';
import {
  checkpointStatusLabel,
  dateLabel,
  scoreLabel,
  skills,
} from '../features/exercises/model';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';

const stages: { code: CheckpointCode; title: string; description: string }[] = [
  {
    code: 'placement',
    title: 'Đánh giá đầu vào',
    description: 'Xác định khả năng hiện tại trước khi bắt đầu lộ trình.',
  },
  {
    code: 'week4',
    title: 'Checkpoint tuần 4',
    description: 'Giới thiệu bản thân, nghe dữ liệu và chốt lịch hẹn chính xác.',
  },
  {
    code: 'week8',
    title: 'Checkpoint tuần 8',
    description: 'Mô tả lỗi kiểm hàng, đọc thông số và báo cáo kết quả đo.',
  },
  {
    code: 'week12',
    title: 'Checkpoint cuối khóa',
    description: 'Viết email báo cáo lô hàng và thực hành cuộc gọi tổng hợp.',
  },
];

export function GradingNotice() {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm"
    >
      <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-700" />
      <span>
        Bạn vẫn có thể xem toàn bộ đề bài. Để nộp bài và xem kết quả, cần cấu hình{' '}
        <code className="rounded bg-white/80 px-1 py-0.5 font-medium">SUPABASE_SECRET_KEY</code> ở Node.js API rồi khởi động lại server.
      </span>
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: ExerciseSummary }) {
  const { icon: Icon, label, color } = skills[exercise.kind];
  return (
    <Link
      to={`/exercises/${exercise.id}`}
      className="surface-card-interactive group flex flex-col p-4 sm:min-h-44 sm:p-5 focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}>
          <Icon size={19} />
        </span>
        {exercise.latest_attempt ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 size={12} />
            {scoreLabel(exercise.latest_attempt, exercise.rubric)}
          </span>
        ) : (
          <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            Chưa làm
          </span>
        )}
      </div>

      <p className="mt-3 text-xs font-medium text-slate-500">
        {label} · {exercise.session_code ?? 'Đánh giá đầu vào'}
      </p>
      <h3 className="mt-1 text-base font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#14584c] sm:text-[17px]">
        {exercise.title}
      </h3>

      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-semibold text-teal-800">
        <span className="truncate">
          {exercise.latest_attempt
            ? `Gần nhất: ${dateLabel(exercise.latest_attempt.created_at)}`
            : 'Bắt đầu luyện tập'}
        </span>
        <ArrowRight
          size={16}
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

export function ExercisesPage() {
  const query = useExercises();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState<ExerciseKind | 'all'>('all');
  const [status, setStatus] = useState('all');
  const session = params.get('session') ?? '';
  const week = params.get('week') ?? '';

  if (query.isPending) return <LoadingState />;
  if (query.isError) {
    return <ErrorState title="Không tải được bài tập" retry={() => void query.refetch()} />;
  }

  const exercises = query.data.exercises;
  const terms = search.trim().toLocaleLowerCase('vi');
  const visible = exercises.filter(
    (e) =>
      (kind === 'all' || e.kind === kind) &&
      (!session || e.session_code === session) &&
      (!week || e.session_code?.startsWith(week + '-')) &&
      (status === 'all' || Boolean(e.latest_attempt) === (status === 'done')) &&
      (!terms ||
        [e.title, e.id, skills[e.kind].label].some((t) =>
          t.toLocaleLowerCase('vi').includes(terms),
        )),
  );
  const completed = exercises.filter((e) => e.latest_attempt).length;
  const hasFilters = Boolean(search || kind !== 'all' || status !== 'all' || week || session);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Thư viện bài tập
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Luyện 4 kỹ năng và củng cố ngôn ngữ QA/QC theo từng tuần học.
          </p>
        </div>
        <Link to="/checkpoints" className="btn-secondary self-start sm:self-auto">
          <Target size={17} className="text-teal-700" /> Xem checkpoint
        </Link>
      </div>

      {!query.data.grading_available && <GradingNotice />}

      {/* Summary Banner */}
      <section className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
        <div className="surface-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Tiến độ luyện tập</span>
            <Layers3 size={18} className="text-teal-700" />
          </div>
          <p className="mt-2.5 text-3xl font-bold tabular-nums text-[#14393d]">
            {completed}
            <span className="text-lg font-medium text-slate-400"> / {exercises.length} bài</span>
          </p>
          <ProgressBar
            value={exercises.length ? (completed / exercises.length) * 100 : 0}
            className="mt-3"
          />
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#13383c] to-[#1d584f] p-4 text-white shadow-sm sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-200/90">
            Luyện theo mục tiêu
          </p>
          <p className="mt-1.5 text-lg font-bold sm:text-xl">Mỗi bài là một lần tiến bộ</p>
          <p className="mt-1.5 text-xs leading-relaxed text-teal-50/85 sm:text-sm">
            Xem lại lịch sử nộp, đối chiếu đáp án tham khảo và làm lại bất cứ lúc nào.
          </p>
        </div>
      </section>

      {/* Skill Filter Strip + Search / Dropdown Controls */}
      <section className="space-y-3.5">
        <div
          role="group"
          aria-label="Lọc theo kỹ năng"
          className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {(['all', ...Object.keys(skills)] as (ExerciseKind | 'all')[]).map((k) => {
            const active = kind === k;
            const SkillIcon = k === 'all' ? null : skills[k].icon;
            return (
              <button
                key={k}
                onClick={() => setKind(k)}
                type="button"
                aria-pressed={active}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                    : 'border-[#d8e3dd] bg-white text-slate-600 hover:border-teal-400 hover:text-slate-900'
                }`}
              >
                {SkillIcon && <SkillIcon size={15} />}
                {k === 'all' ? 'Tất cả kỹ năng' : skills[k].label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <label className="surface-card col-span-2 flex items-center gap-2.5 px-3.5 py-2.5 focus-within:border-teal-700 focus-within:ring-3 focus-within:ring-teal-700/12 sm:min-w-60 sm:flex-1">
            <Search size={18} className="shrink-0 text-slate-400" />
            <input
              aria-label="Tìm bài tập"
              placeholder="Tìm tên bài tập hoặc mã bài..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Xóa tìm kiếm"
                className="grid size-6 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                <X size={13} />
              </button>
            )}
          </label>

          <select
            aria-label="Tuần học"
            value={week}
            onChange={(e) => {
              const next = new URLSearchParams(params);
              next.delete('session');
              if (e.target.value) next.set('week', e.target.value);
              else next.delete('week');
              setParams(next);
            }}
            className="input-field sm:w-40"
          >
            <option value="">Tất cả tuần</option>
            {Array.from({ length: 12 }, (_, i) => {
              const v = `T${String(i + 1).padStart(2, '0')}`;
              return (
                <option key={v} value={v}>
                  Tuần {i + 1}
                </option>
              );
            })}
          </select>

          <select
            aria-label="Trạng thái"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input-field sm:w-44"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="new">Chưa làm</option>
            <option value="done">Đã làm</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            Hiển thị <strong className="text-slate-800">{visible.length}</strong> bài tập
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {session && (
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                onClick={() => {
                  const next = new URLSearchParams(params);
                  next.delete('session');
                  setParams(next);
                }}
              >
                Buổi {session} <X size={13} />
              </button>
            )}
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setKind('all');
                  setStatus('all');
                  setParams({});
                }}
                className="text-xs font-semibold text-teal-800 hover:underline"
              >
                Đặt lại bộ lọc
              </button>
            )}
          </div>
        </div>

        {visible.length ? (
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {visible.map((e) => (
              <ExerciseCard key={e.id} exercise={e} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-9 text-center text-sm text-slate-500">
            Không có bài tập phù hợp. Hãy thử thay đổi bộ lọc.
          </div>
        )}
      </section>
    </div>
  );
}

export function CheckpointsPage() {
  const query = useExercises();
  const report = useCheckpoints();

  if (query.isPending || report.isPending) return <LoadingState />;
  if (query.isError || report.isError) {
    return (
      <ErrorState
        title="Không tải được checkpoint"
        retry={() => {
          void query.refetch();
          void report.refetch();
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Mốc đánh giá (Checkpoints)
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
          Kết quả dựa trên lần nộp gần nhất, điểm trắc nghiệm và chỉ số do bạn tự đối chiếu. Đây không phải chứng nhận trình độ. Bài cũ thiếu số liệu có thể nộp bổ sung.
        </p>
      </header>

      {!query.data.grading_available && <GradingNotice />}

      <div className="space-y-5">
        {stages.map((stage, index) => {
          const items = query.data.exercises.filter((e) => e.checkpoint_code === stage.code);
          const done = items.filter((e) => e.latest_attempt).length;
          const result = report.data.checkpoints.find((c) => c.code === stage.code);
          const status = result?.status ?? 'pending';
          const statusBadge =
            status === 'passed' || status === 'assessed'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : status === 'needs_review'
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-slate-100 text-slate-600';

          return (
            <section key={stage.code} className="surface-card space-y-4 p-4 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#14393d] text-sm font-bold text-[#d6f5e3]">
                    0{index + 1}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{stage.title}</h2>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{stage.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#f7faf8] px-3.5 py-2.5 sm:min-w-44 sm:flex-col sm:items-end">
                  <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${statusBadge}`}>
                    {checkpointStatusLabel(status)}
                  </span>
                  <div className="w-28 sm:mt-2 sm:w-full">
                    <p className="mb-1 text-right text-[11px] font-medium tabular-nums text-slate-500">
                      {done}/{items.length} bài đã nộp
                    </p>
                    <ProgressBar value={items.length ? (done / items.length) * 100 : 0} />
                  </div>
                </div>
              </div>

              {result?.explanation && (
                <p className="rounded-xl border border-teal-200/80 bg-[#eef7f2] p-3.5 text-xs font-medium leading-relaxed text-[#14463d] sm:text-sm">
                  {result.explanation}
                </p>
              )}

              {result?.criteria && result.criteria.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-[#fafcfb]">
                  <div className="border-b border-slate-200/70 bg-slate-100/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Tiêu chí đánh giá (bấm để mở bài tập)
                  </div>
                  <div className="divide-y divide-slate-100 bg-white">
                    {result.criteria.map((c) => {
                      const stateBadge =
                        c.state === 'met'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                          : c.state === 'not_met'
                            ? 'bg-amber-50 text-amber-800 border-amber-200/70'
                            : 'bg-slate-100 text-slate-500 border-slate-200/70';

                      return (
                        <Link
                          key={c.id}
                          to={'/exercises/' + c.exercise_id}
                          className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-slate-900">{c.label}</p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              Mục tiêu: <span className="font-medium text-slate-700">{c.target}</span>
                              {' · '}
                              Hiện tại: <span className="font-semibold text-teal-800">{c.value ?? '—'}</span>
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${stateBadge}`}>
                              {c.state === 'met' ? 'Đạt' : c.state === 'not_met' ? 'Chưa đạt' : 'Thiếu dữ liệu'}
                            </span>
                            <ChevronRight size={15} className="text-slate-400" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {items.length ? (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {items.map((e) => (
                    <ExerciseCard key={e.id} exercise={e} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Chưa có bài đánh giá ở mốc này.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
