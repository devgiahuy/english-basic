import {
  assessmentFields,
  countEmailWords,
  fixedListeningTotal,
  type ExerciseDetail,
  type PracticeAssessment,
  type PracticeAssessmentInput,
} from '@english-checkpoint/shared';
import { ClipboardCheck } from 'lucide-react';

type NumericKey =
  | 'speaking_seconds'
  | 'listening_correct'
  | 'listening_total'
  | 'measurement_correct';
type BooleanKey =
  | 'schedule_day'
  | 'schedule_time'
  | 'schedule_timezone'
  | 'pending_status_confirmed';

const numberLabels: Record<NumericKey, string> = {
  speaking_seconds: 'Thời lượng nói thực tế (giây)',
  listening_correct: 'Số dữ liệu nghe đúng',
  listening_total: 'Tổng số dữ liệu nghe',
  measurement_correct: 'Số phép phân loại kết quả đo đúng (0–5)',
};

const boolLabels: Record<BooleanKey, string> = {
  schedule_day: 'Tin nhắn chốt đúng ngày',
  schedule_time: 'Tin nhắn chốt đúng giờ',
  schedule_timezone: 'Tin nhắn chốt đúng múi giờ',
  pending_status_confirmed: 'Nêu đúng trạng thái lô đang chờ xem xét',
};

export function validAssessment(value: PracticeAssessmentInput, exercise: ExerciseDetail) {
  const fields = assessmentFields(exercise.id, exercise.kind);
  return (
    Object.entries(value).every(
      ([key, v]) =>
        v === undefined ||
        (new Set<string>(fields).has(key) &&
          (typeof v === 'boolean' ||
            (Number.isInteger(v) &&
              typeof v === 'number' &&
              v >= 0 &&
              v <=
                (key === 'speaking_seconds'
                  ? 3600
                  : key === 'measurement_correct'
                    ? 5
                    : 100)))),
    ) &&
    ((value.listening_correct === undefined && value.listening_total === undefined) ||
      (value.listening_correct !== undefined &&
        value.listening_total !== undefined &&
        value.listening_total > 0 &&
        value.listening_correct <= value.listening_total))
  );
}

export function AssessmentFields({
  exercise,
  value,
  onChange,
  note,
  disabled,
}: {
  exercise: ExerciseDetail;
  value: PracticeAssessmentInput;
  onChange: (v: PracticeAssessmentInput) => void;
  note: string;
  disabled: boolean;
}) {
  const fields = assessmentFields(exercise.id, exercise.kind);
  if (!fields.length) return null;
  const fixed = fixedListeningTotal(exercise.id);

  function setNumber(key: NumericKey, raw: string) {
    const next = { ...value };
    if (raw === '') delete next[key];
    else next[key] = Number(raw);
    if (key === 'listening_correct' && fixed !== undefined) {
      if (raw === '') delete next.listening_total;
      else next.listening_total = fixed;
    }
    onChange(next);
  }

  const wordCount = exercise.id === 'T12-final-writing' ? countEmailWords(note) : 0;
  const wordInRange = wordCount >= 80 && wordCount <= 120;

  return (
    <fieldset
      disabled={disabled}
      className="space-y-4 rounded-2xl border border-[#dce6e0] bg-[#fafcfb] p-4 sm:p-5"
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#e4f3eb] text-teal-800">
          <ClipboardCheck size={17} />
        </span>
        <div>
          <legend className="text-sm font-semibold text-slate-900 sm:text-base">
            Chỉ số thực hành tự đối chiếu
          </legend>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
            Đối chiếu với đề và đáp án. Có thể bỏ trống khi chưa biết; mốc đánh giá sẽ chờ đủ dữ liệu. Sau khi xem kết quả, bạn có thể bổ sung và nộp lại.
          </p>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {fields
          .filter((key): key is NumericKey => key in numberLabels)
          .filter((key) => key !== 'listening_total' || fixed === undefined)
          .map((key) => (
            <label key={key} className="block text-xs font-semibold text-slate-700 sm:text-sm">
              <span>
                {numberLabels[key]}
                {key === 'listening_correct' && fixed !== undefined ? ` (trên ${fixed})` : ''}
              </span>
              <input
                type="number"
                min={key === 'listening_total' ? 1 : 0}
                max={
                  key === 'speaking_seconds'
                    ? 3600
                    : key === 'measurement_correct'
                      ? 5
                      : key === 'listening_correct' && fixed !== undefined
                        ? fixed
                        : 100
                }
                step={1}
                placeholder="Chưa xác định"
                value={value[key] ?? ''}
                onChange={(e) => setNumber(key, e.target.value)}
                className="input-field mt-1.5"
              />
            </label>
          ))}

        {fields
          .filter((key): key is BooleanKey => key in boolLabels)
          .map((key) => (
            <label key={key} className="block text-xs font-semibold text-slate-700 sm:text-sm">
              <span>{boolLabels[key]}</span>
              <select
                value={value[key] === undefined ? '' : String(value[key])}
                onChange={(e) => {
                  const next = { ...value };
                  if (e.target.value === '') delete next[key];
                  else next[key] = e.target.value === 'true';
                  onChange(next);
                }}
                className="input-field mt-1.5"
              >
                <option value="">Chưa xác định</option>
                <option value="true">Có</option>
                <option value="false">Không</option>
              </select>
            </label>
          ))}
      </div>

      {exercise.id === 'T12-final-writing' && (
        <div
          className={`rounded-xl border p-3 text-xs leading-relaxed sm:text-sm ${
            wordInRange
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-teal-200/80 bg-teal-50/70 text-teal-900'
          }`}
        >
          Thân email hiện tại: <strong className="tabular-nums">{wordCount} từ</strong> (mục tiêu 80–120 từ). Nhập <code className="rounded bg-white/80 px-1">Subject:</code>, lời chào và chữ ký trên dòng riêng để đếm chính xác.
        </div>
      )}

      {!validAssessment(value, exercise) && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700 sm:text-sm">
          Kiểm tra số liệu: nhập cả số đúng và tổng số, số đúng không vượt quá tổng.
        </p>
      )}
    </fieldset>
  );
}

export function AssessmentResult({ assessment }: { assessment: PracticeAssessment }) {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">Chỉ số thực hành đã lưu</h3>
      <dl className="mt-2.5 divide-y divide-slate-100 text-sm">
        {Object.entries(assessment).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
            <dt className="text-xs text-slate-600 sm:text-sm">
              {numberLabels[key as NumericKey] ??
                boolLabels[key as BooleanKey] ??
                (key === 'email_word_count' ? 'Số từ thân email' : key)}
            </dt>
            <dd className="shrink-0 font-semibold tabular-nums text-teal-800">
              {typeof value === 'boolean' ? (value ? 'Có' : 'Không') : value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
