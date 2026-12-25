import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../app/AuthProvider';

type Mode = 'login' | 'forgot' | 'reset';
const titles = { login: 'Chào mừng trở lại', forgot: 'Quên mật khẩu?', reset: 'Đặt mật khẩu mới' };
const descriptions = { login: 'Đăng nhập để tiếp tục lộ trình học của bạn.', forgot: 'Nhập email đã được cấp tài khoản để nhận liên kết đặt lại mật khẩu.', reset: 'Chọn mật khẩu mới có ít nhất 8 ký tự.' };

function AuthLayout({ children, mode }: { children: ReactNode; mode: Mode }) {
  return <main className="grid min-h-screen bg-white md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
    <aside className="relative flex flex-col justify-between overflow-hidden bg-[#173e43] p-8 text-white md:p-12 lg:p-16">
      <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight"><span className="grid size-11 place-items-center rounded-xl bg-[#c9f1d2] text-[#173e43]"><BookOpen size={23}/></span> English Checkpoint</Link>
      <div className="relative z-10 my-12 max-w-md md:my-20">
        <GraduationCap className="mb-8 size-12 text-[#c9f1d2]" aria-hidden="true"/>
        <h2 className="text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">Một bước nhỏ mỗi ngày. Tiếng Anh vững vàng hơn.</h2>
        <p className="mt-6 leading-relaxed text-teal-100/80">Lộ trình 12 tuần từ giao tiếp cơ bản đến tiếng Anh QA/QC và trao đổi với khách hàng.</p>
      </div>
      <div className="relative z-10 hidden gap-6 border-t border-white/20 pt-6 md:flex"><div><strong className="text-2xl">12</strong><p className="text-sm text-teal-100">Tuần học</p></div><div><strong className="text-2xl">72</strong><p className="text-sm text-teal-100">Buổi luyện tập</p></div><div><strong className="text-2xl">98</strong><p className="text-sm text-teal-100">Cụm từ</p></div></div>
      <div className="pointer-events-none absolute -bottom-44 -right-48 size-[36rem] rounded-full border border-white/10" aria-hidden="true"/><div className="pointer-events-none absolute -bottom-28 -right-32 size-[27rem] rounded-full border border-white/10" aria-hidden="true"/>
    </aside>
    <section className="flex items-center justify-center px-6 py-12 md:px-12"><div className="w-full max-w-md"><h1 className="text-3xl font-semibold tracking-tight text-slate-900">{titles[mode]}</h1><p className="mt-3 text-sm leading-6 text-slate-500">{descriptions[mode]}</p>{children}<div className="mt-10 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={16}/> Xác thực bảo mật bằng Supabase Auth</div></div></section>
  </main>;
}

const inputStyle = 'mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15';

export function AuthPage({ mode }: { mode: Mode }) {
  const { session, loading, recovery } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (loading) return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Đang kiểm tra phiên đăng nhập...</main>;
  if (mode !== 'reset' && session) return <Navigate to={recovery ? '/reset-password' : '/dashboard'} replace/>;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'login') {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (result.error) throw new Error('Không thể đăng nhập. Kiểm tra email, mật khẩu hoặc liên hệ người quản lý tài khoản.');
        navigate('/dashboard', { replace: true });
      } else if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (result.error) throw new Error('Không thể gửi yêu cầu lúc này. Vui lòng thử lại sau.');
        setMessage('Nếu email đã được đăng ký, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu. Hãy kiểm tra hộp thư và thư rác.');
      } else {
        if (!recovery || !session) throw new Error('Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.');
        if (password !== confirmPassword) throw new Error('Hai mật khẩu chưa khớp.');
        const result = await supabase.auth.updateUser({ password });
        if (result.error) throw new Error('Không thể cập nhật mật khẩu. Hãy thử mật khẩu khác hoặc yêu cầu liên kết mới.');
        const signOut = await supabase.auth.signOut({ scope: 'local' });
        if (signOut.error) throw new Error('Mật khẩu đã đổi, nhưng chưa thể kết thúc phiên. Vui lòng thử lại.');
        navigate('/login', { replace: true });
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Có lỗi xảy ra. Vui lòng thử lại.');
    } finally { setBusy(false); }
  }

  const invalidRecovery = mode === 'reset' && (!recovery || !session);
  return <AuthLayout mode={mode}>
    {invalidRecovery ? <div className="mt-8 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn. <Link className="font-semibold underline" to="/forgot-password">Yêu cầu liên kết mới</Link>.</div> : <form onSubmit={submit} className="mt-8 space-y-5">
      {mode !== 'reset' && <label className="block text-sm font-medium text-slate-700">Email<input className={inputStyle} type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"/></label>}
      {mode !== 'forgot' && <label className="block text-sm font-medium text-slate-700">{mode === 'reset' ? 'Mật khẩu mới' : 'Mật khẩu'}<input className={inputStyle} type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={mode === 'reset' ? 8 : undefined} autoComplete={mode === 'reset' ? 'new-password' : 'current-password'} placeholder="Nhập mật khẩu"/></label>}
      {mode === 'reset' && <label className="block text-sm font-medium text-slate-700">Xác nhận mật khẩu<input className={inputStyle} type="password" autoComplete="new-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} minLength={8} required/></label>}
      {mode === 'login' && <div className="text-right"><Link className="text-sm font-semibold text-teal-800 hover:underline" to="/forgot-password">Quên mật khẩu?</Link></div>}
      {!supabase && <p role="alert" className="text-sm text-amber-700">Chưa có cấu hình Supabase cho ứng dụng.</p>}
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      <button disabled={busy || !supabase} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173e43] px-4 py-3.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50" type="submit">{busy ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : mode === 'forgot' ? 'Gửi liên kết' : 'Đổi mật khẩu'} <ArrowRight size={17}/></button>
    </form>}
    {mode !== 'login' ? <Link className="mt-6 inline-block text-sm font-medium text-teal-800 hover:underline" to="/login">Quay lại đăng nhập</Link> : <p className="mt-6 text-sm text-slate-500">Tài khoản được cấp bởi người quản lý. Ứng dụng không đăng ký công khai.</p>}
  </AuthLayout>;
}
