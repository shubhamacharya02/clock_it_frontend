import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';

export default function CheckoutPage() {
  const { cart, placeOrder, loading, error, setError } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 29;
  const total = subtotal + delivery;

  const handlePlaceOrder = async () => {
    setError(null);
    try {
      await placeOrder('Default Saved Delivery Address');
      navigate('/dashboard');
    } catch (err) {
      // Error handled in store state
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Navigation Header */}
      <div
        className="sticky top-0 z-40 px-4 sm:px-6 h-16 flex items-center gap-4"
        style={{ background: 'rgba(250,248,244,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      >
        <button
          onClick={() => navigate('/inventory')}
          className="flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseOver={e => (e.currentTarget.style.color = 'var(--foreground)')}
          onMouseOut={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
        >
          ← Back to inventory
        </button>
        <h1
          className="font-bold"
          style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--foreground)' }}
        >
          Instant Checkout
        </h1>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-up">
        {error && (
          <div
            className="mb-6 p-4 rounded-xl text-sm font-medium border"
            style={{ background: '#fdf2f2', borderColor: '#f8b4b4', color: '#9b1c1c' }}
          >
            ⚠️ {error}
          </div>
        )}

        {/* Streamlined Order Summary Card */}
        <div
          className="rounded-3xl p-6 sm:p-8 shadow-sm"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex items-center justify-between mb-6 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <div>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
              >
                Order Summary
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                {cart.length} {cart.length === 1 ? 'item' : 'items'} ready for 28-minute delivery
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'rgba(74,169,60,0.15)', color: 'var(--primary)' }}>
              ⚡ Fast Delivery
            </span>
          </div>

          {/* Cart items list */}
          <div className="flex flex-col gap-3.5 mb-6 max-h-72 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-3 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0" style={{ background: 'var(--secondary)' }}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate" style={{ color: 'var(--foreground)' }}>{item.name}</p>
                  <p className="text-[11px]" style={{ color: 'var(--muted-foreground)' }}>Qty: {item.qty} • {item.unit}</p>
                </div>
                <span className="text-xs sm:text-sm font-bold flex-shrink-0" style={{ color: 'var(--foreground)' }}>
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="flex flex-col gap-2.5 pt-2 mb-6">
            <div className="flex justify-between text-xs sm:text-sm">
              <span style={{ color: 'var(--muted-foreground)' }}>Subtotal</span>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm">
              <span style={{ color: 'var(--muted-foreground)' }}>Express Delivery Fee</span>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>₹{delivery}</span>
            </div>
            <div className="flex justify-between font-bold text-base sm:text-lg pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <span style={{ color: 'var(--foreground)' }}>Total Amount</span>
              <span style={{ color: 'var(--primary)' }}>₹{total}</span>
            </div>
          </div>

          {/* 1-Click Place Order Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={loading || cart.length === 0}
            className="w-full py-4 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 shadow-md flex items-center justify-center gap-2"
            style={{
              background: loading ? 'var(--muted)' : 'var(--primary)',
              color: loading ? 'var(--muted-foreground)' : 'var(--primary-foreground)',
            }}
            onMouseOver={e => { if (!loading) e.currentTarget.style.background = 'var(--accent)'; }}
            onMouseOut={e => { if (!loading) e.currentTarget.style.background = 'var(--primary)'; }}
          >
            {loading ? (
              <>
                <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Placing Order in Database...</span>
              </>
            ) : (
              `⚡ Place Order Now (₹${total}) →`
            )}
          </button>

          <p className="text-[11px] text-center mt-4" style={{ color: 'var(--muted-foreground)' }}>
            Instant 1-Click order • Delivery guaranteed in under 28 minutes
          </p>
        </div>
      </div>
    </div>
  );
}
