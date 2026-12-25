import { useState, type FormEvent } from 'react';
import type { LessonDetail, StudySession } from '@english-checkpoint/shared';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  Eye,
  EyeOff,
  FileText,
  Layers3,
  ListChecks,
  Play,
  Target,
  Volume2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  EmptyState,
  ErrorState,
  LoadingState,
  ProgressBar,
  StatusPill,
} from '../features/learning/components';
import { useLesson, useProgress } from '../features/learning/hooks';
import {
  completedCount,
  nextSession,
  percent,
  sessionStatus,
  sessionUrl,
} from '../features/learning/model';
import { inlineMarkdown, Markdown, materialForSession } from '../features/learning/Markdown';

function Vocabulary({ lesson }: { lesson: LessonDetail }) {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [showAll, setShowAll] = useState(true);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const toggle = (id: string) =>
    setRevealed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  function speak(word: string) {
    if (!('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
            {lesson.vocabulary.length} từ và cụm từ trọng tâm
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Chạm vào thẻ để ẩn/hiện nghĩa tiếng Việt và tự kiểm tra trí nhớ.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowAll(!showAll);
            setRevealed(new Set());
          }}
          className="btn-secondary min-h-9 px-3 py-1.5 text-xs sm:text-sm"
        >
          {showAll ? <EyeOff size={15} /> : <Eye size={15} />}
          {showAll ? 'Ẩn nghĩa tất cả' : 'Hiện tất cả'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {lesson.vocabulary.map((card) => {
          const visible = showAll || revealed.has(card.id);
          return (
            <div
              key={card.id}
              className="flex items-stretch justify-between gap-2 rounded-xl border border-[#dce6e0] bg-[#fafcfa] p-3.5 transition hover:border-teal-300 hover:bg-white sm:p-4"
            >
              <button
                type="button"
                aria-expanded={visible}
                onClick={() => {
                  if (showAll) {
                    setShowAll(false);
                    setRevealed(
                      new Set(
                        lesson.vocabulary.filter((item) => item.id !== card.id).map((item) => item.id),
                      ),
                    );
                  } else {
                    toggle(card.id);
                  }
                }}
                className="flex min-h-[76px] flex-1 flex-col justify-between text-left"
              >
                <span lang="en" className="block text-[15px] font-semibold leading-snug text-[#14393d] sm:text-base">
                  {card.english}
                </span>
                <span
                  className={`mt-2 block text-sm leading-relaxed ${
                    visible ? 'text-slate-700' : 'text-xs font-medium text-teal-700'
                  }`}
                >
                  {visible ? card.vietnamese : 'Chạm để hiện nghĩa tiếng Việt'}
                </span>
              </button>

              {canSpeak && (
                <button
                  type="button"
                  onClick={() => speak(card.english)}
                  aria-label={`Nghe phát âm ${card.english}`}
                  className="grid size-9 shrink-0 place-items-center self-start rounded-lg border border-teal-100 bg-white text-teal-800 transition hover:border-teal-300 hover:bg-teal-50"
                >
                  <Volume2 size={16} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SessionPanel({ lesson, session }: { lesson: LessonDetail; session: StudySession }) {
  const [tab, setTab] = useState<'session' | 'chapter' | 'vocab'>('session');
  const [note, setNote] = useState(session.progress?.note ?? '');
  const [minutes, setMinutes] = useState(String(session.progress?.minutes_spent ?? 0));
  const [validation, setValidation] = useState('');
  const progress = useProgress(lesson.code);
  const status = sessionStatus(session);
  const active = lesson.sessions.findIndex((item) => item.code === session.code);
  const previous = lesson.sessions[active - 1];
  const next = lesson.sessions[active + 1];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(minutes);
    if (!note.trim() || !minutes.trim() || !Number.isInteger(amount) || amount < 0 || amount > 1440) {
      setValidation('Nhập ghi chú học tập và số phút hợp lệ (0–1440).');
      return;
    }
    setValidation('');
    progress.mutate({
      code: session.code,
      action: { status: 'completed', note: note.trim(), minutes_spent: amount },
    });
  }

  function start() {
    setValidation('');
    progress.mutate({ code: session.code, action: { status: 'in_progress' } });
  }

  const tabs = [
    { id: 'session', label: 'Nội dung buổi', icon: BookOpen },
    { id: 'chapter', label: 'Giáo trình tuần', icon: FileText },
    { id: 'vocab', label: `Từ vựng (${lesson.vocabulary.length})`, icon: Layers3 },
  ] as const;

  return (
    <div className="min-w-0 space-y-4 sm:space-y-5">
      {/* Session Header & Task Card */}
      <section className="surface-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="inline-flex items-center rounded-full bg-[#eaf4ee] px-3 py-1 text-xs font-semibold text-teal-800">
            Buổi {session.session_number}/{lesson.sessions.length} · {session.code}
          </span>
          <StatusPill status={status} />
        </div>

        <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {session.title}
        </h2>

        <div className="mt-4 flex gap-3 rounded-xl border border-[#cfe5d8] bg-[#eff7f2] p-3.5 text-sm leading-relaxed text-[#1d463c] sm:p-4">
          <Target size={19} className="mt-0.5 shrink-0 text-teal-700" />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Nhiệm vụ buổi học
            </p>
            <div className="mt-1">{inlineMarkdown(session.task)}</div>
          </div>
        </div>

        {status === 'not_started' && (
          <button
            type="button"
            onClick={start}
            disabled={progress.isPending}
            className="btn-primary mt-5 w-full sm:w-auto"
          >
            <Play size={16} />
            {progress.isPending ? 'Đang lưu...' : 'Bắt đầu buổi học'}
          </button>
        )}
        {progress.isError && status === 'not_started' && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            Không thể lưu trạng thái. Vui lòng thử lại.
          </p>
        )}
      </section>

      {/* Companion Practice & SRS Shortcuts */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          to={`/exercises?session=${session.code}`}
          className="flex items-center justify-between gap-3 rounded-2xl border border-teal-200/90 bg-gradient-to-r from-[#eaf6ef] to-[#f3faf6] p-4 text-sm font-semibold text-[#154b41] transition hover:border-teal-400"
        >
          <span className="flex items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-teal-700 shadow-2xs">
              <ListChecks size={18} />
            </span>
            <span>Luyện bài tập buổi {session.session_number}</span>
          </span>
          <ArrowRight size={17} className="shrink-0 text-teal-700" />
        </Link>

        <Link
          to={`/flashcards?week=${lesson.code}`}
          className="surface-card-interactive flex items-center justify-between gap-3 p-4 text-sm font-semibold text-[#174642]"
        >
          <span className="flex items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#edf6f1] text-teal-800">
              <Layers3 size={18} />
            </span>
            <span>Thêm từ vựng tuần {lesson.week_number} vào SRS</span>
          </span>
          <ArrowRight size={17} className="shrink-0 text-teal-700" />
        </Link>
      </div>

      {/* Tabbed Curriculum Material */}
      <section className="surface-card overflow-hidden">
        <div
          aria-label="Nội dung học"
          role="tablist"
          className="no-scrollbar flex overflow-x-auto border-b border-slate-100 bg-[#fafcfb] px-3 pt-2 sm:px-6"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const activeTab = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab}
                onClick={() => setTab(id)}
                className={`flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition sm:px-4 sm:text-sm ${
                  activeTab
                    ? 'border-[#146354] text-[#144c42]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="p-4 sm:p-6">
          {tab === 'vocab' ? (
            <Vocabulary lesson={lesson} />
          ) : (
            <Markdown
              text={
                tab === 'chapter'
                  ? lesson.content_markdown
                  : materialForSession(lesson.content_markdown, session.session_number)
              }
            />
          )}
        </div>
      </section>

      {/* Progress Recording Section */}
      {status === 'completed' ? (
        <section className="rounded-2xl border border-emerald-200/90 bg-emerald-50/70 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-semibold text-emerald-900">
              <CheckCircle2 size={20} className="text-emerald-700" />
              <span>Buổi học đã hoàn thành</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-800">
              <Clock3 size={14} /> {session.progress?.minutes_spent ?? 0} phút học
            </span>
          </div>
          {session.progress?.note && (
            <p className="mt-3 rounded-xl bg-white/80 p-3.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {session.progress.note}
            </p>
          )}
        </section>
      ) : status === 'in_progress' ? (
        <form onSubmit={submit} className="surface-card space-y-4 p-4 sm:p-6">
          <div>
            <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
              Hoàn thành buổi học
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Ghi lại điều bạn đã học hoặc nội dung đã thực hành. Đây là ghi nhận tự đánh giá, không phải điểm kiểm tra tự động.
            </p>
          </div>

          <label className="block text-sm font-medium text-slate-700">
            <span>Ghi chú học tập</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              required
              maxLength={2000}
              rows={4}
              placeholder="Mình đã học được..., mẫu câu cần luyện thêm..."
              className="input-field mt-1.5 resize-y"
            />
          </label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <label className="block text-sm font-medium text-slate-700">
              <span>Số phút thực học</span>
              <input
                type="number"
                value={minutes}
                min={0}
                max={1440}
                step={1}
                required
                onChange={(event) => setMinutes(event.target.value)}
                className="input-field mt-1.5 sm:w-36"
              />
            </label>

            <button
              disabled={progress.isPending || !note.trim()}
              type="submit"
              className="btn-primary w-full sm:w-auto"
            >
              <Check size={17} />
              {progress.isPending ? 'Đang lưu...' : 'Lưu hoàn thành'}
            </button>
          </div>

          {validation && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {validation}
            </p>
          )}
          {progress.isError && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              Không thể lưu tiến độ. Vui lòng thử lại.
            </p>
          )}
        </form>
      ) : null}

      {/* Previous / Next Session Navigation */}
      <div className="grid grid-cols-2 gap-3">
        {previous ? (
          <Link to={sessionUrl(previous)} className="btn-secondary justify-start px-3.5 sm:px-4">
            <ArrowLeft size={16} className="shrink-0" />
            <span className="truncate">Buổi {previous.session_number}</span>
          </Link>
        ) : (
          <Link to="/roadmap" className="btn-secondary justify-start px-3.5 sm:px-4">
            <ArrowLeft size={16} className="shrink-0" />
            <span className="truncate">Lộ trình</span>
          </Link>
        )}

        {next ? (
          <Link to={sessionUrl(next)} className="btn-secondary justify-end px-3.5 sm:px-4">
            <span className="truncate">Buổi {next.session_number}</span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        ) : (
          <Link to="/roadmap" className="btn-secondary justify-end px-3.5 sm:px-4">
            <span className="truncate">Các tuần khác</span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function LessonPage() {
  const { lessonCode = '', sessionCode } = useParams();
  const [mobileSessionsOpen, setMobileSessionsOpen] = useState(false);
  const query = useLesson(lessonCode);

  if (query.isPending) return <LoadingState />;
  if (query.isError) {
    return <ErrorState title="Không tải được tuần học" retry={() => void query.refetch()} />;
  }

  const lesson = query.data;
  const active = sessionCode
    ? lesson.sessions.find((item) => item.code === sessionCode)
    : nextSession([lesson]) ?? lesson.sessions[0];

  if (!active) {
    return (
      <EmptyState
        title="Không tìm thấy buổi học"
        description="Chọn lại một buổi học từ lộ trình."
      />
    );
  }

  const done = completedCount(lesson);
  const lessonPct = percent(done, lesson.sessions.length);

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
        <Link to="/roadmap" className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline">
          <ArrowLeft size={15} /> Lộ trình
        </Link>
        <ChevronRight size={14} />
        <span>Tuần {lesson.week_number}</span>
        <ChevronRight size={14} />
        <span className="font-medium text-slate-800">Buổi {active.session_number}</span>
      </nav>

      {/* Week Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#e3f2ea] px-3 py-1 text-xs font-bold text-[#175544]">
            {lesson.code} · Tuần {lesson.week_number}
          </span>
          <span className="text-xs font-medium tabular-nums text-slate-500">
            Hoàn thành {done}/{lesson.sessions.length} buổi ({lessonPct}%)
          </span>
        </div>
        <h1 className="mt-2.5 max-w-4xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-1.5 max-w-4xl text-sm leading-relaxed text-slate-600">
          {lesson.objective}
        </p>
      </div>

      {/* Mobile / Tablet Compact Horizontal Session Switcher (< xl) */}
      <div className="surface-card p-3 xl:hidden">
        <div className="flex items-center justify-between gap-2 px-1 pb-2.5">
          <span className="text-xs font-semibold text-slate-700">
            Chọn nhanh buổi học ({done}/{lesson.sessions.length})
          </span>
          <button
            type="button"
            aria-expanded={mobileSessionsOpen}
            onClick={() => setMobileSessionsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800"
          >
            {mobileSessionsOpen ? 'Thu gọn' : 'Xem tiêu đề'}
            <ChevronDown
              size={14}
              className={`transition-transform ${mobileSessionsOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <nav
          aria-label="Chọn nhanh buổi học"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5"
        >
          {lesson.sessions.map((session) => {
            const selected = session.code === active.code;
            const state = sessionStatus(session);
            const Icon =
              state === 'completed' ? CheckCircle2 : state === 'in_progress' ? Clock3 : Circle;

            return (
              <Link
                key={session.code}
                to={sessionUrl(session)}
                onClick={() => setMobileSessionsOpen(false)}
                aria-current={selected ? 'page' : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  selected
                    ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                    : 'border-slate-200 bg-[#f9fbfa] text-slate-700 hover:border-teal-300'
                }`}
              >
                <span>Buổi {session.session_number}</span>
                <Icon
                  size={13}
                  className={
                    selected
                      ? 'text-[#a8ecc4]'
                      : state === 'completed'
                        ? 'text-emerald-600'
                        : state === 'in_progress'
                          ? 'text-amber-600'
                          : 'text-slate-300'
                  }
                />
              </Link>
            );
          })}
        </nav>

        {mobileSessionsOpen && (
          <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
            {lesson.sessions.map((session) => {
              const selected = session.code === active.code;
              const state = sessionStatus(session);
              const Icon =
                state === 'completed' ? CheckCircle2 : state === 'in_progress' ? Clock3 : Circle;
              return (
                <Link
                  key={session.code}
                  to={sessionUrl(session)}
                  onClick={() => setMobileSessionsOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    selected ? 'bg-[#e7f4ed] font-semibold text-[#14393d]' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-bold tabular-nums text-teal-800">
                    B{session.session_number}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{session.title}</span>
                  <Icon
                    size={16}
                    className={
                      state === 'completed'
                        ? 'text-emerald-600'
                        : state === 'in_progress'
                          ? 'text-amber-600'
                          : 'text-slate-300'
                    }
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Two-Column Workspace (Desktop Sidebar + Session Panel) */}
      <div className="grid items-start gap-6 xl:grid-cols-[292px_minmax(0,1fr)]">
        <aside className="surface-card hidden p-4 xl:sticky xl:top-[88px] xl:block">
          <div className="px-2 pb-3">
            <p className="text-sm font-semibold text-slate-900">Các buổi trong tuần</p>
            <div className="mt-2.5 flex items-center justify-between text-xs font-medium tabular-nums text-slate-500">
              <span>{done}/{lesson.sessions.length} hoàn thành</span>
              <span>{lessonPct}%</span>
            </div>
            <ProgressBar className="mt-2" value={lessonPct} />
          </div>

          <nav aria-label="Buổi học trong tuần" className="mt-2 space-y-1.5">
            {lesson.sessions.map((session) => {
              const selected = session.code === active.code;
              const state = sessionStatus(session);
              const Icon =
                state === 'completed' ? CheckCircle2 : state === 'in_progress' ? Clock3 : Circle;

              return (
                <Link
                  key={session.code}
                  to={sessionUrl(session)}
                  aria-current={selected ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                    selected
                      ? 'border-[#bfe0ce] bg-[#e8f4ed] text-[#14393d]'
                      : 'border-transparent hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold tabular-nums ${
                      selected ? 'bg-[#14393d] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {session.session_number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-medium leading-snug">{session.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{session.code}</p>
                  </div>
                  <Icon
                    size={16}
                    className={`shrink-0 ${
                      state === 'completed'
                        ? 'text-emerald-700'
                        : state === 'in_progress'
                          ? 'text-amber-600'
                          : 'text-slate-300'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </aside>

        <SessionPanel key={active.code} session={active} lesson={lesson} />
      </div>
    </div>
  );
}
