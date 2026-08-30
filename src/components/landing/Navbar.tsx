import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store';

export default function Navbar() {
  const { isLoggedIn, user, openAuth } = useApp();
  const navigate = useNavigate();

  return (
    <nav
      className="sticky top-0 z-40 px-4 sm:px-6 h-20 flex items-center justify-between transition-all duration-200"
      style={{
        background: 'rgba(250, 248, 244, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Brand Logo Image */}
      <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
        <img src="/logo.png" alt="Clock It - recipes that shop themselves" className="h-10 sm:h-12 object-contain" />
      </div>

      {/* CTA Buttons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {isLoggedIn ? (
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            Go to App ({user?.name || 'Dashboard'}) →
          </button>
        ) : (
          <>
            <button
              onClick={() => { openAuth('login'); navigate('/login'); }}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
              style={{ color: 'var(--foreground)', border: '1px solid var(--border)' }}
              onMouseOver={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
              onMouseOut={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              Log in
            </button>
            <button
              onClick={() => { openAuth('signup'); navigate('/signup'); }}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200"
              style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
              onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
            >
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
