import { assessmentFields, countEmailWords, fixedListeningTotal, type AttemptResponse, type ExerciseDetail, type ExerciseSubmission, type PracticeAssessment } from '@english-checkpoint/shared';
import { z } from 'zod';

const fields = { request_id: z.uuid(), duration_seconds: z.number().int().min(0).max(86400) };
export const assessmentSchema = z.strictObject({
  speaking_seconds: z.number().int().min(0).max(3600).optional(),
  listening_correct: z.number().int().min(0).max(100).optional(),
  listening_total: z.number().int().min(1).max(100).optional(),
  schedule_day: z.boolean().optional(), schedule_time: z.boolean().optional(), schedule_timezone: z.boolean().optional(),
  measurement_correct: z.number().int().min(0).max(5).optional(), pending_status_confirmed: z.boolean().optional(),
}).refine(value => (value.listening_correct === undefined) === (value.listening_total === undefined) && (value.listening_correct ?? 0) <= (value.listening_total ?? 0));
export const submissionSchema = z.discriminatedUnion('mode', [
  z.strictObject({ ...fields, mode: z.literal('quiz'), answers: z.record(z.string().max(80), z.string().max(80)) }),
  z.strictObject({ ...fields, mode: z.literal('practice'), text: z.string().trim().min(1).max(8000), rubric_scores: z.record(z.string().max(80), z.number().int().min(0).max(100)), assessment: assessmentSchema.optional() }),
]);
const questionSchema = z.array(z.object({ id: z.string(), prompt: z.string(), options: z.array(z.object({ id: z.string(), text: z.string() })).min(2) })).min(1);
const quizKeySchema = z.array(z.object({ questionId: z.string(), answer: z.string(), explanation: z.string() }));
const rubricSchema = z.object({ maxScore: z.number().int().positive(), criteria: z.array(z.object({ id: z.string(), label: z.string(), max: z.number().int().positive() })).min(1) });
const referenceSchema = z.array(z.object({ kind: z.enum(['reference', 'script', 'model']), markdown: z.string() }));

export class GradingError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

interface Grade {
  response: AttemptResponse;
  correct_count: number | null;
  question_count: number | null;
  rubric_scores: Record<string, number> | null;
  feedback: string;
}

const unique = (ids: string[]) => new Set(ids).size === ids.length;

// The caller loads the exercise and key from Supabase, not from the submitted body.
export function gradeExercise(exercise: Pick<ExerciseDetail, 'id' | 'kind' | 'questions' | 'rubric'>, submission: ExerciseSubmission, key: unknown): Grade {
  if (exercise.kind === 'quiz') {
    if (submission.mode !== 'quiz') throw new GradingError(400, 'Invalid submission mode.');
    const questions = questionSchema.safeParse(exercise.questions);
    const keys = quizKeySchema.safeParse(key);
    if (!questions.success || !keys.success || !unique(questions.data.map(q => q.id)) ||
      !unique(keys.data.map(k => k.questionId)) || keys.data.length !== questions.data.length) {
      throw new GradingError(502, 'The quiz answer key is unavailable or invalid.');
    }
    const answerMap = new Map(keys.data.map(k => [k.questionId, k]));
    if (Object.keys(submission.answers).length !== questions.data.length) throw new GradingError(400, 'Answer every question exactly once.');
    const review = questions.data.map(q => {
      const correct = answerMap.get(q.id);
      if (!correct || !q.options.some(option => option.id === correct.answer)) throw new GradingError(502, 'Invalid quiz answer key.');
      const selected = submission.answers[q.id];
      if (!Object.hasOwn(submission.answers, q.id) || !q.options.some(option => option.id === selected)) throw new GradingError(400, 'Invalid answer selection.');
      return { questionId: q.id, selected: selected!, answer: correct.answer, correct: selected === correct.answer, explanation: correct.explanation };
    });
    const score = review.filter(q => q.correct).length;
    return { response: { mode: 'quiz', answers: submission.answers, review }, correct_count: score, question_count: review.length, rubric_scores: null, feedback: 'Chấm tự động theo đáp án trắc nghiệm.' };
  }
  if (submission.mode !== 'practice') throw new GradingError(400, 'Invalid submission mode.');
  const assessment = assessmentSchema.safeParse(submission.assessment ?? {});
  if (!assessment.success || Object.keys(assessment.data).some(field => !new Set<string>(assessmentFields(exercise.id, exercise.kind)).has(field))) {
    throw new GradingError(400, 'Invalid practice measurements.');
  }
  const fixedTotal = fixedListeningTotal(exercise.id);
  if (fixedTotal !== undefined && assessment.data.listening_total !== undefined && assessment.data.listening_total !== fixedTotal) {
    throw new GradingError(400, 'Invalid listening total for this exercise.');
  }
  const measurements: PracticeAssessment = { ...assessment.data };
  if (exercise.id === 'T12-final-writing') measurements.email_word_count = countEmailWords(submission.text);
  const rubric = rubricSchema.safeParse(exercise.rubric);
  const scores = submission.rubric_scores;
  if (rubric.success) {
    const { criteria, maxScore } = rubric.data;
    if (!unique(criteria.map(c => c.id)) || criteria.reduce((sum, c) => sum + c.max, 0) !== maxScore) throw new GradingError(502, 'Invalid exercise rubric.');
    if (Object.keys(scores).length !== criteria.length || criteria.some(c => !Object.hasOwn(scores, c.id) || scores[c.id]! > c.max)) {
      throw new GradingError(400, 'Complete all self-assessment criteria with valid scores.');
    }
  } else if (Object.keys(exercise.rubric).length > 0) {
    throw new GradingError(502, 'Invalid exercise rubric.');
  } else if (Object.keys(scores).length > 0) throw new GradingError(400, 'This exercise has no scoring rubric.');
  // Some seeded practice exercises intentionally have no reference key.
  const references = referenceSchema.safeParse(key ?? []);
  if (!references.success) throw new GradingError(502, 'Invalid practice reference.');
  return { response: { mode: 'practice', text: submission.text, references: references.data, ...(Object.keys(measurements).length ? { assessment: measurements } : {}) }, correct_count: null, question_count: null,
    rubric_scores: rubric.success ? scores : null,
    feedback: rubric.success ? 'Điểm tự đánh giá theo rubric, không phải điểm do AI hoặc hệ thống chấm.' : 'Bài thực hành đã lưu. Hãy đối chiếu với nội dung tham khảo nếu có.' };
}

export function extractListeningScript(key: unknown, allowLeadingReference = false) {
  const parsed = referenceSchema.safeParse(key ?? []);
  if (!parsed.success) throw new GradingError(502, 'Invalid listening reference.');
  const scripts = parsed.data.filter(entry => entry.kind === 'script');
  if (scripts.length) return scripts.map(entry => entry.markdown.replace(/^\s*>\s?/gm, '')).join('\n');
  if (!allowLeadingReference) return '';
  const leading = parsed.data.find(entry=>entry.kind==='reference')?.markdown.trim().match(/^(?:>[^\r\n]*(?:\r?\n|$))+/);
  return leading?.[0].replace(/^>\s?/gm, '').trim() ?? '';
}
