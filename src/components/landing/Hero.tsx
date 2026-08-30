import { useApp } from '../../store';

const dishes = ['Butter Chicken', 'Biryani', 'Pasta Arrabbiata', 'Paneer Tikka', 'Egg Fried Rice'];

export default function Hero() {
  const { openAuth } = useApp();

  return (
    <section
      className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 py-16 sm:py-24 overflow-hidden"
      style={{ background: 'var(--background)' }}
    >
      {/* Background Orbs */}
      <div
        className="absolute top-1/4 -left-32 w-80 sm:w-96 h-80 sm:h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'var(--primary)' }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-64 sm:w-80 h-64 sm:h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow tag */}
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 sm:mb-8 animate-fade-up"
          style={{ background: 'var(--secondary)', color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft" style={{ background: 'var(--accent)' }} />
          Recipes + Ingredients, delivered in 28 minutes
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-100 mb-6 leading-tight"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 6.5vw, 5.5rem)',
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.03em',
          }}
        >
          Cook anything.{' '}
          <span style={{ color: 'var(--accent)' }}>Missing</span>{' '}
          an ingredient?
          <br />
          <span style={{ color: 'var(--primary)' }}>Clock-It brings it.</span>
        </h1>

        <p
          className="animate-fade-up delay-200 text-base sm:text-lg mb-8 sm:mb-10 mx-auto max-w-xl px-2"
          style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}
        >
          Search or photograph any dish — Clock-It extracts the recipe instantly and matches exact ingredients from live stock, delivered to your door in under 30 minutes.
        </p>

        {/* Dish Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10 animate-fade-up delay-300">
          {dishes.map(d => (
            <button
              key={d}
              onClick={() => openAuth('signup')}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                color: 'var(--foreground)',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'var(--primary)';
                e.currentTarget.style.color = 'var(--primary-foreground)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'var(--card)';
                e.currentTarget.style.color = 'var(--foreground)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              {d}
            </button>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up delay-400 w-full sm:w-auto px-4">
          <button
            onClick={() => openAuth('signup')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-200"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
            onMouseOver={e => { e.currentTarget.style.background = 'var(--accent)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'var(--primary)'; }}
          >
            Get started — it's free
          </button>
          <button
            onClick={() => openAuth('login')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200"
            style={{ background: 'transparent', color: 'var(--foreground)', border: '1px solid var(--border)' }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--foreground)'; }}
          >
            Log in
          </button>
        </div>
      </div>
    </section>
  );
}
