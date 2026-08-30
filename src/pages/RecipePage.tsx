import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/app/AppNavbar';
import RecipePanel from '../components/app/RecipePanel';
import OrderToast from '../components/app/OrderToast';
import { useApp } from '../store';

const LOADING_STEPS = [
  '⚡ Connecting to Clock-It AI Graph...',
  '📖 Extracting recipe technique & ingredients...',
  '🛒 Discovering products & matching live stock...',
  '✨ Preparing your 28-minute delivery plan...',
];

export default function RecipePage() {
  const { activeRecipe, processSearch, order, loading } = useApp();
  const navigate = useNavigate();
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingStepIdx(prev => (prev + 1) % LOADING_STEPS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [loading]);

  const handleSearch = async (q: string) => {
    if (q.trim()) {
      await processSearch(q);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <AppNavbar onSearch={handleSearch} searchQuery={activeRecipe?.title || ''} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        {loading ? (
          <div className="py-24 sm:py-32 flex flex-col items-center justify-center text-center px-4 animate-fade-in">
            {/* Animated Brand Pulse Ring */}
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: 'var(--primary)' }} />
              <div className="absolute -inset-2 rounded-full border-4 border-dashed animate-spin-slow" style={{ borderColor: 'var(--accent)', opacity: 0.5 }} />
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transform transition-transform animate-bounce-soft"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                <img src="/logo.png" alt="Clock It" className="w-10 h-10 object-contain invert" />
              </div>
            </div>

            {/* Headline */}
            <h2
              className="text-xl sm:text-2xl font-bold mb-3"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
            >
              Clock-It AI is working its magic...
            </h2>

            {/* Cycling Loading Step */}
            <div className="h-8 flex items-center justify-center mb-6">
              <p
                key={loadingStepIdx}
                className="text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full animate-fade-up"
                style={{ background: 'var(--secondary)', color: 'var(--accent)', border: '1px solid var(--border)' }}
              >
                {LOADING_STEPS[loadingStepIdx]}
              </p>
            </div>

            {/* Animated Progress Bar */}
            <div className="w-full max-w-md h-2 rounded-full overflow-hidden mb-4" style={{ background: 'var(--secondary)', border: '1px solid var(--border)' }}>
              <div
                className="h-full rounded-full transition-all duration-500 animate-pulse"
                style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))', width: '85%' }}
              />
            </div>

            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              Fetching real-time inventory & recipe details from backend
            </p>
          </div>
        ) : (
          <div className="py-6 sm:py-8 animate-fade-up">
            {/* Back navigation to Dashboard */}
            <div className="mb-6 sm:mb-8 flex items-center justify-between">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-1.5 text-xs sm:text-sm transition-colors font-medium"
                style={{ color: 'var(--muted-foreground)' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--foreground)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
              >
                ← Back to main home
              </button>

              <button
                onClick={() => navigate('/inventory')}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                🛒 Go to Inventory →
              </button>
            </div>

            {/* Formatted Recipe Guide (Headings, Subheadings, Paragraphs) */}
            <RecipePanel />
          </div>
        )}
      </main>

      {/* Post-order toast */}
      {order && <OrderToast />}
    </div>
  );
}
