import { useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../app/AuthProvider';

type Mode = 'login' | 'forgot' | 'reset';

const titles: Record<Mode, string> = {
  login: 'Chào mừng trở lại',
  forgot: 'Quên mật khẩu?',
  reset: 'Đặt mật khẩu mới',
};

const descriptions: Record<Mode, string> = {
  login: 'Đăng nhập để tiếp tục lộ trình học tiếng Anh giao tiếp & QA/QC của bạn.',
  forgot: 'Nhập email đã được cấp tài khoản để nhận liên kết đặt lại mật khẩu.',
  reset: 'Chọn mật khẩu mới có ít nhất 8 ký tự để bảo vệ tài khoản.',
};

function AuthLayout({ children, mode }: { children: ReactNode; mode: Mode }) {
  return (
    <main className="min-h-dvh bg-[#f3f6f4] md:grid md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:bg-white">
      {/* Left / Top Brand Panel: Compact on Mobile, Full Editorial Panel on Desktop */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#123539] via-[#174448] to-[#1c5950] px-5 pt-6 pb-10 text-white sm:px-8 md:min-h-dvh md:p-12 lg:p-16">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid size-10 place-items-center rounded-xl bg-[#cff3dc] text-[#14393d] shadow-xs sm:size-11">
              <BookOpen size={21} />
            </span>
            <div>
              <span className="block text-base font-bold leading-tight">English Checkpoint</span>
              <span className="block text-xs font-normal text-teal-100/80 md:hidden">
                Giao tiếp căn bản đến QA/QC
              </span>
            </div>
          </Link>
          <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-teal-100 md:hidden">
            12 tuần
          </span>
        </div>

        {/* Mobile compact tagline */}
        <p className="relative z-10 mt-4 max-w-md text-sm leading-relaxed text-teal-50/90 md:hidden">
          Một bước nhỏ mỗi ngày — rèn phản xạ nghe nói, đọc thông số và viết báo cáo QA/QC chuẩn xác.
        </p>

        {/* Desktop hero copy */}
        <div className="relative z-10 my-12 hidden max-w-md md:block lg:my-16">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#d2f4df]">
            <GraduationCap size={16} /> Lộ trình thực chiến 3 chặng
          </span>
          <h2 className="text-3xl font-bold leading-tight tracking-tight lg:text-[42px] lg:leading-[1.15]">
            Một bước nhỏ mỗi ngày. Tiếng Anh vững vàng hơn.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-teal-100/85">
            Từ giao tiếp nền tảng, kiểm hàng &amp; đọc thông số kỹ thuật đến viết email và họp trực tiếp với khách hàng.
          </p>

          <ul className="mt-7 space-y-2.5 text-sm text-teal-50/90">
            {[
              'Bài học chia nhỏ 6 buổi/tuần dễ duy trì trên điện thoại',
              'Ôn từ vựng lặp lại ngắt quãng (SRS D1 → D14)',
              '4 mốc Checkpoint tự đối chiếu tiến độ rõ ràng',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="shrink-0 text-[#9ce6b8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 hidden grid-cols-3 gap-4 border-t border-white/15 pt-6 md:grid">
          <div>
            <strong className="text-2xl font-bold tabular-nums text-white">12</strong>
            <p className="mt-0.5 text-xs text-teal-100/80">Tuần học</p>
          </div>
          <div>
            <strong className="text-2xl font-bold tabular-nums text-white">72</strong>
            <p className="mt-0.5 text-xs text-teal-100/80">Buổi luyện tập</p>
          </div>
          <div>
            <strong className="text-2xl font-bold tabular-nums text-white">98</strong>
            <p className="mt-0.5 text-xs text-teal-100/80">Từ &amp; cụm từ</p>
          </div>
        </div>

        {/* Subtle decorative circles */}
        <div
          className="pointer-events-none absolute -right-36 -bottom-40 size-[26rem] rounded-full border border-white/10 md:size-[34rem]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -bottom-28 size-[18rem] rounded-full border border-white/10 md:size-[25rem]"
          aria-hidden="true"
        />
      </aside>

      {/* Right / Bottom Form Section */}
      <section className="-mt-5 flex items-start justify-center px-4 pb-10 sm:px-6 md:mt-0 md:items-center md:px-10 md:py-12 lg:px-14">
        <div className="surface-card relative z-20 w-full max-w-md p-6 sm:p-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {titles[mode]}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {descriptions[mode]}
          </p>

          {children}

          <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
            <ShieldCheck size={16} className="shrink-0 text-teal-700" />
            <span>Xác thực bảo mật bằng Supabase Auth</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export function AuthPage({ mode }: { mode: Mode }) {
  const { session, loading, recovery } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (loading) {
    return (
      <main className="grid min-h-dvh place-items-center bg-[#f3f6f4] px-4 text-sm text-slate-600">
        Đang kiểm tra phiên đăng nhập...
      </main>
    );
  }
  if (mode !== 'reset' && session) {
    return <Navigate to={recovery ? '/reset-password' : '/dashboard'} replace />;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      if (mode === 'login') {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (result.error) {
          throw new Error(
            'Không thể đăng nhập. Kiểm tra email, mật khẩu hoặc liên hệ người quản lý tài khoản.',
          );
        }
        navigate('/dashboard', { replace: true });
      } else if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (result.error) throw new Error('Không thể gửi yêu cầu lúc này. Vui lòng thử lại sau.');
        setMessage(
          'Nếu email đã được đăng ký, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu. Hãy kiểm tra hộp thư và thư rác.',
        );
      } else {
        if (!recovery || !session) {
          throw new Error('Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.');
        }
        if (password !== confirmPassword) throw new Error('Hai mật khẩu chưa khớp.');
        const result = await supabase.auth.updateUser({ password });
        if (result.error) {
          throw new Error(
            'Không thể cập nhật mật khẩu. Hãy thử mật khẩu khác hoặc yêu cầu liên kết mới.',
          );
        }
        const signOut = await supabase.auth.signOut({ scope: 'local' });
        if (signOut.error) {
          throw new Error('Mật khẩu đã đổi, nhưng chưa thể kết thúc phiên. Vui lòng thử lại.');
        }
        navigate('/login', { replace: true });
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setBusy(false);
    }
  }

  const invalidRecovery = mode === 'reset' && (!recovery || !session);

  return (
    <AuthLayout mode={mode}>
      {invalidRecovery ? (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.{' '}
          <Link className="font-semibold underline underline-offset-2" to="/forgot-password">
            Yêu cầu liên kết mới
          </Link>
          .
        </div>
      ) : (
        <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
          {mode !== 'reset' && (
            <label className="block text-sm font-medium text-slate-700">
              <span>Email</span>
              <input
                className="input-field mt-1.5"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </label>
          )}

          {mode !== 'forgot' && (
            <label className="block text-sm font-medium text-slate-700">
              <span className="flex items-center justify-between gap-2">
                <span>{mode === 'reset' ? 'Mật khẩu mới' : 'Mật khẩu'}</span>
                {mode === 'login' && (
                  <Link
                    className="text-xs font-semibold text-teal-800 hover:underline"
                    to="/forgot-password"
                  >
                    Quên mật khẩu?
                  </Link>
                )}
              </span>
              <div className="relative mt-1.5">
                <input
                  className="input-field pr-11"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={mode === 'reset' ? 8 : undefined}
                  autoComplete={mode === 'reset' ? 'new-password' : 'current-password'}
                  placeholder="Nhập mật khẩu"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute inset-y-0 right-1 my-auto grid size-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          )}

          {mode === 'reset' && (
            <label className="block text-sm font-medium text-slate-700">
              <span>Xác nhận mật khẩu</span>
              <input
                className="input-field mt-1.5"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
                placeholder="Nhập lại mật khẩu mới"
              />
            </label>
          )}

          {!supabase && (
            <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              Chưa có cấu hình Supabase cho ứng dụng.
            </p>
          )}
          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-relaxed text-red-800">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm leading-relaxed text-emerald-800">
              {message}
            </p>
          )}

          <button
            disabled={busy || !supabase}
            className="btn-primary w-full py-3"
            type="submit"
          >
            {busy
              ? 'Đang xử lý...'
              : mode === 'login'
                ? 'Đăng nhập'
                : mode === 'forgot'
                  ? 'Gửi liên kết khôi phục'
                  : 'Đổi mật khẩu'}
            <ArrowRight size={17} />
          </button>
        </form>
      )}

      {mode !== 'login' ? (
        <Link
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
          to="/login"
        >
          <ArrowLeft size={15} /> Quay lại đăng nhập
        </Link>
      ) : (
        <p className="mt-5 text-xs leading-relaxed text-slate-500 sm:text-sm">
          Tài khoản được cấp bởi người quản lý. Ứng dụng không mở đăng ký công khai.
        </p>
      )}
    </AuthLayout>
  );
}
