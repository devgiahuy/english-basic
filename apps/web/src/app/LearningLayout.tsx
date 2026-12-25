import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChartNoAxesColumn,
  ChevronDown,
  Layers3,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Map,
  Menu,
  MoreHorizontal,
  NotebookPen,
  Target,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { supabase } from '../lib/supabase';

interface NavItem {
  to: string;
  label: string;
  icon: typeof BookOpen;
}

const navGroups: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Học tập',
    items: [
      { to: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
      { to: '/roadmap', label: 'Lộ trình học', icon: Map },
      { to: '/exercises', label: 'Bài tập', icon: ListChecks },
      { to: '/checkpoints', label: 'Checkpoint', icon: Target },
    ],
  },
  {
    heading: 'Ôn luyện & Theo dõi',
    items: [
      { to: '/flashcards', label: 'Ôn từ vựng', icon: Layers3 },
      { to: '/journal', label: 'Nhật ký', icon: NotebookPen },
      { to: '/statistics', label: 'Thống kê', icon: ChartNoAxesColumn },
    ],
  },
];

const allLinks = navGroups.flatMap((group) => group.items);

const mobileTabs = [
  { to: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { to: '/roadmap', label: 'Lộ trình', icon: Map },
  { to: '/exercises', label: 'Bài tập', icon: ListChecks },
  { to: '/flashcards', label: 'Ôn từ', icon: Layers3 },
] as const;

export function LearningLayout() {
  const { session } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const accountRef = useRef<HTMLDivElement | null>(null);

  const email = session?.user.email ?? 'Người học';
  const initial = email.charAt(0).toUpperCase();

  const activeSection =
    allLinks.find((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`))?.label ??
    'Không gian học tập';

  const isSecondaryRouteActive = ['/checkpoints', '/journal', '/statistics'].some(
    (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`),
  );

  useEffect(() => {
    setOpen(false);
    setAccountOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        setAccountOpen(false);
      }
    }
    function handlePointerDown(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  async function signOut() {
    setSigningOut(true);
    setError('');
    try {
      const result = await supabase?.auth.signOut({ scope: 'local' });
      if (result?.error) setError('Không thể đăng xuất. Vui lòng thử lại.');
    } catch {
      setError('Không thể đăng xuất. Vui lòng thử lại.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[#f3f6f4] text-slate-900">
      {/* Mobile drawer backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Đóng menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] transition-opacity lg:hidden"
        />
      )}

      {/* Sidebar / Mobile Slide-over Drawer */}
      <aside
        aria-label="Menu điều hướng"
        className={`fixed inset-y-0 left-0 z-50 flex w-[272px] max-w-[84vw] flex-col border-r border-[#dce6e0] bg-white px-4 py-5 shadow-xl transition-transform duration-200 ease-out lg:z-30 lg:w-[260px] lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-1.5">
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#14393d] to-[#1e5c54] text-[#d6f5e3] shadow-xs">
              <BookOpen size={20} />
            </span>
            <div>
              <span className="block text-[15px] font-bold leading-tight tracking-tight text-slate-900">
                English Checkpoint
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-teal-700">
                Giao tiếp & QA/QC
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Đóng menu"
            className="grid size-9 place-items-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <nav aria-label="Điều hướng học tập" className="mt-6 flex-1 space-y-6 overflow-y-auto px-1">
          {navGroups.map((group) => (
            <div key={group.heading}>
              <p className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {group.heading}
              </p>
              <div className="space-y-1">
                {group.items.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#e5f3eb] font-semibold text-[#154c42] shadow-[inset_0_0_0_1px_rgba(22,128,108,0.18)]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={19}
                          className={
                            isActive
                              ? 'text-[#157462]'
                              : 'text-slate-400 transition-colors group-hover:text-slate-700'
                          }
                        />
                        <span className="truncate">{label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-4 shrink-0 border-t border-slate-100 pt-4 pb-safe">
          <div className="flex items-center gap-3 rounded-xl bg-[#f6f9f7] px-3 py-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#14393d] text-sm font-bold text-[#d8f5e5]">
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800">Tài khoản học viên</p>
              <p className="truncate text-xs text-slate-500" title={email}>
                {email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            disabled={signingOut}
            className="mt-2 flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
          >
            <LogOut size={16} />
            {signingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
          </button>
          {error && (
            <p role="alert" className="mt-1.5 px-2 text-xs text-red-700">
              {error}
            </p>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-dvh flex-col lg:pl-[260px]">
        <header className="sticky top-0 z-20 border-b border-[#dce6e0]/90 bg-white/90 pt-safe backdrop-blur-md">
          <div className="mx-auto flex h-15 max-w-[1360px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                aria-label="Mở menu"
                onClick={() => setOpen(true)}
                className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                <Menu size={21} />
              </button>
              <Link to="/dashboard" className="flex items-center gap-2 sm:hidden">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#14393d] text-[#d6f5e3]">
                  <BookOpen size={16} />
                </span>
              </Link>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                  {activeSection}
                </p>
                <p className="hidden text-xs text-slate-500 sm:block">
                  English Checkpoint · Lộ trình 12 tuần
                </p>
              </div>
            </div>

            <div className="relative shrink-0" ref={accountRef}>
              <button
                type="button"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => setAccountOpen((prev) => !prev)}
                className="flex min-h-10 items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 transition hover:border-slate-200 hover:bg-slate-50"
              >
                <span className="grid size-8 place-items-center rounded-full bg-[#dceee4] text-sm font-bold text-[#165347]">
                  {initial}
                </span>
                <span className="hidden max-w-44 truncate text-sm font-medium text-slate-700 md:block">
                  {email}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-slate-400 transition-transform ${accountOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-12 z-30 w-60 rounded-2xl border border-[#dce6e0] bg-white p-2 shadow-lg"
                >
                  <div className="border-b border-slate-100 px-3 py-2.5">
                    <p className="text-xs font-semibold text-slate-800">Đang đăng nhập</p>
                    <p className="mt-0.5 truncate text-xs text-slate-500" title={email}>
                      {email}
                    </p>
                  </div>
                  <div className="py-1 lg:hidden">
                    <Link
                      to="/checkpoints"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <Target size={16} className="text-teal-700" /> Checkpoint
                    </Link>
                    <Link
                      to="/journal"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <NotebookPen size={16} className="text-teal-700" /> Nhật ký học tập
                    </Link>
                    <Link
                      to="/statistics"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <ChartNoAxesColumn size={16} className="text-teal-700" /> Thống kê
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    disabled={signingOut}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={16} />
                    {signingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 pt-5 pb-24 sm:px-6 sm:pt-7 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Điều hướng nhanh trên di động"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#dce6e0] bg-white/95 pb-safe backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 px-1.5 py-1">
          {mobileTabs.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  isActive ? 'text-[#146354]' : 'text-slate-500 hover:text-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`grid h-7 w-11 place-items-center rounded-full transition ${
                      isActive ? 'bg-[#e2f2e9] text-[#135e4f]' : ''
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className={isActive ? 'font-semibold' : ''}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
              open || isSecondaryRouteActive ? 'text-[#146354]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span
              className={`grid h-7 w-11 place-items-center rounded-full transition ${
                open || isSecondaryRouteActive ? 'bg-[#e2f2e9] text-[#135e4f]' : ''
              }`}
            >
              <MoreHorizontal size={18} />
            </span>
            <span className={open || isSecondaryRouteActive ? 'font-semibold' : ''}>Thêm</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
