import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/app/AppNavbar';
import RecipePanel from '../components/app/RecipePanel';
import OrderToast from '../components/app/OrderToast';
import { useApp } from '../store';

export default function RecipePage() {
  const { activeRecipe, processSearch, order, loading } = useApp();
  const navigate = useNavigate();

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
          <div className="py-32 flex flex-col items-center justify-center text-center px-4 animate-fade-in">
            <div
              className="w-10 h-10 rounded-full border-3 border-t-transparent animate-spin mb-4"
              style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }}
            />
            <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>
              Loading recipe...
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

            {/* Formatted Recipe Guide */}
            <RecipePanel />
          </div>
        )}
      </main>

      {/* Post-order toast */}
      {order && <OrderToast />}
    </div>
  );
}
