export default function Features() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6" style={{ background: 'var(--background)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 sm:mb-14 max-w-lg">
          <p
            className="text-xs font-bold mb-2 uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            The Product
          </p>
          <h2
            className="leading-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--foreground)',
              letterSpacing: '-0.02em',
            }}
          >
            Two steps, zero hassle.
          </h2>
        </div>

        {/* Split feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 sm:mb-14">
          {/* Recipe card */}
          <div
            className="rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(255,255,255,0.18)' }}>
              📖
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                Recipe Extraction
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                Clear, step-by-step cooking techniques extracted instantly from photos, dish names, web links, or videos.
              </p>
            </div>
          </div>

          {/* Ingredients card */}
          <div
            className="rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm"
            style={{ background: 'var(--accent)', color: 'var(--accent-foreground)' }}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(255,255,255,0.18)' }}>
              🛒
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                Live Inventory Match
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                Every ingredient is matched to live store inventory in real time and delivered to your door in 28 minutes.
              </p>
            </div>
          </div>
        </div>

        {/* Image search feature */}
        <div
          className="rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8 shadow-sm"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex-1">
            <p className="text-xs font-bold mb-2 uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Snap to search
            </p>
            <h3
              className="text-xl sm:text-2xl font-bold mb-3"
              style={{ color: 'var(--foreground)', letterSpacing: '-0.01em' }}
            >
              Saw something delicious? Photograph it.
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
              Upload any food photo — from Instagram, a restaurant menu, or your camera roll.
              Clock-It surfaces the recipe and stock ingredients in seconds.
            </p>
          </div>
          <div className="flex-shrink-0">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ background: 'var(--secondary)' }}>
                <img
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=224&h=224&fit=crop&auto=format"
                  alt="Food dish"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-2 -right-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-lg"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                ✓ Photo Recipe Match
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
