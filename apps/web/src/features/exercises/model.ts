import { BookOpen, Headphones, MessageCircle, PencilLine, ListChecks } from 'lucide-react';
import type { AttemptSummary, ExerciseKind, ExerciseRubric } from '@english-checkpoint/shared';

export const skills = {
  quiz: { label: 'Trắc nghiệm', icon: ListChecks, color: 'bg-[#e7effc] text-[#4266a0]' },
  listening: { label: 'Nghe', icon: Headphones, color: 'bg-[#e8e6f8] text-[#6656a0]' },
  speaking: { label: 'Nói', icon: MessageCircle, color: 'bg-[#dff3e8] text-[#297653]' },
  writing: { label: 'Viết', icon: PencilLine, color: 'bg-[#fff0dc] text-[#935e27]' },
  reading: { label: 'Đọc', icon: BookOpen, color: 'bg-[#eff3e1] text-[#62772c]' },
} satisfies Record<ExerciseKind, { label: string; icon: typeof BookOpen; color: string }>;

export function hasRubric(rubric: ExerciseRubric | Record<string, never>): rubric is ExerciseRubric {
  return Array.isArray(rubric.criteria) && rubric.criteria.length > 0;
}
export function scoreLabel(attempt: AttemptSummary, rubric: ExerciseRubric | Record<string, never>) {
  if (attempt.correct_count !== null && attempt.question_count !== null) return `${attempt.correct_count}/${attempt.question_count} đúng`;
  if (attempt.rubric_scores && hasRubric(rubric)) return `${rubric.criteria.reduce((total, item) => total + (attempt.rubric_scores?.[item.id] ?? 0), 0)}/${rubric.maxScore} tự chấm`;
  return 'Đã thực hành';
}
export const dateLabel = (value: string) => new Date(value).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });

export function checkpointStatusLabel(status: import('@english-checkpoint/shared').CheckpointStatus){return {pending:'Chờ đủ bài',passed:'Đạt',needs_review:'Cần ôn lại',assessed:'Đã đánh giá'}[status];}
