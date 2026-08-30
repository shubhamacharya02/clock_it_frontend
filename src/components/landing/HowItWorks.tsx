const steps = [
  {
    num: '01',
    title: 'Search or snap',
    desc: 'Type a dish name, paste a recipe/YouTube URL, or upload a photo. Our AI recognizes it instantly.',
    icon: '🔍',
  },
  {
    num: '02',
    title: 'Get the full recipe',
    desc: 'Step-by-step instructions, written clearly by AI. No vague "season to taste" — just what to do, in order.',
    icon: '📖',
  },
  {
    num: '03',
    title: 'Order what you need',
    desc: 'Every ingredient matched to live inventory. Add missing items to your cart in one click.',
    icon: '🛒',
  },
  {
    num: '04',
    title: 'Cook in 28 minutes',
    desc: 'Instant delivery to your door. By the time your pan heats up, your ingredients arrive.',
    icon: '⚡',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6" style={{ background: 'var(--background)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-16 max-w-xl">
          <p
            className="text-xs font-semibold mb-3 uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            How it works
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
            From craving to cooking,
            <br />
            in four steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="p-6 sm:p-8 rounded-2xl flex flex-col gap-4 transition-all duration-200"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
              }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div className="flex items-start justify-between">
                <span
                  className="text-2xl sm:text-3xl font-bold"
                  style={{ color: 'var(--primary)', opacity: 0.6 }}
                >
                  {step.num}
                </span>
                <span className="text-2xl">{step.icon}</span>
              </div>
              <h3
                className="text-lg sm:text-xl font-bold"
                style={{ color: 'var(--foreground)' }}
              >
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
