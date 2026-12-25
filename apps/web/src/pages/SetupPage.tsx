import { useQuery } from '@tanstack/react-query';
import { BookOpen, Server, Cloud, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHealth, getSupabaseHealth } from '../lib/api';

export function SetupPage() {
  const api = useQuery({ queryKey: ['health', 'api'], queryFn: getHealth, retry: false });
  const auth = useQuery({ queryKey: ['health', 'supabase'], queryFn: getSupabaseHealth, enabled: api.isSuccess, retry: false });
  async function refresh() { const result = await api.refetch(); if (result.isSuccess) await auth.refetch(); }
  return <main className="mx-auto max-w-3xl px-6 py-16">
    <BookOpen className="mb-5 size-10 text-teal-800"/><h1 className="text-4xl font-semibold tracking-tight">English Checkpoint</h1><p className="mt-3 text-slate-600">Kiểm tra kết nối môi trường phát triển.</p>
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between gap-4"><h2 className="font-semibold">Kết nối hệ thống</h2><button onClick={() => void refresh()} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm" disabled={api.isFetching || auth.isFetching}><RefreshCw size={16}/> Kiểm tra lại</button></div>
      <div className="mt-5 divide-y divide-slate-100">{[{icon:Server,name:'Node.js API',result:api},{icon:Cloud,name:'Supabase Auth',result:auth}].map(({icon:Icon,name,result}) => <div key={name} className="flex items-center justify-between gap-3 py-4"><span className="flex items-center gap-3"><Icon size={19} className="text-teal-700"/>{name}</span><span className="text-sm font-medium">{result.isFetching ? 'Đang kiểm tra' : result.isSuccess && api.isSuccess ? 'Đã kết nối' : result.isError ? 'Chưa kết nối' : 'Chờ API'}</span></div>)}</div>
      <p className="mt-4 text-sm text-slate-500">Bảng todos đã hoàn thành phép thử và được xóa khỏi hosted. Trang này không còn đọc bảng thử nghiệm.</p></section>
    <Link to="/login" className="mt-6 inline-block text-sm font-medium text-teal-800 underline">Đến trang đăng nhập</Link>
  </main>;
}
