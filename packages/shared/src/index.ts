export interface HealthResponse {
  status: 'ok';
  service: string;
}

export interface SupabaseHealthResponse {
  status: 'ok';
  service: 'auth';
}

export interface AuthUser {
  id: string;
  email: string | null;
}

export interface ApiErrorResponse {
  message: string;
}

export type StudyStatus = 'not_started' | 'in_progress' | 'completed';

export interface StudyProgress {
  session_code: string;
  status: StudyStatus;
  minutes_spent: number;
  note: string;
  completed_at: string | null;
  updated_at: string;
}

export interface StudySession {
  code: string;
  lesson_code: string;
  session_number: number;
  title: string;
  task: string;
  progress: StudyProgress | null;
}

export interface LessonOverview {
  code: string;
  week_number: number;
  title: string;
  objective: string;
  vocabulary_count: number;
  sessions: StudySession[];
}

export interface LearningRoadmap {
  lessons: LessonOverview[];
  total_sessions: number;
  completed_sessions: number;
  minutes_spent: number;
  total_vocabulary: number;
}

export interface VocabularyCard {
  id: string;
  lesson_code: string;
  english: string;
  vietnamese: string;
}

export interface LessonDetail extends LessonOverview {
  content_markdown: string;
  vocabulary: VocabularyCard[];
}

export type ProgressAction = { status: 'in_progress' } | { status: 'completed'; note: string; minutes_spent: number };
export type ExerciseKind = 'quiz' | 'listening' | 'speaking' | 'writing' | 'reading';
export type CheckpointCode = 'placement' | 'week4' | 'week8' | 'week12';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
}

export interface ExerciseRubric {
  maxScore: number;
  criteria: { id: string; label: string; max: number }[];
}

export interface AttemptSummary {
  id: string;
  exercise_id: string;
  correct_count: number | null;
  question_count: number | null;
  rubric_scores: Record<string, number> | null;
  created_at: string;
  duration_seconds: number | null;
}

export interface ExerciseSummary {
  id: string;
  session_code: string | null;
  kind: ExerciseKind;
  checkpoint_code: CheckpointCode | null;
  title: string;
  rubric: ExerciseRubric | Record<string, never>;
  latest_attempt: AttemptSummary | null;
}

export interface ExerciseCatalog {
  exercises: ExerciseSummary[];
  grading_available: boolean;
}

export interface ExerciseDetail extends Omit<ExerciseSummary, 'latest_attempt'> {
  prompt_markdown: string;
  questions: QuizQuestion[];
  attempts: AttemptSummary[];
  grading_available: boolean;
}

export interface QuizReview {
  questionId: string;
  selected: string;
  answer: string;
  correct: boolean;
  explanation: string;
}

export interface ExerciseReference {
  kind: 'reference' | 'script' | 'model';
  markdown: string;
}

export type AttemptResponse = 
  | { mode: 'quiz'; answers: Record<string, string>; review: QuizReview[] }
  | { mode: 'practice'; text: string; references: ExerciseReference[]; assessment?: PracticeAssessment };

export interface ExerciseAttempt extends AttemptSummary {
  response: AttemptResponse;
  feedback: string | null;
}

export type ExerciseSubmission = { request_id: string; duration_seconds: number } & (
  { mode: 'quiz'; answers: Record<string, string> } |
  { mode: 'practice'; text: string; rubric_scores: Record<string, number>; assessment?: PracticeAssessmentInput }
);

export type ReviewStage = 0 | 1 | 2 | 3 | 4;
export type ReviewOutcome = 'again' | 'remembered';
export interface ReviewState {
  card_id: string;
  stage: ReviewStage;
  started_on: string;
  due_at: string | null;
  updated_at: string;
}
export interface ReviewCard extends VocabularyCard {
  state: ReviewState | null;
  status: 'new' | 'due' | 'scheduled' | 'mastered';
}
export interface DailyReviews {
  date: string;
  remembered: number;
  again: number;
}
export interface ReviewCatalog {
  cards: ReviewCard[];
  today: string;
  counts: { new: number; due: number; scheduled: number; mastered: number };
  activity: DailyReviews[];
  write_available: boolean;
  setup_required: boolean;
}
export interface ReviewSubmission {
  request_id: string;
  outcome: ReviewOutcome;
  expected_updated_at: string;
}
export interface ReviewResult { state: ReviewState; duplicate: boolean; }

export interface ExerciseDraft {
  exercise_id: string;
  content: string;
  updated_at: string;
}
export interface JournalDraft extends ExerciseDraft {
  title: string;
  kind: ExerciseKind;
}
export type ErrorCategory = 'grammar' | 'vocabulary' | 'pronunciation' | 'listening' | 'writing' | 'data' | 'other';
export interface ErrorEntry {
  id: string;
  original_text: string;
  correction: string;
  category: ErrorCategory;
  note: string;
  resolved: boolean;
  review_on: string | null;
  created_at: string;
}
export interface ErrorInput {
  original_text: string;
  correction: string;
  category: ErrorCategory;
  note: string;
  resolved: boolean;
  review_on: string | null;
}
export interface JournalOverview {
  entries: ErrorEntry[];
  drafts: JournalDraft[];
  unresolved_count: number;
  total_errors: number;
  today: string;
  setup_required: boolean;
}

/** Measurements reported by the learner, not claims of automatic speech or text grading. */
export interface PracticeAssessmentInput {
  speaking_seconds?: number;
  listening_correct?: number;
  listening_total?: number;
  schedule_day?: boolean;
  schedule_time?: boolean;
  schedule_timezone?: boolean;
  measurement_correct?: number;
  pending_status_confirmed?: boolean;
}
export interface PracticeAssessment extends PracticeAssessmentInput {
  email_word_count?: number;
}
export type AssessmentField = keyof PracticeAssessmentInput;
export function assessmentFields(id: string, kind: ExerciseKind): AssessmentField[] {
  if (id === 'T04-checkpoint') return ['speaking_seconds','listening_correct','listening_total','schedule_day','schedule_time','schedule_timezone'];
  if (id === 'T08-checkpoint') return ['speaking_seconds','measurement_correct'];
  if (id === 'T12-final-speaking') return ['speaking_seconds','pending_status_confirmed'];
  if (id === 'T12-final-writing') return ['pending_status_confirmed'];
  if (kind === 'listening') return ['listening_correct','listening_total'];
  if (kind === 'speaking') return ['speaking_seconds'];
  return [];
}
export function fixedListeningTotal(id: string) {
  return ['placement-listening','T02-checkpoint','T04-checkpoint'].includes(id) ? 10 : undefined;
}
/** Count English email body words, excluding a standalone Subject, salutation and sign-off. */
export function countEmailWords(text: string): number {
  const lines = text.replace(/\r\n/g,'\n').split('\n').map(line=>line.trim());
  while (lines.length && (!lines[0] || /^subject\s*:/i.test(lines[0]))) lines.shift();
  if (lines[0] && /^(?:dear|hi|hello|greetings)\b[^.!?]{0,80},?$/i.test(lines[0])) lines.shift();
  const closing=lines.findIndex(line=>/^(?:best regards|kind regards|regards|sincerely|yours sincerely|yours faithfully|best wishes|thanks and regards|thank you|thanks|best),?$/i.test(line));
  const body=(closing>=0?lines.slice(0,closing):lines).join(' ');
  return body.match(/[\p{L}\p{N}]+(?:[.'’:-][\p{L}\p{N}]+)*/gu)?.length??0;
}

export type CriterionState = 'met' | 'not_met' | 'missing';
export interface CheckpointCriterion {
  id: string;
  label: string;
  target: string;
  value: string | null;
  state: CriterionState;
  exercise_id: string;
}
export type CheckpointStatus = 'pending' | 'passed' | 'needs_review' | 'assessed';
export interface CheckpointEvaluation {
  code: CheckpointCode;
  status: CheckpointStatus;
  criteria: CheckpointCriterion[];
  recommendation?: 'week1' | 'review_weeks1_4' | 'week5' | null;
  explanation?: string;
}
export interface CheckpointReport {
  checkpoints: CheckpointEvaluation[];
}
