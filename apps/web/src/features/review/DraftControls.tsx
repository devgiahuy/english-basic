import type { ExerciseKind } from '@english-checkpoint/shared';
import { FileText, Save } from 'lucide-react';
import { useDraft, useSaveDraft } from './hooks';
import { dateLabel } from '../exercises/model';

export function DraftControls({
  exerciseId,
  kind,
  note,
  onLoad,
}: {
  exerciseId: string;
  kind: ExerciseKind;
  note: string;
  onLoad: (value: string) => void;
}) {
  const draft = useDraft(exerciseId, kind !== 'quiz');
  const save = useSaveDraft(exerciseId);
  if (kind === 'quiz') return null;

  return (
    <div className="space-y-2.5 rounded-2xl border border-[#dce6e0] bg-[#f7faf8] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <FileText size={16} className="text-teal-700" /> Bản nháp đồng bộ
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {draft.isPending
              ? 'Đang kiểm tra bản nháp...'
              : draft.isError
                ? 'Không tải được bản nháp.'
                : draft.data
                  ? `Lưu gần nhất: ${dateLabel(draft.data.updated_at)}`
                  : 'Lưu nội dung chữ đang viết để tiếp tục sau trên mọi thiết bị.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {draft.data && (
            <button
              disabled={save.isPending}
              type="button"
              onClick={() => onLoad(draft.data!.content)}
              className="btn-secondary min-h-10 flex-1 px-3.5 py-2 text-xs sm:flex-initial sm:text-sm"
            >
              Mở bản nháp
            </button>
          )}
          <button
            type="button"
            disabled={!note.trim() || save.isPending}
            onClick={() => save.mutate(note)}
            className="btn-secondary min-h-10 flex-1 border-teal-300 px-3.5 py-2 text-xs sm:flex-initial sm:text-sm"
          >
            <Save size={15} />
            {save.isPending ? 'Đang lưu...' : 'Lưu bản nháp'}
          </button>
        </div>
      </div>

      {save.isError && (
        <p role="alert" className="text-xs font-medium text-red-700">
          Không lưu được. Nội dung đang nhập vẫn được giữ trên trang.
        </p>
      )}
      {save.isSuccess && (
        <p role="status" className="text-xs font-medium text-emerald-800">
          Bản nháp đã được lưu vào tài khoản.
        </p>
      )}
      {draft.isError && (
        <button
          type="button"
          onClick={() => void draft.refetch()}
          className="text-xs font-semibold text-teal-800 underline"
        >
          Tải lại bản nháp
        </button>
      )}
    </div>
  );
}
