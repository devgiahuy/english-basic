import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { LearningRoadmap, LessonDetail, ProgressAction, StudyProgress } from '@english-checkpoint/shared';
import { useAuth } from '../../app/AuthProvider';
import { getLesson, getRoadmap, updateProgress } from '../../lib/api';

export function useRoadmap() {
  const { session } = useAuth();
  return useQuery({ queryKey: ['learning', session?.user.id, 'roadmap'], queryFn: ({ signal }) => getRoadmap(session!.access_token, signal), enabled: Boolean(session), staleTime: 30_000 });
}

export function useLesson(code: string) {
  const { session } = useAuth();
  return useQuery({ queryKey: ['learning', session?.user.id, 'lesson', code], queryFn: ({ signal }) => getLesson(session!.access_token, code, signal), enabled: Boolean(session && code), staleTime: 30_000 });
}

export function useProgress(lessonCode: string) {
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const userId = session?.user.id;
  const merge = (progress: StudyProgress) => {
    queryClient.setQueryData<LessonDetail>(['learning', userId, 'lesson', lessonCode], current => current && ({ ...current, sessions: current.sessions.map(item => item.code === progress.session_code ? { ...item, progress } : item) }));
    queryClient.setQueryData<LearningRoadmap>(['learning', userId, 'roadmap'], current => {
      if (!current) return current;
      const lessons = current.lessons.map(lesson => lesson.code === lessonCode ? { ...lesson, sessions: lesson.sessions.map(item => item.code === progress.session_code ? { ...item, progress } : item) } : lesson);
      const sessions = lessons.flatMap(lesson => lesson.sessions);
      return { ...current, lessons, completed_sessions: sessions.filter(item => item.progress?.status === 'completed').length, minutes_spent: sessions.reduce((total, item) => total + (item.progress?.minutes_spent ?? 0), 0) };
    });
  };
  return useMutation({
    mutationFn: ({ code, action }: { code: string; action: ProgressAction }) => updateProgress(session!.access_token, code, action),
    onSuccess: (progress) => { merge(progress); void queryClient.invalidateQueries({ queryKey: ['learning', userId] }); },
  });
}
