import { useState } from 'react';
import { BookOpen, Search, Target, X } from 'lucide-react';
import type { StudyStatus } from '@english-checkpoint/shared';
import { useRoadmap } from '../features/learning/hooks';
import { ErrorState, LessonCard, LoadingState, ProgressBar } from '../features/learning/components';
import {
  completedCount,
  lessonStage,
  lessonStatus,
  percent,
  stages,
  statusLabel,
} from '../features/learning/model';

export function RoadmapPage() {
  const data = useRoadmap();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StudyStatus | 'all'>('all');

  if (data.isPending) return <LoadingState />;
  if (data.isError) return <ErrorState retry={() => void data.refetch()} />;

  const { lessons, completed_sessions, total_sessions } = data.data;
  const totalPct = percent(completed_sessions, total_sessions);
  const completedWeeks = lessons.filter(
    (lesson) => lesson.sessions.length > 0 && completedCount(lesson) === lesson.sessions.length,
  ).length;

  const normalize = (value: string) =>
    value
      .toLocaleLowerCase('vi')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');

  const filtered = lessons.filter(
    (lesson) =>
      (status === 'all' || status === lessonStatus(lesson)) &&
      normalize(`${lesson.title} ${lesson.objective} ${lesson.code} ${lesson.week_number}`).includes(
        normalize(search.trim()),
      ),
  );

  const statusFilters: { value: StudyStatus | 'all'; label: string; count: number }[] = [
    { value: 'all', label: 'Tất cả', count: lessons.length },
    {
      value: 'in_progress',
      label: statusLabel.in_progress,
      count: lessons.filter((l) => lessonStatus(l) === 'in_progress').length,
    },
    {
      value: 'not_started',
      label: statusLabel.not_started,
      count: lessons.filter((l) => lessonStatus(l) === 'not_started').length,
    },
    {
      value: 'completed',
      label: statusLabel.completed,
      count: lessons.filter((l) => lessonStatus(l) === 'completed').length,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Lộ trình học tiếng Anh
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          {lessons.length} tuần · {total_sessions} buổi học · Từ giao tiếp nền tảng đến tiếng Anh QA/QC thực chiến.
        </p>
      </div>

      {/* Overall Progress Banner */}
      <section className="surface-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e4f3eb] text-teal-800 sm:size-12">
            <Target size={22} />
          </span>
          <div>
            <p className="text-base font-semibold text-slate-900">Tiến độ toàn lộ trình</p>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {completed_sessions}/{total_sessions} buổi · {completedWeeks}/{lessons.length} tuần hoàn thành
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:w-72 lg:w-80">
          <div className="flex-1">
            <ProgressBar value={totalPct} />
          </div>
          <span className="text-sm font-bold tabular-nums text-teal-800">{totalPct}%</span>
        </div>
      </section>

      {/* Mobile-friendly Search & Filter Strip */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="surface-card flex items-center gap-2.5 px-3.5 py-2.5 focus-within:border-teal-700 focus-within:ring-3 focus-within:ring-teal-700/12 lg:max-w-md lg:flex-1">
          <Search size={18} className="shrink-0 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tuần, chủ đề hoặc mục tiêu..."
            aria-label="Tìm kiếm bài học"
            className="w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Xóa từ khóa"
              className="grid size-6 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X size={13} />
            </button>
          )}
        </label>

        <div
          role="group"
          aria-label="Lọc theo trạng thái học"
          className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {statusFilters.map((item) => {
            const active = status === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setStatus(item.value)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#14393d] bg-[#14393d] text-white shadow-2xs'
                    : 'border-[#d8e3dd] bg-white text-slate-600 hover:border-teal-400 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                    active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Filter Result */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center sm:p-10">
          <BookOpen size={28} className="mx-auto text-slate-400" />
          <p className="mt-3 text-base font-semibold text-slate-900">Không tìm thấy tuần học phù hợp</p>
          <p className="mt-1 text-sm text-slate-500">Hãy thử từ khóa khác hoặc đặt lại bộ lọc trạng thái.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatus('all');
            }}
            className="btn-secondary mt-4"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}

      {/* 3 Curriculum Stages */}
      {stages.map((stage) => {
        const group = filtered.filter((lesson) => lessonStage(lesson.week_number).id === stage.id);
        if (!group.length) return null;
        const stageLessonsAll = lessons.filter((l) => lessonStage(l.week_number).id === stage.id);
        const stageDoneWeeks = stageLessonsAll.filter(
          (l) => l.sessions.length > 0 && completedCount(l) === l.sessions.length,
        ).length;

        return (
          <section key={stage.id} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3 sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#14393d] text-sm font-bold text-[#d6f5e3]">
                  0{stage.id}
                </span>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    Chặng {stage.id}: {stage.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{stage.description}</p>
                </div>
              </div>
              <span className="rounded-full border border-[#d6e4dc] bg-white px-3 py-1 text-xs font-semibold tabular-nums text-teal-800">
                {stageDoneWeeks}/{stageLessonsAll.length} tuần hoàn thành
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
              {group.map((lesson) => (
                <LessonCard key={lesson.code} lesson={lesson} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
