import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, updateQty } = useApp();
  const navigate = useNavigate();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-50"
          style={{ background: 'rgba(26,22,18,0.4)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm sm:max-w-md flex flex-col transition-transform duration-300"
        style={{
          background: 'var(--card)',
          borderLeft: '1px solid var(--border)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--foreground)' }}>
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-150"
            style={{ background: 'var(--secondary)', color: 'var(--muted-foreground)', fontSize: '1.2rem' }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
              <div className="text-5xl">🛒</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Your cart is empty
              </p>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--muted-foreground)' }}>
                Search for a dish and add ingredients to get started.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 sm:gap-4 py-3"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden flex-shrink-0" style={{ background: 'var(--secondary)' }}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{item.name}</p>
                    <p className="text-[11px] sm:text-xs" style={{ color: 'var(--muted-foreground)' }}>{item.unit}</p>
                    <p className="text-xs sm:text-sm font-semibold mt-0.5" style={{ color: 'var(--primary)' }}>₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-colors duration-150"
                      style={{ background: 'var(--secondary)', color: 'var(--foreground)' }}
                      onMouseOver={e => (e.currentTarget.style.background = 'var(--muted)')}
                      onMouseOut={e => (e.currentTarget.style.background = 'var(--secondary)')}
                    >
                      −
                    </button>
                    <span className="w-4 sm:w-5 text-center text-xs sm:text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-colors duration-150"
                      style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-4 sm:px-6 py-4 sm:py-6" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs sm:text-sm" style={{ color: 'var(--muted-foreground)' }}>Subtotal</span>
              <span className="font-semibold text-base sm:text-lg" style={{ color: 'var(--foreground)' }}>₹{total}</span>
            </div>
            <p className="text-[11px] sm:text-xs mb-4" style={{ color: 'var(--muted-foreground)' }}>
              Delivery charges calculated at checkout
            </p>
            <button
              onClick={() => { onClose(); navigate('/checkout'); }}
              className="w-full py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200"
              style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
              onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
            >
              Proceed to checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
