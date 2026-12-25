import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CheckpointReport, ExerciseAttempt, ExerciseCatalog, ExerciseDetail, ExerciseSubmission } from '@english-checkpoint/shared';
import { useAuth } from '../../app/AuthProvider';
import { api } from '../../lib/api';

const headers = (token: string) => ({ Authorization: `Bearer ${token}` });
const url = (id: string) => '/exercises/' + encodeURIComponent(id);

export function useExercises() {
  const { session } = useAuth();
  return useQuery({ queryKey: ['exercises', session?.user.id, 'catalog'], enabled: Boolean(session),
    queryFn: async ({ signal }) => (await api.get<ExerciseCatalog>('/exercises', { headers: headers(session!.access_token), signal })).data,
    staleTime: 30_000 });
}
export function useCheckpoints(){
  const {session}=useAuth();
  return useQuery({queryKey:['exercises',session?.user.id,'checkpoints'],enabled:Boolean(session),queryFn:async({signal})=>(await api.get<CheckpointReport>('/checkpoints',{headers:headers(session!.access_token),signal})).data,staleTime:30_000});
}
export function useExercise(id: string) {
  const { session } = useAuth();
  return useQuery({ queryKey: ['exercises', session?.user.id, 'detail', id], enabled: Boolean(session && id),
    queryFn: async ({ signal }) => (await api.get<ExerciseDetail>(url(id), { headers: headers(session!.access_token), signal })).data });
}
export function useAttempt(exerciseId: string, attemptId: string | null) {
  const { session } = useAuth();
  return useQuery({ queryKey: ['exercises', session?.user.id, 'attempt', exerciseId, attemptId], enabled: Boolean(session && attemptId),
    queryFn: async ({ signal }) => (await api.get<ExerciseAttempt>(url(exerciseId) + '/attempts/' + encodeURIComponent(attemptId!), { headers: headers(session!.access_token), signal })).data });
}
export function useSubmitAttempt(id: string) {
  const { session } = useAuth();
  const cache = useQueryClient();
  return useMutation({
    mutationFn: async (submission: ExerciseSubmission) => (await api.post<ExerciseAttempt>(url(id) + '/attempts', submission, { headers: headers(session!.access_token) })).data,
    onSuccess: attempt => {
      cache.setQueryData(['exercises', session?.user.id, 'attempt', id, attempt.id], attempt);
      void cache.invalidateQueries({ queryKey: ['exercises', session?.user.id] });
    },
  });
}
export function useListeningScript(id: string) {
  const { session } = useAuth();
  return useMutation({ mutationFn: async () => (await api.get<{script: string | null}>(url(id) + '/listening-script', { headers: headers(session!.access_token) })).data });
}
