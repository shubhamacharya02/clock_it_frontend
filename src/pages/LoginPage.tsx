import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';

export default function LoginPage() {
  const { authMode, login, signup, isLoggedIn, loading, error, setError } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>(authMode || 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/dashboard', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password, fullName);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      // Error handled in store state
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'var(--background)' }}
    >
      <div
        className="w-full max-w-md rounded-3xl p-8 sm:p-10 animate-fade-up shadow-sm"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        {/* Header with Logo */}
        <div className="flex flex-col items-center text-center mb-8">
          <button onClick={() => navigate('/')} className="mb-4">
            <img src="/logo.png" alt="Clock It" className="h-12 object-contain" />
          </button>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
          >
            {isLogin ? 'Welcome back to Clock-It' : 'Create your Clock-It Account'}
          </h1>
          <p className="text-xs sm:text-sm mt-1.5" style={{ color: 'var(--muted-foreground)' }}>
            {isLogin ? 'Log in to manage your orders & recipe ingredients.' : 'Join Clock-It for instant 28-minute recipe ingredient delivery.'}
          </p>
        </div>

        {error && (
          <div
            className="mb-5 p-3.5 rounded-xl text-xs font-medium border text-center"
            style={{ background: '#fdf2f2', borderColor: '#f8b4b4', color: '#9b1c1c' }}
          >
            ⚠️ {error}
          </div>
        )}

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Arjun Sharma"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
                onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 mt-2 shadow-sm"
            style={{
              background: loading ? 'var(--muted)' : 'var(--primary)',
              color: loading ? 'var(--muted-foreground)' : 'var(--primary-foreground)',
            }}
          >
            {loading ? (isLogin ? 'Signing in...' : 'Creating account...') : isLogin ? 'Log in' : 'Create Account'}
          </button>
        </form>

        <p className="text-xs text-center mt-6" style={{ color: 'var(--muted-foreground)' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => setMode(isLogin ? 'signup' : 'login')}
            className="font-semibold underline"
            style={{ color: 'var(--primary)' }}
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
}
