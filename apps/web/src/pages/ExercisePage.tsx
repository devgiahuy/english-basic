import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleX,
  Clock3,
  Headphones,
  RotateCcw,
  Square,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  assessmentFields,
  type ExerciseAttempt,
  type ExerciseDetail,
  type ExerciseSubmission,
  type PracticeAssessmentInput,
} from '@english-checkpoint/shared';
import { isAxiosError } from 'axios';
import {
  useAttempt,
  useExercise,
  useListeningScript,
  useSubmitAttempt,
} from '../features/exercises/hooks';
import { dateLabel, hasRubric, scoreLabel, skills } from '../features/exercises/model';
import {
  AssessmentFields,
  AssessmentResult,
  validAssessment,
} from '../features/exercises/AssessmentFields';
import { DraftControls } from '../features/review/DraftControls';
import { SpeakingRecorder } from '../features/exercises/SpeakingRecorder';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';
import { Markdown } from '../features/learning/Markdown';
import { GradingNotice } from './ExercisesPage';

function ListeningPlayer({ exercise }: { exercise: ExerciseDetail }) {
  const script = useListeningScript(exercise.id);
  const alive = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  async function listen() {
    setMessage('');
    if (!('speechSynthesis' in window)) {
      setMessage('Trình duyệt chưa hỗ trợ đọc văn bản. Hãy dùng nguồn nghe hoặc nhờ người đọc theo đề.');
      return;
    }
    try {
      const data = script.data ?? (await script.mutateAsync());
      if (!alive.current) return;
      if (!data.script) {
        setMessage('Bài này chưa có kịch bản riêng để đọc tự động. Hãy dùng nguồn hoặc người đọc được chỉ định trong đề.');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(data.script);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      utterance.onend = () => {
        if (alive.current) setPlaying(false);
      };
      utterance.onerror = () => {
        if (alive.current) {
          setPlaying(false);
          setMessage('Không phát được giọng đọc. Hãy thử lại hoặc dùng nguồn nghe trong đề.');
        }
      };
      setPlaying(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      if (alive.current) {
        setMessage('Không tải được đoạn nghe. Hãy thử lại hoặc dùng nguồn được ghi trong đề.');
      }
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#d6e4ea] bg-[#f3f8fa] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Nghe kịch bản bằng giọng đọc trình duyệt</p>
        {playing && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
            <span className="size-2 animate-pulse rounded-full bg-teal-700" /> Đang phát
          </span>
        )}
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Nếu bài có kịch bản riêng, nghe hai lượt rồi ghi dữ liệu. Đây là giọng tổng hợp trình duyệt, không phải bản thu người bản xứ.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          disabled={!exercise.grading_available || script.isPending || playing}
          onClick={() => void listen()}
          className="btn-primary"
        >
          <Headphones size={17} />
          {script.isPending ? 'Đang tải...' : 'Phát đoạn nghe'}
        </button>
        {playing && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              window.speechSynthesis.cancel();
              setPlaying(false);
            }}
          >
            <Square size={15} /> Dừng phát
          </button>
        )}
      </div>
      {message && (
        <p role="status" className="rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {message}
        </p>
      )}
    </div>
  );
}

function AttemptResult({
  attempt,
  exercise,
}: {
  attempt: ExerciseAttempt;
  exercise: ExerciseDetail;
}) {
  const response = attempt.response;
  return (
    <section className="surface-card space-y-5 border-[#c7e3d2] p-4 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 size={15} /> Bài làm đã lưu
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#14393d] sm:text-3xl">
            {scoreLabel(attempt, exercise.rubric)}
          </h2>
          {attempt.feedback && (
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{attempt.feedback}</p>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          <Clock3 size={13} />
          {dateLabel(attempt.created_at)}
        </span>
      </div>

      {response.mode === 'quiz' ? (
        <>
          <ProgressBar
            value={
              attempt.question_count
                ? ((attempt.correct_count ?? 0) / attempt.question_count) * 100
                : 0
            }
          />
          <div className="space-y-3">
            {response.review.map((review, i) => {
              const question = exercise.questions.find((q) => q.id === review.questionId);
              return (
                <div
                  key={review.questionId}
                  className={`rounded-xl border p-4 ${
                    review.correct
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-amber-200 bg-amber-50/40'
                  }`}
                >
                  <h3 className="flex items-start gap-2 text-sm font-semibold text-slate-900 sm:text-base">
                    {review.correct ? (
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                    ) : (
                      <CircleX size={18} className="mt-0.5 shrink-0 text-amber-700" />
                    )}
                    <span>
                      Câu {i + 1}. {question?.prompt ?? review.questionId}
                    </span>
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                    Bạn chọn:{' '}
                    <strong className="font-semibold">
                      {review.selected}.{' '}
                      {question?.options.find((o) => o.id === review.selected)?.text}
                    </strong>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-teal-800 sm:text-sm">
                    Đáp án đúng: {review.answer}.{' '}
                    {question?.options.find((o) => o.id === review.answer)?.text}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {review.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </>
      ) : response.mode === 'practice' ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200/80 bg-[#f8faf9] p-4">
            <h3 className="text-sm font-semibold text-slate-900">Bài làm của bạn</h3>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">
              {response.text}
            </p>
          </div>

          {attempt.rubric_scores && hasRubric(exercise.rubric) && (
            <div className="rounded-xl border border-slate-200/90 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-900">Điểm tự đánh giá rubric</h3>
              <div className="mt-2.5 divide-y divide-slate-100">
                {exercise.rubric.criteria.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 py-2 text-xs text-slate-600 first:pt-0 last:pb-0 sm:text-sm"
                  >
                    <span>{c.label}</span>
                    <span className="shrink-0 font-semibold tabular-nums text-teal-800">
                      {attempt.rubric_scores?.[c.id] ?? 0}/{c.max}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {response.assessment && <AssessmentResult assessment={response.assessment} />}

          {response.references.length > 0 ? (
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900">Nội dung tham khảo</h3>
              {response.references.map((reference, i) => (
                <div key={i} className="rounded-xl border border-slate-200/90 bg-[#fafcfb] p-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal-800">
                    {reference.kind === 'script'
                      ? 'Kịch bản nghe'
                      : reference.kind === 'model'
                        ? 'Bài mẫu tham khảo'
                        : 'Đáp án / gợi ý'}
                  </p>
                  <Markdown text={reference.markdown} />
                </div>
              ))}
            </section>
          ) : (
            <p className="text-sm text-slate-500">
              Bài này không có nội dung tham khảo riêng. Hãy đối chiếu với đề bài và giáo trình.
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}

function ExerciseWorkspace({ exercise }: { exercise: ExerciseDetail }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const [scores, setScores] = useState<Record<string, number>>({});
  const [assessment, setAssessment] = useState<PracticeAssessmentInput>({});
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const [started, setStarted] = useState(() => Date.now());
  const [current, setCurrent] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ExerciseAttempt | null>(null);

  const submit = useSubmitAttempt(exercise.id);
  const past = useAttempt(exercise.id, current);
  const shown = submitted ?? past.data;
  const { icon: Icon, label, color } = skills[exercise.kind];
  const rubric = hasRubric(exercise.rubric) ? exercise.rubric : null;
  const isQuiz = exercise.kind === 'quiz';
  const answered = Object.keys(answers).length;
  const ready = isQuiz
    ? exercise.questions.length > 0 && answered === exercise.questions.length
    : Boolean(note.trim()) &&
      validAssessment(assessment, exercise) &&
      (!rubric || rubric.criteria.every((c) => Object.hasOwn(scores, c.id)));

  function reset() {
    setCurrent(null);
    setSubmitted(null);
    setAnswers({});
    setNote('');
    setScores({});
    setAssessment({});
    setRequestId(crypto.randomUUID());
    setStarted(Date.now());
    submit.reset();
  }

  function resumeAssessment(attempt: ExerciseAttempt) {
    if (attempt.response.mode !== 'practice') return;
    const { email_word_count: _wordCount, ...saved } = attempt.response.assessment ?? {};
    void _wordCount;
    reset();
    setNote(attempt.response.text);
    setScores(attempt.rubric_scores ?? {});
    setAssessment(saved);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !exercise.grading_available || submit.isPending) return;
    const common = {
      request_id: requestId,
      duration_seconds: Math.min(86400, Math.max(0, Math.floor((Date.now() - started) / 1000))),
    };
    const payload: ExerciseSubmission = isQuiz
      ? { ...common, mode: 'quiz', answers }
      : { ...common, mode: 'practice', text: note.trim(), rubric_scores: scores, assessment };
    try {
      const result = await submit.mutateAsync(payload);
      setSubmitted(result);
      setCurrent(null);
    } catch {
      /* Mutation renders the error. Keep request_id for safe retry. */
    }
  }

  return (
    <div className="space-y-5">
      {/* Breadcrumb Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <Link
          to={exercise.checkpoint_code ? '/checkpoints' : '/exercises'}
          className="inline-flex items-center gap-1.5 font-semibold text-teal-800 hover:underline"
        >
          <ArrowLeft size={15} />
          {exercise.checkpoint_code ? 'Mốc đánh giá' : 'Thư viện bài tập'}
        </Link>
        {exercise.session_code && (
          <Link
            to={`/roadmap/${exercise.session_code.split('-')[0]}/${exercise.session_code}`}
            className="rounded-full border border-[#d6e3dc] bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-teal-400 hover:text-teal-800"
          >
            Về buổi học {exercise.session_code}
          </Link>
        )}
      </nav>

      {/* Exercise Title Header */}
      <header className="flex items-start gap-3.5 sm:gap-4">
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl sm:size-12 ${color}`}>
          <Icon size={22} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-teal-800">
            {label} · {exercise.session_code ?? 'Đánh giá đầu vào'}
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {exercise.title}
          </h1>
        </div>
      </header>

      {!exercise.grading_available && <GradingNotice />}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 space-y-5">
          {/* Exercise Prompt */}
          <section className="surface-card space-y-3 p-4 sm:p-7">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">Yêu cầu bài tập</h2>
            <Markdown text={exercise.prompt_markdown} />
          </section>

          {/* Attempt Result OR Submission Form */}
          {shown ? (
            <div className="space-y-4">
              <AttemptResult attempt={shown} exercise={exercise} />
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <button type="button" onClick={reset} className="btn-primary">
                  <RotateCcw size={16} /> Làm lại bài
                </button>
                {shown.response.mode === 'practice' &&
                  assessmentFields(exercise.id, exercise.kind).length > 0 && (
                    <button
                      type="button"
                      onClick={() => resumeAssessment(shown)}
                      className="btn-secondary"
                    >
                      Bổ sung tự đánh giá (nộp lần mới)
                    </button>
                  )}
                <Link to="/journal" className="btn-secondary">
                  Ghi lỗi vào nhật ký <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ) : current ? (
            past.isError ? (
              <ErrorState title="Không tải được kết quả" retry={() => void past.refetch()} />
            ) : (
              <LoadingState />
            )
          ) : (
            <form
              onSubmit={(event) => void onSubmit(event)}
              className="surface-card space-y-5 p-4 sm:p-7"
            >
              {isQuiz ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">Chọn đáp án</h2>
                    <span className="rounded-full bg-[#e6f3ec] px-3 py-1 text-xs font-semibold tabular-nums text-teal-800">
                      {answered}/{exercise.questions.length} câu
                    </span>
                  </div>
                  <ProgressBar
                    value={
                      exercise.questions.length
                        ? (answered / exercise.questions.length) * 100
                        : 0
                    }
                  />

                  <div className="space-y-4">
                    {exercise.questions.map((question, i) => (
                      <fieldset
                        key={question.id}
                        disabled={submit.isPending}
                        className="space-y-2.5 rounded-2xl border border-slate-200/90 bg-[#fafcfb] p-4"
                      >
                        <legend className="px-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
                          Câu {i + 1}
                        </legend>
                        <p className="mb-3 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                          {question.prompt}
                        </p>
                        {question.options.map((option) => {
                          const selected = answers[question.id] === option.id;
                          return (
                            <label
                              key={option.id}
                              className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed transition ${
                                selected
                                  ? 'border-teal-700 bg-[#e8f5ee] font-medium text-[#123c35]'
                                  : 'border-slate-200 bg-white hover:border-teal-300'
                              }`}
                            >
                              <input
                                type="radio"
                                className="mt-1 size-4 shrink-0 accent-teal-700"
                                name={question.id}
                                value={option.id}
                                checked={selected}
                                onChange={() =>
                                  setAnswers((prev) => ({ ...prev, [question.id]: option.id }))
                                }
                              />
                              <span>
                                <span className="mr-1.5 font-bold">{option.id}.</span>
                                {option.text}
                              </span>
                            </label>
                          );
                        })}
                      </fieldset>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {(exercise.kind === 'listening' ||
                    ['T04-checkpoint', 'T12-final-speaking', 'T12-final-writing'].includes(
                      exercise.id,
                    )) && <ListeningPlayer exercise={exercise} />}

                  {exercise.kind === 'speaking' && <SpeakingRecorder />}

                  <label className="block text-sm font-semibold text-slate-800">
                    <span>
                      {exercise.kind === 'speaking'
                        ? 'Ghi lại nội dung bạn đã nói hoặc ghi chú tự đánh giá'
                        : 'Bài làm của bạn'}
                    </span>
                    <textarea
                      value={note}
                      maxLength={8000}
                      rows={8}
                      required
                      disabled={submit.isPending}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={
                        exercise.kind === 'speaking'
                          ? 'Viết lại nội dung đã thực hành, hoặc nhận xét sau khi nói...'
                          : 'Nhập câu trả lời của bạn tại đây...'
                      }
                      className="input-field mt-2 resize-y leading-relaxed"
                    />
                    <span className="mt-1 block text-right text-xs tabular-nums text-slate-400">
                      {note.length}/8000
                    </span>
                  </label>

                  <DraftControls
                    exerciseId={exercise.id}
                    kind={exercise.kind}
                    note={note}
                    onLoad={setNote}
                  />

                  <AssessmentFields
                    exercise={exercise}
                    value={assessment}
                    onChange={setAssessment}
                    note={note}
                    disabled={submit.isPending}
                  />

                  {rubric && (
                    <section className="space-y-4 rounded-2xl border border-[#dce6e0] bg-[#fafcfb] p-4 sm:p-5">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                          Tự đánh giá theo rubric
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                          Chọn điểm cho từng tiêu chí dựa trên bài làm thực tế của bạn (không phải điểm AI chấm).
                        </p>
                      </div>

                      <div className="divide-y divide-slate-200/70">
                        {rubric.criteria.map((c) => (
                          <fieldset
                            disabled={submit.isPending}
                            className="flex flex-col gap-2.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                            key={c.id}
                          >
                            <legend className="sr-only">{c.label}</legend>
                            <span className="text-sm font-medium text-slate-800">{c.label}</span>
                            <div className="flex flex-wrap gap-2">
                              {Array.from({ length: c.max + 1 }, (_, i) => {
                                const activeScore = scores[c.id] === i;
                                return (
                                  <label
                                    key={i}
                                    className={`grid min-h-10 min-w-11 cursor-pointer place-items-center rounded-xl border px-3 py-1.5 text-sm font-semibold tabular-nums transition ${
                                      activeScore
                                        ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400'
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={'criterion-' + c.id}
                                      className="sr-only"
                                      checked={activeScore}
                                      onChange={() =>
                                        setScores((prev) => ({ ...prev, [c.id]: i }))
                                      }
                                    />
                                    {i}
                                  </label>
                                );
                              })}
                            </div>
                          </fieldset>
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-sm">
                        <span className="text-slate-600">Tổng điểm tự chấm</span>
                        <span className="font-bold tabular-nums text-teal-800">
                          {Object.values(scores).reduce((a, b) => a + b, 0)}/{rubric.maxScore}
                        </span>
                      </div>
                    </section>
                  )}
                </>
              )}

              {submit.isError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-relaxed text-red-800"
                >
                  {isAxiosError(submit.error) && submit.error.response?.status === 503
                    ? 'Dịch vụ chấm bài chưa được cấu hình.'
                    : isAxiosError(submit.error) && submit.error.response?.status === 400
                      ? 'Kiểm tra lại đáp án hoặc điểm tự đánh giá.'
                      : 'Không xác nhận được lần nộp bài. Hãy thử nộp lại; hệ thống không tạo bản ghi trùng.'}
                </p>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-slate-500">
                  Kết quả sẽ được lưu vào tài khoản của bạn khi bấm nộp bài.
                </p>
                <button
                  type="submit"
                  disabled={!ready || !exercise.grading_available || submit.isPending}
                  className="btn-primary w-full sm:w-auto"
                >
                  {submit.isPending ? 'Đang lưu bài...' : 'Nộp bài'}
                  <ArrowRight size={17} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Attempt History Sidebar */}
        <aside className="surface-card space-y-3 p-4 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900">Lịch sử làm bài</h2>
            <Clock3 size={17} className="text-slate-400" />
          </div>
          <p className="text-xs text-slate-500">Tối đa 30 lần nộp gần nhất.</p>

          {exercise.attempts.length ? (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-0.5 xl:max-h-[420px]">
              {exercise.attempts.map((a, i) => {
                const activeAttempt = (shown?.id ?? current) === a.id;
                return (
                  <button
                    type="button"
                    key={a.id}
                    onClick={() => {
                      setCurrent(a.id);
                      setSubmitted(null);
                    }}
                    disabled={submit.isPending}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      activeAttempt
                        ? 'border-teal-600 bg-[#e8f4ed]'
                        : 'border-slate-200/90 bg-[#fafcfb] hover:border-teal-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                        {i === 0 ? 'Lần gần nhất' : `Lần nộp #${exercise.attempts.length - i}`}
                      </p>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                        {scoreLabel(a, exercise.rubric)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{dateLabel(a.created_at)}</p>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-500 sm:text-sm">
              Chưa có lần nộp bài nào.
            </p>
          )}

          {(current || submitted) && (
            <button type="button" className="btn-secondary w-full" onClick={reset}>
              <RotateCcw size={15} /> Mở bài làm mới
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

export function ExercisePage() {
  const { exerciseId = '' } = useParams();
  const query = useExercise(exerciseId);
  if (query.isPending) return <LoadingState />;
  if (query.isError) {
    return <ErrorState title="Không tải được bài tập" retry={() => void query.refetch()} />;
  }
  return <ExerciseWorkspace key={exerciseId} exercise={query.data} />;
}
