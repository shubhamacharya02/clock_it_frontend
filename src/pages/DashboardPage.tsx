import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/app/AppNavbar';
import OrderToast from '../components/app/OrderToast';
import { useApp } from '../store';

const TRENDING = ['Butter Chicken', 'Chicken Biryani', 'Paneer Tikka Masala', 'Pasta Arrabbiata', 'Masala Omelette', 'Dal Tadka'];

type SearchMode = 'text' | 'image' | 'url' | 'video';

export default function DashboardPage() {
  const { order, processSearch, processImageFile, loading, error } = useApp();
  const navigate = useNavigate();
  const [searchMode, setSearchMode] = useState<SearchMode>('text');
  const [textVal, setTextVal] = useState('');
  const [urlVal, setUrlVal] = useState('');
  const [videoVal, setVideoVal] = useState('');

  const handleSearch = async (q: string) => {
    if (!q.trim()) return;
    navigate('/recipe');
    await processSearch(q);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    navigate('/recipe');
    await processImageFile(file);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <AppNavbar onSearch={handleSearch} searchQuery="" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        {error && (
          <div
            className="my-4 p-4 rounded-xl text-sm font-medium border animate-fade-up"
            style={{ background: '#fdf2f2', borderColor: '#f8b4b4', color: '#9b1c1c' }}
          >
            ⚠️ {error}
          </div>
        )}

        <div className="py-8 sm:py-16">
          {/* Welcome heading */}
          <div className="mb-8 sm:mb-10 text-center">
            <h1
              className="mb-3 sm:mb-4"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
                fontWeight: 700,
                color: 'var(--foreground)',
                letterSpacing: '-0.02em',
              }}
            >
              What are you cooking today?
            </h1>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.95rem' }} className="px-2">
              Choose how you'd like to import your recipe below.
            </p>
          </div>

          {/* Mode selector tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-2xl mx-auto px-2">
            {[
              { id: 'text' as const, label: '🔍 Dish Name', desc: 'Type any dish' },
              { id: 'image' as const, label: '📸 Upload Photo', desc: 'Snap food photo' },
              { id: 'url' as const, label: '🔗 Web URL', desc: 'Paste recipe blog link' },
              { id: 'video' as const, label: '▶️ YouTube Video', desc: 'Paste YouTube link' },
            ].map(mode => (
              <button
                key={mode.id}
                onClick={() => setSearchMode(mode.id)}
                className="px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 flex flex-col items-center gap-0.5 flex-1 min-w-[130px]"
                style={{
                  background: searchMode === mode.id ? 'var(--primary)' : 'var(--card)',
                  color: searchMode === mode.id ? 'var(--primary-foreground)' : 'var(--foreground)',
                  border: `1px solid ${searchMode === mode.id ? 'var(--primary)' : 'var(--border)'}`,
                  boxShadow: searchMode === mode.id ? '0 4px 14px rgba(74, 169, 60, 0.25)' : 'none',
                }}
              >
                <span>{mode.label}</span>
                <span className="text-[10px] opacity-70 font-normal">{mode.desc}</span>
              </button>
            ))}
          </div>

          {/* Active Mode Input Card */}
          <div className="max-w-xl mx-auto mb-12 animate-fade-in">
            {searchMode === 'text' && (
              <form
                onSubmit={e => { e.preventDefault(); if (textVal.trim()) handleSearch(textVal); }}
                className="rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-sm"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
                  Search Dish Name
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={textVal}
                    onChange={e => setTextVal(e.target.value)}
                    placeholder="e.g. Butter Chicken, Biryani, Paneer Tikka..."
                    className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                  <button
                    type="submit"
                    disabled={loading || !textVal.trim()}
                    className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex-shrink-0 flex items-center gap-2"
                    style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block" />
                        <span>Searching...</span>
                      </>
                    ) : (
                      'Extract Recipe →'
                    )}
                  </button>
                </div>
              </form>
            )}

            {searchMode === 'image' && (
              <label
                className="flex flex-col items-center justify-center gap-3 w-full h-44 rounded-2xl cursor-pointer transition-all duration-200 p-6 shadow-sm"
                style={{
                  border: '2px dashed var(--primary)',
                  background: loading ? 'var(--secondary)' : 'var(--card)',
                }}
                onDragOver={e => e.preventDefault()}
              >
                {loading ? (
                  <>
                    <div className="w-8 h-8 rounded-full border-3 border-t-transparent animate-spin" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
                    <p className="text-sm font-medium text-center" style={{ color: 'var(--foreground)' }}>
                      Analyzing food photo with Vision AI...
                    </p>
                  </>
                ) : (
                  <>
                    <div className="text-3xl">📸</div>
                    <div className="text-center">
                      <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Upload a food photo</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>Drag & drop or click to browse (PNG, JPG)</p>
                    </div>
                  </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            )}

            {searchMode === 'url' && (
              <form
                onSubmit={e => { e.preventDefault(); if (urlVal.trim()) handleSearch(urlVal); }}
                className="rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-sm"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
                  Paste Recipe Website Link
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    required
                    value={urlVal}
                    onChange={e => setUrlVal(e.target.value)}
                    placeholder="https://example.com/recipe/butter-chicken"
                    className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                  <button
                    type="submit"
                    disabled={loading || !urlVal.trim()}
                    className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex-shrink-0 flex items-center gap-2"
                    style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block" />
                        <span>Importing...</span>
                      </>
                    ) : (
                      'Import Web Recipe →'
                    )}
                  </button>
                </div>
              </form>
            )}

            {searchMode === 'video' && (
              <form
                onSubmit={e => { e.preventDefault(); if (videoVal.trim()) handleSearch(videoVal); }}
                className="rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-sm"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--muted-foreground)' }}>
                  Paste YouTube Video Link
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    required
                    value={videoVal}
                    onChange={e => setVideoVal(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', fontFamily: 'var(--font-body)' }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                  <button
                    type="submit"
                    disabled={loading || !videoVal.trim()}
                    className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex-shrink-0 flex items-center gap-2"
                    style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block" />
                        <span>Extracting...</span>
                      </>
                    ) : (
                      'Extract Video Recipe →'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Trending */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4 text-center font-semibold" style={{ color: 'var(--muted-foreground)' }}>
              Trending today
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {TRENDING.map(d => (
                <button
                  key={d}
                  onClick={() => handleSearch(d)}
                  className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                  onMouseOver={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary-foreground)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = 'var(--card)'; e.currentTarget.style.color = 'var(--foreground)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Post-order toast */}
      {order && <OrderToast />}
    </div>
  );
}
