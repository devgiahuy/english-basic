import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock3,
  FileText,
  PencilLine,
  Plus,
  X,
} from 'lucide-react';
import type { ErrorCategory, ErrorEntry, ErrorInput } from '@english-checkpoint/shared';
import { useJournal, useSaveError } from '../features/review/hooks';
import { ErrorState, LoadingState } from '../features/learning/components';
import { dateLabel, skills } from '../features/exercises/model';

const categories: Record<ErrorCategory, string> = {
  grammar: 'Ngữ pháp',
  vocabulary: 'Từ vựng',
  pronunciation: 'Phát âm',
  listening: 'Nghe hiểu',
  writing: 'Viết',
  data: 'Sai dữ liệu / con số',
  other: 'Khác',
};

const defaultInput = (today: string): ErrorInput => ({
  original_text: '',
  correction: '',
  category: 'other',
  note: '',
  review_on: today,
  resolved: false,
});

const formatDay = (day: string) => day.split('-').reverse().join('/');

function ErrorForm({
  entry,
  today,
  onClose,
  setup,
}: {
  entry: ErrorEntry | null;
  today: string;
  onClose: (saved?: boolean) => void;
  setup: boolean;
}) {
  const [form, setForm] = useState<ErrorInput>(() =>
    entry
      ? {
          original_text: entry.original_text,
          correction: entry.correction,
          category: entry.category,
          note: entry.note,
          review_on: entry.review_on,
          resolved: entry.resolved,
        }
      : defaultInput(today),
  );
  const [requestId] = useState(() => entry?.id ?? crypto.randomUUID());
  const save = useSaveError();

  const update = <K extends keyof ErrorInput>(field: K, value: ErrorInput[K]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.original_text.trim() || !form.correction.trim() || save.isPending || setup) return;
    try {
      await save.mutateAsync({ id: requestId, input: form, editing: Boolean(entry) });
      onClose(true);
    } catch {
      /* retain form */
    }
  }

  return (
    <form
      onSubmit={(event) => void submit(event)}
      className="surface-card space-y-4 border-teal-300/80 p-4 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            {entry ? 'Chỉnh sửa ghi chú lỗi' : 'Ghi lại một lỗi sai mới'}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Ghi lại câu chưa chuẩn, câu đã sửa đúng và điểm cần lưu ý để tránh lặp lại.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onClose()}
          disabled={save.isPending}
          aria-label="Đóng biểu mẫu"
          className="grid size-9 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50"
        >
          <X size={17} />
        </button>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
          <span>Câu gốc / lỗi sai</span>
          <textarea
            className="input-field mt-1.5 resize-y"
            rows={3}
            required
            maxLength={2000}
            value={form.original_text}
            onChange={(e) => update('original_text', e.target.value)}
            placeholder="Ví dụ: I am work in QC."
          />
        </label>

        <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
          <span>Câu sửa đúng</span>
          <textarea
            className="input-field mt-1.5 resize-y"
            rows={3}
            required
            maxLength={2000}
            value={form.correction}
            onChange={(e) => update('correction', e.target.value)}
            placeholder="Ví dụ: I work in QC."
          />
        </label>

        <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
          <span>Nhóm lỗi</span>
          <select
            className="input-field mt-1.5"
            value={form.category}
            onChange={(e) => update('category', e.target.value as ErrorCategory)}
          >
            {Object.entries(categories).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
          <span>Ngày kiểm lại</span>
          <input
            type="date"
            value={form.review_on ?? ''}
            onChange={(e) => update('review_on', e.target.value || null)}
            className="input-field mt-1.5"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
        <span>Lý do / ghi chú ghi nhớ</span>
        <textarea
          rows={3}
          maxLength={4000}
          value={form.note}
          onChange={(e) => update('note', e.target.value)}
          className="input-field mt-1.5 resize-y"
          placeholder="Vì sao sai? Quy tắc hoặc ngữ cảnh cần nhớ là gì?"
        />
      </label>

      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          className="size-4 rounded accent-teal-700"
          checked={form.resolved}
          onChange={(e) => update('resolved', e.target.checked)}
        />
        <span>Đã sửa và nắm vững lỗi này</span>
      </label>

      {save.isError && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          Không lưu được. Nội dung bạn nhập vẫn được giữ để gửi lại.
        </p>
      )}

      <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => onClose()}
          disabled={save.isPending}
          className="btn-secondary"
        >
          Hủy
        </button>
        <button
          disabled={
            save.isPending || setup || !form.original_text.trim() || !form.correction.trim()
          }
          className="btn-primary"
          type="submit"
        >
          {save.isPending ? 'Đang lưu...' : 'Lưu vào nhật ký'}
          <CheckCircle2 size={17} />
        </button>
      </div>
    </form>
  );
}

export function JournalPage() {
  const query = useJournal();
  const quick = useSaveError();
  const [tab, setTab] = useState<'errors' | 'drafts'>('errors');
  const [filter, setFilter] = useState<'all' | 'unresolved' | 'resolved' | 'due'>('all');
  const [editing, setEditing] = useState<ErrorEntry | null | undefined>(undefined);
  const [notice, setNotice] = useState('');

  if (query.isPending) return <LoadingState />;
  if (query.isError) {
    return <ErrorState title="Không tải được nhật ký" retry={() => void query.refetch()} />;
  }

  const data = query.data;
  const entries = data.entries.filter(
    (e) =>
      filter === 'all' ||
      (filter === 'unresolved' && !e.resolved) ||
      (filter === 'resolved' && e.resolved) ||
      (filter === 'due' && !e.resolved && e.review_on !== null && e.review_on <= data.today),
  );

  async function toggle(entry: ErrorEntry) {
    setNotice('');
    try {
      await quick.mutateAsync({
        id: entry.id,
        input: { resolved: !entry.resolved },
        editing: true,
      });
      setNotice(
        entry.resolved ? 'Đã mở lại lỗi để tiếp tục ôn.' : 'Đã đánh dấu lỗi đã sửa.',
      );
    } catch {
      /* shown below */
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Nhật ký học tập
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Theo dõi các lỗi cần khắc phục và khôi phục bản nháp bài thực hành đang làm dở.
          </p>
        </div>
        <button
          type="button"
          disabled={data.setup_required}
          onClick={() => {
            setTab('errors');
            setEditing(null);
            setNotice('');
          }}
          className="btn-primary self-start sm:self-auto"
        >
          <Plus size={18} /> Thêm lỗi sai
        </button>
      </div>

      {/* Balanced 3-Column Summary Strip */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {[
          {
            title: 'Tổng lỗi đã ghi',
            shortTitle: 'Tổng lỗi',
            value: data.total_errors,
            Icon: BookMarked,
            tone: 'bg-[#e6f3ec] text-teal-800',
          },
          {
            title: 'Lỗi chưa sửa',
            shortTitle: 'Chưa sửa',
            value: data.unresolved_count,
            Icon: Clock3,
            tone: 'bg-amber-50 text-amber-800',
          },
          {
            title: 'Bản nháp đã lưu',
            shortTitle: 'Bản nháp',
            value: data.drafts.length,
            Icon: FileText,
            tone: 'bg-indigo-50 text-indigo-800',
          },
        ].map(({ title, shortTitle, value, Icon, tone }) => (
          <div key={title} className="surface-card p-3.5 sm:p-5">
            <span className={`grid size-9 place-items-center rounded-xl sm:size-10 ${tone}`}>
              <Icon size={18} />
            </span>
            <p className="mt-3 text-2xl font-bold tabular-nums text-[#14393d] sm:text-3xl">
              {value}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 sm:hidden">{shortTitle}</p>
            <p className="mt-1 hidden text-sm text-slate-500 sm:block">{title}</p>
          </div>
        ))}
      </div>

      {/* Main Section Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'errors', label: `Lỗi sai (${data.total_errors})` },
            { id: 'drafts', label: `Bản nháp (${data.drafts.length})` },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-pressed={active}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                  : 'border-[#d8e3dd] bg-white text-slate-600 hover:border-teal-400 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'errors' ? (
        <div className="space-y-4">
          {data.setup_required && (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Cần áp dụng SQL Phase 5 trước khi thêm hoặc sửa nhật ký lỗi.
            </p>
          )}

          {editing !== undefined && (
            <ErrorForm
              key={editing?.id ?? 'new'}
              entry={editing}
              today={data.today}
              setup={data.setup_required}
              onClose={(saved) => {
                setEditing(undefined);
                if (saved) setNotice('Đã lưu vào nhật ký.');
              }}
            />
          )}

          {notice && (
            <p
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-900"
            >
              {notice}
            </p>
          )}
          {quick.isError && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
              Không cập nhật được trạng thái lỗi. Vui lòng thử lại.
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500 sm:text-sm">
              Hiển thị tối đa 100 lỗi gần nhất (<strong className="text-slate-800">{entries.length}</strong> phù hợp).
            </p>
            <div
              role="group"
              aria-label="Lọc lỗi"
              className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:px-0"
            >
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unresolved', label: 'Chưa sửa' },
                  { id: 'due', label: 'Đến hạn kiểm lại' },
                  { id: 'resolved', label: 'Đã sửa' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    filter === f.id
                      ? 'border-teal-700 bg-[#e6f3ec] text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {entries.length ? (
            <div className="space-y-3.5">
              {entries.map((entry) => (
                <article key={entry.id} className="surface-card space-y-4 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {categories[entry.category] ?? entry.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          entry.resolved
                            ? 'border-emerald-200/80 bg-emerald-50 text-emerald-800'
                            : 'border-amber-200/80 bg-amber-50 text-amber-800'
                        }`}
                      >
                        {entry.resolved ? 'Đã sửa' : 'Cần ôn'}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">{dateLabel(entry.created_at)}</span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-amber-200/60 bg-amber-50/70 p-3.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                        Câu gốc / Lỗi
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">
                        {entry.original_text}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-200/60 bg-emerald-50/70 p-3.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Câu sửa đúng
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap break-words text-sm font-medium leading-relaxed text-slate-900">
                        {entry.correction}
                      </p>
                    </div>
                  </div>

                  {entry.note && (
                    <p className="rounded-xl bg-[#f8faf9] p-3 whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {entry.note}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock3 size={14} />
                      {entry.review_on
                        ? `Kiểm lại: ${formatDay(entry.review_on)}`
                        : 'Chưa đặt ngày kiểm lại'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={data.setup_required || quick.isPending}
                        onClick={() => setEditing(entry)}
                        className="btn-secondary min-h-9 px-3 py-1.5 text-xs sm:text-sm"
                      >
                        <PencilLine size={14} /> Sửa
                      </button>
                      <button
                        type="button"
                        disabled={data.setup_required || quick.isPending}
                        onClick={() => void toggle(entry)}
                        className="inline-flex min-h-9 items-center justify-center rounded-xl border border-teal-200 bg-[#e8f5ee] px-3.5 py-1.5 text-xs font-semibold text-teal-900 transition hover:bg-[#daf0e4] disabled:opacity-50 sm:text-sm"
                      >
                        {entry.resolved ? 'Mở lại' : 'Đánh dấu đã sửa'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-9 text-center">
              <BookMarked size={30} className="mx-auto text-slate-400" />
              <p className="mt-3 text-sm text-slate-500">
                Chưa có lỗi phù hợp. Bạn có thể bấm “Thêm lỗi sai” để lưu lại lỗi từ bài luyện tập.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2">
          {data.drafts.length ? (
            data.drafts.map((draft) => {
              const SkillIcon = skills[draft.kind].icon;
              return (
                <Link
                  key={draft.exercise_id}
                  to={`/exercises/${draft.exercise_id}`}
                  className="surface-card-interactive flex flex-col p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f4ed] px-2.5 py-1 text-xs font-semibold text-teal-800">
                      <SkillIcon size={13} />
                      {skills[draft.kind].label}
                    </span>
                    <span className="text-xs text-slate-500">{dateLabel(draft.updated_at)}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">{draft.title}</h3>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-500">
                    {draft.content}
                  </p>
                  <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-teal-800 sm:text-sm">
                    Mở bài và khôi phục bản nháp <ArrowRight size={15} />
                  </p>
                </Link>
              );
            })
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-9 text-center md:col-span-2">
              <FileText className="mx-auto text-slate-400" size={30} />
              <p className="mt-3 text-sm text-slate-500">
                Chưa có bản nháp. Trong một bài thực hành, chọn “Lưu bản nháp” để tiếp tục sau.
              </p>
              <Link to="/exercises" className="btn-secondary mt-4">
                Mở thư viện bài tập <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
