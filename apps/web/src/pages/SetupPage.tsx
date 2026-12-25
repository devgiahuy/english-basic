import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, BookOpen, CheckCircle2, Cloud, RefreshCw, Server, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHealth, getSupabaseHealth } from '../lib/api';

export function SetupPage() {
  const api = useQuery({ queryKey: ['health', 'api'], queryFn: getHealth, retry: false });
  const auth = useQuery({
    queryKey: ['health', 'supabase'],
    queryFn: getSupabaseHealth,
    enabled: api.isSuccess,
    retry: false,
  });

  async function refresh() {
    const result = await api.refetch();
    if (result.isSuccess) await auth.refetch();
  }

  return (
    <main className="min-h-dvh bg-[#f3f6f4] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-[#14393d] text-[#d6f5e3]">
            <BookOpen size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              English Checkpoint
            </h1>
            <p className="text-sm text-slate-500">Kiểm tra kết nối môi trường phát triển</p>
          </div>
        </div>

        <section className="surface-card mt-6 p-5 sm:mt-8 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900">Kết nối hệ thống</h2>
            <button
              type="button"
              onClick={() => void refresh()}
              className="btn-secondary px-3.5 py-2 text-xs sm:text-sm"
              disabled={api.isFetching || auth.isFetching}
            >
              <RefreshCw size={15} className={api.isFetching || auth.isFetching ? 'animate-spin' : ''} />
              Kiểm tra lại
            </button>
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {[
              { icon: Server, name: 'Node.js API', result: api },
              { icon: Cloud, name: 'Supabase Auth', result: auth },
            ].map(({ icon: Icon, name, result }) => {
              const connected = result.isSuccess && api.isSuccess;
              const label = result.isFetching
                ? 'Đang kiểm tra'
                : connected
                  ? 'Đã kết nối'
                  : result.isError
                    ? 'Chưa kết nối'
                    : 'Chờ API';
              const badgeTone = result.isFetching
                ? 'bg-slate-100 text-slate-600'
                : connected
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                  : result.isError
                    ? 'bg-red-50 text-red-700 border border-red-200/80'
                    : 'bg-amber-50 text-amber-800 border border-amber-200/80';

              return (
                <div key={name} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <span className="grid size-9 place-items-center rounded-xl bg-[#e7f3ec] text-teal-800">
                      <Icon size={18} />
                    </span>
                    {name}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeTone}`}>
                    {connected ? <CheckCircle2 size={13} /> : result.isError ? <XCircle size={13} /> : null}
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
            Bảng <code className="rounded bg-white px-1 py-0.5">todos</code> đã hoàn thành phép thử và được xóa khỏi hosted. Trang này không còn đọc bảng thử nghiệm.
          </p>
        </section>

        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline"
        >
          <ArrowLeft size={15} /> Đến trang đăng nhập
        </Link>
      </div>
    </main>
  );
}
