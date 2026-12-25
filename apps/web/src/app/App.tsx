import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
const SetupPage=import.meta.env.DEV?lazy(()=>import('../pages/SetupPage').then(m=>({default:m.SetupPage}))):null;
import { AuthPage } from '../pages/AuthPage';
const DashboardPage=lazy(()=>import('../pages/DashboardPage').then(m=>({default:m.DashboardPage})));
const RoadmapPage=lazy(()=>import('../pages/RoadmapPage').then(m=>({default:m.RoadmapPage})));
const LessonPage=lazy(()=>import('../pages/LessonPage').then(m=>({default:m.LessonPage})));
const CheckpointsPage=lazy(()=>import('../pages/ExercisesPage').then(m=>({default:m.CheckpointsPage})));
const ExercisesPage=lazy(()=>import('../pages/ExercisesPage').then(m=>({default:m.ExercisesPage})));
const ExercisePage=lazy(()=>import('../pages/ExercisePage').then(m=>({default:m.ExercisePage})));
const FlashcardsPage=lazy(()=>import('../pages/FlashcardsPage').then(m=>({default:m.FlashcardsPage})));
const JournalPage=lazy(()=>import('../pages/JournalPage').then(m=>({default:m.JournalPage})));
const StatisticsPage=lazy(()=>import('../pages/StatisticsPage').then(m=>({default:m.StatisticsPage})));
import { LearningLayout } from './LearningLayout';
import { AuthProvider, useAuth } from './AuthProvider';

function ProtectedLearning() {
  const { loading, session, recovery } = useAuth();
  if (loading) return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Đang kiểm tra phiên đăng nhập...</main>;
  if (!session) return <Navigate to="/login" replace/>;
  if (recovery) return <Navigate to="/reset-password" replace/>;
  return <LearningLayout/>;
}

export function App() {
  return (
    <AuthProvider><Suspense fallback={<main className="grid min-h-screen place-items-center text-sm text-slate-600">Đang tải trang...</main>}><Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace/>} />
      <Route path="/login" element={<AuthPage key="login" mode="login"/>}/>
      <Route path="/forgot-password" element={<AuthPage key="forgot" mode="forgot"/>}/>
      <Route path="/reset-password" element={<AuthPage key="reset" mode="reset"/>}/>
      <Route element={<ProtectedLearning/>}>
        <Route path="/dashboard" element={<DashboardPage/>}/>
        <Route path="/roadmap" element={<RoadmapPage/>}/>
        <Route path="/roadmap/:lessonCode" element={<LessonPage/>}/>
        <Route path="/roadmap/:lessonCode/:sessionCode" element={<LessonPage/>}/>
        <Route path="/exercises" element={<ExercisesPage/>}/>
        <Route path="/exercises/:exerciseId" element={<ExercisePage/>}/>
        <Route path="/checkpoints" element={<CheckpointsPage/>}/>
        <Route path="/flashcards" element={<FlashcardsPage/>}/>
        <Route path="/journal" element={<JournalPage/>}/>
        <Route path="/statistics" element={<StatisticsPage/>}/>
      </Route>
      {SetupPage && <Route path="/setup" element={<SetupPage/>}/>}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes></Suspense></AuthProvider>
  );
}
