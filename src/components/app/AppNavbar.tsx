import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store';
import CartDrawer from './CartDrawer';

interface AppNavbarProps {
  onSearch: (q: string) => void;
  searchQuery: string;
}

export default function AppNavbar({ onSearch, searchQuery }: AppNavbarProps) {
  const { user, logout, cart } = useApp();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [input, setInput] = useState(searchQuery);
  const [showProfile, setShowProfile] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      navigate('/recipe');
    }
  };

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <nav
        className="sticky top-0 z-40 px-3 sm:px-6 h-20 flex items-center gap-2 sm:gap-4 transition-all duration-200"
        style={{ background: 'rgba(250,248,244,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      >
        {/* Brand Logo Image */}
        <div className="flex-shrink-0 cursor-pointer flex items-center" onClick={() => navigate('/dashboard')}>
          <img src="/logo.png" alt="Clock It - recipes that shop themselves" className="h-10 sm:h-12 object-contain" />
        </div>

        {/* Search bar */}
        <form onSubmit={handleSubmit} className="flex-1 max-w-2xl mx-auto">
          <div
            className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-full transition-all duration-200"
            style={{ background: 'var(--secondary)', border: '1px solid var(--border)' }}
          >
            <svg className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--muted-foreground)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Search dish, paste URL or YouTube video link..."
              className="flex-1 bg-transparent outline-none text-xs sm:text-sm min-w-0"
              style={{ color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
            />
            {input && (
              <button
                type="button"
                onClick={() => { setInput(''); onSearch(''); }}
                style={{ color: 'var(--muted-foreground)', fontSize: '1.1rem', lineHeight: 1 }}
              >
                ×
              </button>
            )}
          </div>
        </form>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-colors duration-200"
            style={{ background: 'var(--secondary)' }}
            onMouseOver={e => (e.currentTarget.style.background = 'var(--muted)')}
            onMouseOut={e => (e.currentTarget.style.background = 'var(--secondary)')}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} style={{ color: 'var(--foreground)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {totalQty > 0 && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full text-[10px] sm:text-xs font-bold"
                style={{ background: 'var(--accent)', color: 'white' }}
              >
                {totalQty}
              </span>
            )}
          </button>

          {/* Avatar */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold transition-all duration-200"
              style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
            >
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </button>
            {showProfile && (
              <div
                className="absolute right-0 top-full mt-2 w-48 rounded-xl py-2 shadow-xl z-50"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <div className="px-4 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{user?.name}</p>
                  <p className="text-xs truncate" style={{ color: 'var(--muted-foreground)' }}>{user?.email}</p>
                </div>
                <button
                  onClick={() => { setShowProfile(false); logout(); navigate('/'); }}
                  className="w-full text-left px-4 py-2.5 text-sm transition-colors duration-150"
                  style={{ color: 'var(--foreground)' }}
                  onMouseOver={e => (e.currentTarget.style.background = 'var(--secondary)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'transparent')}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
