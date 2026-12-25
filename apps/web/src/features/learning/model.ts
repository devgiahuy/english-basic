import type { LessonOverview, StudySession, StudyStatus } from '@english-checkpoint/shared';

export const stages = [
  { id: 1, title: 'Giao tiếp nền tảng', description: 'Giới thiệu, hỏi đáp, số liệu và lịch hẹn', color: 'mint' },
  { id: 2, title: 'Tiếng Anh kiểm hàng', description: 'Yêu cầu kiểm, lỗi, đo lường và báo cáo', color: 'blue' },
  { id: 3, title: 'Trao đổi với khách hàng', description: 'Email, khiếu nại, bàn giao và tình huống tổng hợp', color: 'amber' },
] as const;

export const lessonStage = (week: number) => stages[Math.min(stages.length - 1, Math.max(0, Math.floor((week - 1) / 4)))]!;
export const completedCount = (lesson: LessonOverview) => lesson.sessions.filter(session => session.progress?.status === 'completed').length;
export const percent = (done: number, total: number) => total ? Math.round(done / total * 100) : 0;
export const sessionStatus = (session: StudySession): StudyStatus => session.progress?.status ?? 'not_started';
export const lessonStatus = (lesson: LessonOverview): StudyStatus => lesson.sessions.length && completedCount(lesson) === lesson.sessions.length ? 'completed' : lesson.sessions.some(session => sessionStatus(session) !== 'not_started') ? 'in_progress' : 'not_started';
export const statusLabel: Record<StudyStatus, string> = { not_started: 'Chưa học', in_progress: 'Đang học', completed: 'Hoàn thành' };
export const sessionUrl = (session: StudySession) => `/roadmap/${session.lesson_code}/${session.code}`;
export function nextSession(lessons: LessonOverview[]) {
  const sessions = lessons.flatMap(lesson => lesson.sessions);
  const inProgress = sessions.filter(session => sessionStatus(session) === 'in_progress').sort((a,b)=>(b.progress?.updated_at??'').localeCompare(a.progress?.updated_at??''));
  return inProgress[0] ?? sessions.find(session => sessionStatus(session) === 'not_started') ?? null;
}
