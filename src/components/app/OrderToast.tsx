import { useState, useEffect } from 'react';
import { useApp } from '../../store';

export default function OrderToast() {
  const { order } = useApp();
  const [dismissed, setDismissed] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!order) return;
    setDismissed(false);
    setElapsed(0);
    const interval = setInterval(() => {
      setElapsed(s => s + 1);
    }, 60000);
    return () => clearInterval(interval);
  }, [order?.id]);

  if (!order || dismissed) return null;

  const remaining = Math.max(0, order.etaMinutes - elapsed);
  const progress = ((order.etaMinutes - remaining) / order.etaMinutes) * 100;

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm animate-slide-up"
      style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.15))' }}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
      >
        {/* Progress bar */}
        <div className="h-1" style={{ background: 'rgba(255,255,255,0.15)' }}>
          <div
            className="h-full transition-all duration-1000"
            style={{ width: `${progress}%`, background: 'var(--accent)' }}
          />
        </div>

        <div className="px-4 sm:px-5 py-3.5 sm:py-4">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: 'var(--accent)' }} />
                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-widest opacity-70">
                  Order #{order.orderNumber.slice(-6)} on the way
                </p>
              </div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 400, fontStyle: 'italic' }}>
                {remaining > 0 ? `Arriving in ~${remaining} min` : 'Almost there!'}
              </p>
              <p className="text-[11px] sm:text-xs mt-1 opacity-70 truncate">
                Delivering to {order.address}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <button
                onClick={() => setDismissed(true)}
                className="opacity-60 hover:opacity-100 text-lg leading-none p-1"
                style={{ color: 'var(--primary-foreground)' }}
              >
                ×
              </button>
              <span className="text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }}>
                ₹{order.total}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
