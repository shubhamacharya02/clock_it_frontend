import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/app/AppNavbar';
import IngredientsPanel from '../components/app/IngredientsPanel';
import CartDrawer from '../components/app/CartDrawer';
import OrderToast from '../components/app/OrderToast';
import { useApp } from '../store';

export default function InventoryPage() {
  const { activeRecipe, cart, processSearch, order } = useApp();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);

  const handleSearch = async (q: string) => {
    if (q.trim()) {
      await processSearch(q);
      navigate('/recipe');
    }
  };

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <AppNavbar onSearch={handleSearch} searchQuery={activeRecipe?.title || ''} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-32 pt-6 sm:pt-8 animate-fade-up">
        {/* Navigation & Title */}
        <div className="mb-6 sm:mb-8">
          <button
            onClick={() => navigate('/recipe')}
            className="flex items-center gap-1.5 text-xs sm:text-sm mb-3 sm:mb-4 transition-colors font-medium"
            style={{ color: 'var(--muted-foreground)' }}
            onMouseOver={e => (e.currentTarget.style.color = 'var(--foreground)')}
            onMouseOut={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
          >
            ← Back to recipe guide
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
                  fontWeight: 700,
                  color: 'var(--foreground)',
                  letterSpacing: '-0.02em',
                }}
              >
                Inventory & Stock Match
              </h1>
              <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                Exact matched ingredients for <strong style={{ color: 'var(--foreground)' }}>{activeRecipe?.title || 'your dish'}</strong> available for 28-minute delivery.
              </p>
            </div>

            {totalQty > 0 && (
              <button
                onClick={() => navigate('/checkout')}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-sm flex-shrink-0"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
                onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
              >
                🛒 Proceed to Checkout ({totalQty} items • ₹{totalAmount}) →
              </button>
            )}
          </div>
        </div>

        {/* Live Inventory Matching Panel */}
        <IngredientsPanel />
      </main>

      {/* Sticky Bottom Cart Bar if items in cart */}
      {totalQty > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:p-5 flex items-center justify-between shadow-2xl animate-fade-up"
          style={{ background: 'rgba(250,248,244,0.95)', backdropFilter: 'blur(12px)', borderTop: '1px solid var(--border)' }}
        >
          <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--foreground)' }}>
                {totalQty} {totalQty === 1 ? 'item' : 'items'} in cart — ₹{totalAmount}
              </p>
              <p className="text-[10px] sm:text-xs" style={{ color: 'var(--muted-foreground)' }}>
                ⚡ Guaranteed delivery in 28 minutes
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCartOpen(true)}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all"
                style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
              >
                View Cart
              </button>
              <button
                onClick={() => navigate('/checkout')}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
                onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
              >
                Checkout →
              </button>
            </div>
          </div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      {order && <OrderToast />}
    </div>
  );
}
