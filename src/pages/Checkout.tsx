import { useState } from 'react';
import { useApp } from '../store';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱', desc: 'Pay via any UPI app' },
  { id: 'card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive' },
];

export default function Checkout() {
  const { cart, setPage, placeOrder, loading, error, setError } = useApp();
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [step, setStep] = useState<'details' | 'confirm'>('details');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 29;
  const total = subtotal + delivery;

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (step === 'details') { setStep('confirm'); return; }
    try {
      await placeOrder(address);
    } catch (err) {
      // Handled in store error state
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 px-4 sm:px-6 h-16 flex items-center gap-4"
        style={{ background: 'rgba(250,248,244,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      >
        <button
          onClick={() => setPage('app')}
          className="flex items-center gap-2 text-xs sm:text-sm transition-colors"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseOver={e => (e.currentTarget.style.color = 'var(--foreground)')}
          onMouseOut={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
        >
          ← Back to app
        </button>
        <h1
          className="font-medium"
          style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--foreground)' }}
        >
          Checkout
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {error && (
          <div
            className="mb-6 p-4 rounded-xl text-sm font-medium border"
            style={{ background: '#fdf2f2', borderColor: '#f8b4b4', color: '#9b1c1c' }}
          >
            ⚠️ {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Left: form */}
          <form onSubmit={handleConfirm} className="lg:col-span-3 flex flex-col gap-6 sm:gap-8">
            {/* Address */}
            <div
              className="rounded-2xl p-5 sm:p-6"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <h2
                className="mb-4 sm:mb-5"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--foreground)' }}
              >
                Delivery address
              </h2>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                    Full address
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="House/Flat no., Street, Locality..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                    style={{
                      background: 'var(--secondary)',
                      border: '1px solid var(--border)',
                      color: 'var(--foreground)',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: 'City', placeholder: 'Mumbai' },
                    { label: 'PIN code', placeholder: '400001' },
                  ].map(({ label, placeholder }) => (
                    <div key={label} className="flex flex-col gap-1.5">
                      <label className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                        {label}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{
                          background: 'var(--secondary)',
                          border: '1px solid var(--border)',
                          color: 'var(--foreground)',
                          fontFamily: 'var(--font-body)',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                        onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div
              className="rounded-2xl p-5 sm:p-6"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <h2
                className="mb-4 sm:mb-5"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--foreground)' }}
              >
                Payment method
              </h2>
              <div className="flex flex-col gap-3">
                {PAYMENT_METHODS.map(pm => (
                  <label
                    key={pm.id}
                    className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all duration-150"
                    style={{
                      border: `1px solid ${payment === pm.id ? 'var(--primary)' : 'var(--border)'}`,
                      background: payment === pm.id ? 'var(--secondary)' : 'var(--background)',
                    }}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={pm.id}
                      checked={payment === pm.id}
                      onChange={() => setPayment(pm.id)}
                      className="hidden"
                    />
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{
                        border: `2px solid ${payment === pm.id ? 'var(--primary)' : 'var(--border)'}`,
                        background: payment === pm.id ? 'var(--primary)' : 'transparent',
                      }}
                    >
                      {payment === pm.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="text-lg sm:text-xl">{pm.icon}</span>
                    <div>
                      <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--foreground)' }}>{pm.label}</p>
                      <p className="text-[11px] sm:text-xs" style={{ color: 'var(--muted-foreground)' }}>{pm.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {payment === 'upi' && (
                <div className="mt-4 flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{
                      background: 'var(--secondary)',
                      border: '1px solid var(--border)',
                      color: 'var(--foreground)',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200"
              style={{ background: loading ? 'var(--muted)' : 'var(--primary)', color: loading ? 'var(--muted-foreground)' : 'var(--primary-foreground)' }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.background = 'var(--accent)'; }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.background = 'var(--primary)'; }}
            >
              {loading ? 'Placing order in database...' : step === 'details' ? `Review order →` : `Pay ₹${total} & Order`}
            </button>
          </form>

          {/* Right: order summary */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl p-5 sm:p-6 sticky top-24"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <h2
                className="mb-4 sm:mb-5"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--foreground)' }}
              >
                Order summary
              </h2>

              <div className="flex flex-col gap-3 mb-6 max-h-60 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0" style={{ background: 'var(--secondary)' }}>
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{item.name}</p>
                      <p className="text-[11px] sm:text-xs" style={{ color: 'var(--muted-foreground)' }}>×{item.qty}</p>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold flex-shrink-0" style={{ color: 'var(--foreground)' }}>
                      ₹{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span style={{ color: 'var(--muted-foreground)' }}>Subtotal</span>
                  <span style={{ color: 'var(--foreground)' }}>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span style={{ color: 'var(--muted-foreground)' }}>Delivery</span>
                  <span style={{ color: 'var(--foreground)' }}>₹{delivery}</span>
                </div>
                <div className="flex justify-between font-semibold text-sm sm:text-base pt-2" style={{ borderTop: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--foreground)' }}>Total</span>
                  <span style={{ color: 'var(--primary)' }}>₹{total}</span>
                </div>
              </div>

              <div
                className="mt-4 px-3.5 py-3 rounded-xl flex items-center gap-2 text-xs"
                style={{ background: 'var(--secondary)' }}
              >
                <span>⚡</span>
                <span style={{ color: 'var(--muted-foreground)' }}>Estimated delivery: <strong style={{ color: 'var(--foreground)' }}>28 minutes</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
