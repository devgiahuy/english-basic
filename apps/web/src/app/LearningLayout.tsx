import { useState } from 'react';
import { BookOpen, LayoutDashboard, Map, LogOut, PanelLeftClose, Menu, ChevronDown, ListChecks, Target, Layers3, NotebookPen, ChartNoAxesColumn } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { supabase } from '../lib/supabase';

const links = [{ to: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard }, { to: '/roadmap', label: 'Lộ trình học', icon: Map }, { to: "/exercises", label: "Bài tập", icon: ListChecks }, { to: "/checkpoints", label: "Checkpoint", icon: Target }, { to: "/flashcards", label: "Ôn từ vựng", icon: Layers3 }, { to: "/journal", label: "Nhật ký", icon: NotebookPen }, { to: "/statistics", label: "Thống kê", icon: ChartNoAxesColumn }];

export function LearningLayout() {
  const { session } = useAuth();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const email = session?.user.email ?? 'Người học';
  const initial = email.charAt(0).toUpperCase();
  async function signOut() {
    setSigningOut(true); setError('');
    try { const result = await supabase?.auth.signOut({ scope: 'local' }); if (result?.error) setError('Không thể đăng xuất. Vui lòng thử lại.'); }
    catch { setError('Không thể đăng xuất. Vui lòng thử lại.'); }
    finally { setSigningOut(false); }
  }
  return <div className="min-h-screen bg-[#f5f7f4] text-slate-900">
    {open && <button aria-label="Đóng menu" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r border-[#e0e7e3] bg-white p-5 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between"><Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2.5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#173e43] text-[#d9f4e5]"><BookOpen size={21}/></span><span className="text-sm font-bold leading-tight tracking-tight">English<br/>Checkpoint</span></Link><button onClick={() => setOpen(false)} aria-label="Đóng menu" className="text-slate-500 lg:hidden"><PanelLeftClose size={19}/></button></div>
      <nav aria-label="Điều hướng học tập" className="mt-8 flex-1 overflow-y-auto space-y-1.5">{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${isActive ? 'bg-[#e4f1e9] text-[#20594d]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}><Icon size={20}/>{label}</NavLink>)}</nav>
      <div className="mt-auto shrink-0 border-t border-slate-100 pt-4"><div className="flex items-center gap-3 rounded-xl px-2 py-2"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#deede5] text-sm font-bold text-[#245a4f]">{initial}</span><div className="min-w-0"><p className="text-sm font-medium">Tài khoản của tôi</p><p className="truncate text-xs text-slate-500" title={email}>{email}</p></div></div><button onClick={() => void signOut()} disabled={signingOut} className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"><LogOut size={17}/> {signingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}</button>{error && <p role="alert" className="px-2 text-xs text-red-700">{error}</p>}</div>
    </aside>
    <div className="lg:ml-[240px]">
      <header className="sticky top-0 z-20 border-b border-[#e0e7e3] bg-white/95 backdrop-blur"><div className="mx-auto flex h-[68px] max-w-[1370px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9"><div className="flex items-center gap-2"><button type="button" aria-label="Mở menu" onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"><Menu size={22}/></button><span className="hidden text-sm font-medium text-slate-500 sm:block">Không gian học tập</span><span className="font-semibold sm:hidden">English Checkpoint</span></div><div className="relative"><button type="button" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100"><span className="grid size-8 place-items-center rounded-full bg-[#dcebe2] text-sm font-semibold text-[#195c4e]">{initial}</span><span className="hidden max-w-44 truncate text-sm text-slate-700 sm:block">{email}</span><ChevronDown size={16} className="text-slate-400"/></button>{accountOpen && <div className="absolute right-0 top-12 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"><p className="truncate px-3 py-2 text-xs text-slate-500">{email}</p><button type="button" onClick={() => void signOut()} disabled={signingOut} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-50"><LogOut size={16}/> Đăng xuất</button></div>}</div></div></header>
      <main className="mx-auto max-w-[1370px] px-4 py-7 sm:px-7 md:py-9 lg:px-9"><Outlet/></main>
    </div>
  </div>;
}
