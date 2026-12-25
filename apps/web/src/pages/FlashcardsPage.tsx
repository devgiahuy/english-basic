import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Layers3,
  Plus,
  RotateCcw,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { isAxiosError } from 'axios';
import { useSearchParams } from 'react-router-dom';
import type {
  ReviewCard,
  ReviewOutcome,
  ReviewState,
  ReviewSubmission,
} from '@english-checkpoint/shared';
import { useEnrollReview, useGradeReview, useReviews } from '../features/review/hooks';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';

const statusNames = {
  new: 'Chưa thêm',
  due: 'Đến hạn',
  scheduled: 'Đã lên lịch',
  mastered: 'Đã hoàn thành',
};

const stageNames = ['D1', 'D3', 'D7', 'D14', 'Xong'];

const dayLabel = (value: string) =>
  new Date(value).toLocaleDateString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

export function ReviewSetupNotice({ setup }: { setup: boolean }) {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm"
    >
      <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-700" />
      <span>
        {setup
          ? 'Cần áp dụng SQL Phase 5 trước khi lưu lịch ôn.'
          : 'Dịch vụ lưu lịch ôn chưa được cấu hình. Kiểm tra secret key ở Node API.'}
      </span>
    </div>
  );
}

function SpeakWord({ word, compact = false }: { word: string; compact?: boolean }) {
  const [message, setMessage] = useState('');

  function speak() {
    if (!('speechSynthesis' in window)) {
      setMessage('Trình duyệt không hỗ trợ giọng đọc.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.onerror = () => setMessage('Không phát được giọng đọc.');
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setMessage('');
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={speak}
        aria-label={`Nghe phát âm ${word}`}
        className="grid size-8 shrink-0 place-items-center rounded-lg border border-teal-100 bg-[#f5faf7] text-teal-800 transition hover:border-teal-300 hover:bg-teal-50"
      >
        <Volume2 size={15} />
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        type="button"
        onClick={speak}
        aria-label="Nghe cách đọc"
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-2 text-xs font-semibold text-teal-800 shadow-2xs transition hover:border-teal-400 hover:bg-teal-50 sm:text-sm"
      >
        <Volume2 size={17} /> Nghe phát âm
      </button>
      {message && (
        <p role="status" className="text-xs text-slate-500">
          {message}
        </p>
      )}
    </div>
  );
}

function ReviewOne({
  card,
  remaining,
  disabled,
  onSaved,
}: {
  card: ReviewCard;
  remaining: number;
  disabled: boolean;
  onSaved: (state: ReviewState, outcome: ReviewOutcome) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [pending, setPending] = useState<ReviewSubmission | null>(null);
  const mutation = useGradeReview();

  async function grade(outcome: ReviewOutcome) {
    if (!card.state || mutation.isPending || disabled) return;
    // Retrying after a lost response sends the same request_id and outcome.
    const submission = pending ?? {
      request_id: crypto.randomUUID(),
      outcome,
      expected_updated_at: card.state.updated_at,
    };
    setPending(submission);
    try {
      const result = await mutation.mutateAsync({ id: card.id, submission });
      onSaved(result.state, submission.outcome);
    } catch {
      /* Keep payload for retry; cache refresh handles stale state. */
    }
  }

  return (
    <section className="surface-card space-y-5 p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="rounded-full bg-[#e6f3ec] px-3 py-1 text-teal-800">
          {card.lesson_code} · Mốc {stageNames[card.state?.stage ?? 0]}
        </span>
        <span className="rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-amber-800">
          Còn {remaining} thẻ cần ôn
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        aria-pressed={flipped}
        className={`flex min-h-[230px] w-full flex-col items-center justify-center rounded-2xl border px-5 py-8 text-center transition sm:min-h-[270px] sm:px-8 ${
          flipped
            ? 'border-teal-300 bg-white shadow-inner'
            : 'border-[#cbe4d5] bg-gradient-to-br from-[#eaf5ee] to-[#f4faf6] hover:border-teal-400'
        }`}
      >
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-teal-800">
          {flipped ? 'Nghĩa tiếng Việt' : 'Mặt trước · Tiếng Anh'}
        </span>

        <p
          lang={flipped ? 'vi' : 'en'}
          className="mt-4 max-w-xl break-words text-2xl font-bold leading-snug text-[#14393d] sm:text-4xl"
        >
          {flipped ? card.vietnamese : card.english}
        </p>

        {flipped && (
          <p lang="en" className="mt-3 text-sm font-medium text-slate-500 sm:text-base">
            {card.english}
          </p>
        )}

        <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 sm:text-sm">
          <RotateCcw size={15} />
          Chạm để {flipped ? 'xem lại mặt trước' : 'lật xem nghĩa'}
        </span>
      </button>

      <SpeakWord word={card.english} />

      <p className="text-center text-xs text-slate-500 sm:text-sm">
        {flipped
          ? 'Bạn có nhớ đúng nghĩa trước khi lật thẻ không?'
          : 'Hãy nhẩm nghĩa trước rồi chạm vào thẻ để lật và tự đánh giá.'}
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={
            !flipped ||
            disabled ||
            mutation.isPending ||
            Boolean(pending && pending.outcome !== 'again')
          }
          onClick={() => void grade('again')}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw size={17} />
          {mutation.isPending && pending?.outcome === 'again' ? 'Đang lưu...' : 'Chưa nhớ'}
        </button>

        <button
          type="button"
          disabled={
            !flipped ||
            disabled ||
            mutation.isPending ||
            Boolean(pending && pending.outcome !== 'remembered')
          }
          onClick={() => void grade('remembered')}
          className="btn-primary min-h-12 py-3"
        >
          <CheckCircle2 size={17} />
          {mutation.isPending && pending?.outcome === 'remembered' ? 'Đang lưu...' : 'Đã nhớ'}
        </button>
      </div>

      {mutation.isError && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          {isAxiosError(mutation.error) && mutation.error.response?.status === 409
            ? 'Thẻ đã được cập nhật hoặc chưa đến hạn. Danh sách đang được tải lại.'
            : 'Chưa xác nhận được kết quả. Hãy bấm lại đúng lựa chọn trước đó để gửi lại an toàn.'}
        </p>
      )}
    </section>
  );
}

export function FlashcardsPage() {
  const query = useReviews();
  const enroll = useEnrollReview();
  const [params, setParams] = useSearchParams();
  const [week, setWeek] = useState(params.get('week') ?? '');
  const [tab, setTab] = useState<'due' | 'library' | 'scheduled' | 'mastered'>(
    params.get('week') || params.get('mode') === 'library' ? 'library' : 'due',
  );
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');

  if (query.isPending) return <LoadingState />;
  if (query.isError) {
    return <ErrorState title="Không tải được thẻ ôn tập" retry={() => void query.refetch()} />;
  }

  const data = query.data;
  const due = data.cards
    .filter((c) => c.status === 'due')
    .sort((a, b) => (a.state?.due_at ?? '').localeCompare(b.state?.due_at ?? ''));
  const visible = data.cards.filter(
    (c) =>
      (tab === 'library' || c.status === tab) &&
      (!week || c.lesson_code === week) &&
      (!search.trim() ||
        [c.english, c.vietnamese, c.id].some((t) =>
          t.toLocaleLowerCase('vi').includes(search.trim().toLocaleLowerCase('vi')),
        )),
  );
  const enrolled = data.cards.length - data.counts.new;

  async function add(card: ReviewCard) {
    setNotice('');
    try {
      const state = await enroll.mutateAsync(card.id);
      setNotice(
        `Đã thêm “${card.english}”. Hẹn ôn đầu tiên: ${
          state.due_at ? dayLabel(state.due_at) : 'đã hoàn thành'
        }.`,
      );
    } catch {
      /* Mutation renders failure. */
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Ôn từ vựng (SRS)
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Lịch lặp lại ngắt quãng D1 → D3 → D7 → D14 tính từ ngày thêm thẻ (D0), theo giờ Việt Nam.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setTab('library');
            setWeek('');
            setParams({ mode: 'library' });
          }}
          className="btn-primary self-start sm:self-auto"
        >
          <Plus size={17} /> Thêm từ vào lịch ôn
        </button>
      </header>

      {!data.write_available && <ReviewSetupNotice setup={data.setup_required} />}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            title: 'Đến hạn hôm nay',
            value: data.counts.due,
            Icon: Clock3,
            color: 'bg-amber-50 text-amber-800',
          },
          {
            title: 'Đã thêm vào lịch',
            value: enrolled,
            Icon: Layers3,
            color: 'bg-[#e6f3ec] text-teal-800',
          },
          {
            title: 'Đang chờ đến ngày',
            value: data.counts.scheduled,
            Icon: CalendarDays,
            color: 'bg-blue-50 text-blue-800',
          },
          {
            title: 'Hoàn thành D14',
            value: data.counts.mastered,
            Icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-800',
          },
        ].map(({ title, value, Icon, color }) => (
          <div key={title} className="surface-card p-4 sm:p-5">
            <span className={`grid size-10 place-items-center rounded-xl ${color}`}>
              <Icon size={19} />
            </span>
            <p className="mt-3.5 text-2xl font-bold tabular-nums text-[#14393d] sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">{title}</p>
          </div>
        ))}
      </div>

      {notice && (
        <p
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-900"
        >
          {notice}
        </p>
      )}
      {enroll.isError && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Chưa lưu được thẻ. Thử lại; thêm cùng một thẻ sẽ không tạo bản ghi trùng.
        </p>
      )}

      {/* Horizontally Scrollable Filter Tabs */}
      <div
        className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Chọn nhóm thẻ"
      >
        {(
          [
            { id: 'due', name: `Cần ôn (${data.counts.due})` },
            { id: 'library', name: `Thư viện (${data.cards.length})` },
            { id: 'scheduled', name: `Sắp tới (${data.counts.scheduled})` },
            { id: 'mastered', name: `Hoàn thành (${data.counts.mastered})` },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={active}
              onClick={() => {
                setTab(item.id);
                setSearch('');
                if (item.id === 'due') {
                  setWeek('');
                  setParams({});
                }
              }}
              className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                  : 'border-[#d8e3dd] bg-white text-slate-600 hover:border-teal-400 hover:text-slate-900'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Due Review Mode vs Library Mode */}
      {tab === 'due' ? (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          {due[0] ? (
            <ReviewOne
              key={due[0].id + due[0].state?.updated_at}
              card={due[0]}
              remaining={due.length}
              disabled={!data.write_available}
              onSaved={(state, outcome) =>
                setNotice(
                  `${outcome === 'remembered' ? 'Đã ghi nhớ' : 'Đã ghi nhận chưa nhớ'}. ${
                    state.due_at
                      ? 'Lần ôn tiếp theo: ' + dayLabel(state.due_at)
                      : 'Hoàn thành vòng ôn D14!'
                  }`,
                )
              }
            />
          ) : (
            <div className="surface-card p-8 text-center sm:p-12">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e6f3ec] text-teal-700">
                <CheckCircle2 size={30} />
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Không còn thẻ đến hạn hôm nay</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
                Bạn đã hoàn thành lượt ôn hiện tại. Hãy thêm từ mới từ thư viện để bắt đầu lịch ôn vào ngày mai.
              </p>
              <button
                type="button"
                onClick={() => setTab('library')}
                className="btn-primary mt-5"
              >
                Mở thư viện từ vựng <ArrowRight size={17} />
              </button>
            </div>
          )}

          <aside className="surface-card space-y-4 p-5">
            <h2 className="text-base font-semibold text-slate-900">Chu trình ghi nhớ SRS</h2>
            <div className="grid grid-cols-5 gap-1.5 text-center">
              {['D0', 'D1', 'D3', 'D7', 'D14'].map((day, i) => (
                <span
                  key={day}
                  className={`rounded-lg py-2 text-xs font-bold ${
                    i === 0 ? 'bg-slate-100 text-slate-600' : 'bg-[#e6f3ec] text-teal-800'
                  }`}
                >
                  {day}
                </span>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              <strong>Đã nhớ:</strong> tiến lên mốc kế tiếp.
              <br />
              <strong>Chưa nhớ:</strong> giữ nguyên mốc hiện tại và hẹn ôn lại vào ngày mai.
            </p>
            <div className="border-t border-slate-100 pt-4">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700">Tiến độ hoàn thành D14</span>
                <span className="tabular-nums text-teal-800">
                  {data.counts.mastered}/{enrolled} thẻ
                </span>
              </div>
              <ProgressBar value={enrolled ? (data.counts.mastered / enrolled) * 100 : 0} />
            </div>
          </aside>
        </div>
      ) : (
        <section className="space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <label className="surface-card flex flex-1 items-center gap-2.5 px-3.5 py-2.5 focus-within:border-teal-700 focus-within:ring-3 focus-within:ring-teal-700/12">
              <Search size={18} className="shrink-0 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Tìm từ"
                placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..."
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
              className="input-field sm:w-44"
              value={week}
              onChange={(e) => setWeek(e.target.value)}
            >
              <option value="">Tất cả 12 tuần</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option value={`T${String(i + 1).padStart(2, '0')}`} key={i}>
                  Tuần {i + 1}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            Hiển thị <strong className="text-slate-800">{visible.length}</strong> từ và cụm từ
          </p>

          {visible.length ? (
            <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((card) => {
                const badgeTone =
                  card.status === 'due'
                    ? 'border-amber-200/80 bg-amber-50 text-amber-800'
                    : card.status === 'mastered'
                      ? 'border-emerald-200/80 bg-emerald-50 text-emerald-800'
                      : card.status === 'scheduled'
                        ? 'border-blue-200/80 bg-blue-50 text-blue-800'
                        : 'border-slate-200/80 bg-slate-50 text-slate-600';

                return (
                  <article
                    key={card.id}
                    className="surface-card flex flex-col p-4 sm:min-h-44 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#edf6f1] px-2 py-0.5 text-xs font-bold text-teal-800">
                        {card.lesson_code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeTone}`}>
                          {statusNames[card.status]}
                        </span>
                        <SpeakWord word={card.english} compact />
                      </div>
                    </div>

                    <h3 lang="en" className="mt-3 text-base font-bold text-[#14393d] sm:text-lg">
                      {card.english}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {card.vietnamese}
                    </p>

                    <div className="mt-auto pt-4">
                      {card.state ? (
                        <p className="rounded-xl bg-[#f7faf8] px-3 py-2 text-xs font-medium text-slate-600">
                          {card.state.stage === 4
                            ? 'Đã hoàn thành chu trình ôn D14'
                            : `Mốc ${stageNames[card.state.stage]} · Hẹn ôn ${
                                card.state.due_at ? dayLabel(card.state.due_at) : '–'
                              }`}
                        </p>
                      ) : (
                        <button
                          type="button"
                          disabled={!data.write_available || enroll.isPending}
                          onClick={() => void add(card)}
                          className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-[#ecf7f1] px-3.5 py-2 text-xs font-semibold text-teal-900 transition hover:border-teal-400 hover:bg-[#dff1e7] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          <Plus size={15} />
                          {enroll.isPending && enroll.variables === card.id
                            ? 'Đang thêm...'
                            : 'Thêm vào lịch ôn'}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-9 text-center">
              <BookOpen className="mx-auto text-slate-400" size={28} />
              <p className="mt-3 text-sm text-slate-500">Không có thẻ từ vựng phù hợp.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
