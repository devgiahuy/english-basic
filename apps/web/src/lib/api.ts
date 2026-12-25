import axios from 'axios';
import type { AuthUser, HealthResponse, LearningRoadmap, LessonDetail, ProgressAction, StudyProgress, SupabaseHealthResponse } from '@english-checkpoint/shared';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api/v1' : 'http://localhost:4000/api/v1'),
  timeout: 10000,
});

export const getHealth = async () => (await api.get<HealthResponse>('/health')).data;
export const getSupabaseHealth = async () => (await api.get<SupabaseHealthResponse>('/health/supabase')).data;
export const getMe = async (token: string) => (await api.get<AuthUser>('/me', { headers: { Authorization: `Bearer ${token}` } })).data;

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });
export const getRoadmap = async (token: string, signal?: AbortSignal) => (await api.get<LearningRoadmap>('/learning/roadmap', { headers: authHeaders(token), signal })).data;
export const getLesson = async (token: string, code: string, signal?: AbortSignal) => (await api.get<LessonDetail>(`/learning/lessons/${encodeURIComponent(code)}`, { headers: authHeaders(token), signal })).data;
export const updateProgress = async (token: string, code: string, action: ProgressAction) => (await api.patch<StudyProgress>(`/learning/sessions/${encodeURIComponent(code)}/progress`, action, { headers: authHeaders(token) })).data;
