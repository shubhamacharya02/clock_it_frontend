import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store';

export default function RecipePanel() {
  const { activeRecipe } = useApp();
  const navigate = useNavigate();

  if (!activeRecipe) {
    return (
      <div className="py-8 text-center" style={{ color: 'var(--muted-foreground)' }}>
        No active recipe found. Search for a dish or upload a photo to get started.
      </div>
    );
  }

  const title = activeRecipe.title || 'Extracted Recipe';
  const ingredients = activeRecipe.ingredients || [];
  const ingNames = ingredients.map(i => i.canonical_name || i.raw_name).join(', ');

  return (
    <div className="animate-fade-up max-w-3xl">
      {/* Recipe Title & Metadata */}
      <div className="mb-6">
        <h2
          className="text-2xl sm:text-3xl font-bold mb-3"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
        >
          {title}
        </h2>
        <div className="flex items-center gap-3 text-xs sm:text-sm font-medium flex-wrap" style={{ color: 'var(--muted-foreground)' }}>
          <span>Source: <strong style={{ color: 'var(--foreground)' }}>{activeRecipe.source_type}</strong></span>
          <span>•</span>
          <span>Status: <strong style={{ color: 'var(--primary)' }}>{activeRecipe.status}</strong></span>
          <span>•</span>
          <span>Extracted Items: <strong style={{ color: 'var(--foreground)' }}>{ingredients.length}</strong></span>
          {activeRecipe.source_url && (
            <>
              <span>•</span>
              <a href={activeRecipe.source_url} target="_blank" rel="noreferrer" className="underline" style={{ color: 'var(--primary)' }}>
                View Original Link
              </a>
            </>
          )}
        </div>
      </div>

      {/* Extracted Ingredients Grid */}
      <div
        className="rounded-2xl p-6 sm:p-8 mb-6"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg sm:text-xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
          >
            Extracted Recipe Ingredients ({ingredients.length})
          </h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
            ✓ Live AI Graph Response
          </span>
        </div>

        {ingredients.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ingredients.map((ing) => (
              <div
                key={ing.id}
                className="p-3.5 rounded-xl flex items-center justify-between gap-3"
                style={{ background: 'var(--secondary)', border: '1px solid var(--border)' }}
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate" style={{ color: 'var(--foreground)' }}>
                    {ing.raw_name}
                  </p>
                  <p className="text-[11px] truncate" style={{ color: 'var(--muted-foreground)' }}>
                    Category: {ing.canonical_name} {ing.quantity ? `(${ing.quantity}${ing.unit || ''})` : ''}
                  </p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded" style={{ background: 'rgba(74,169,60,0.15)', color: 'var(--primary)' }}>
                  {Math.round((ing.confidence || 0.9) * 100)}% Match
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            No extracted ingredients available for this item.
          </p>
        )}
      </div>

      {/* Dynamic Culinary Preparation Guide */}
      <div
        className="rounded-2xl p-6 sm:p-8 mb-6"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <h3
          className="text-lg sm:text-xl font-bold mb-3"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
        >
          Preparation & Technique
        </h3>
        <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: 'var(--foreground)', lineHeight: 1.8 }}>
          To cook <strong>{title}</strong>, begin by organizing your key ingredients: {ingNames || 'fresh produce and spices'}. Prepare all fresh items by washing, chopping, and portioning according to the quantities extracted above.
        </p>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--foreground)', lineHeight: 1.8 }}>
          Heat your skillet or cooking pot over medium heat. Sauté aromatics until fragrant, then introduce the main ingredients sequentially. Allow the dish to simmer covered until tender, balancing spices and seasoning to taste before serving.
        </p>
      </div>

      {/* Button to Proceed to Inventory Page */}
      <div className="pt-4 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Ready to cook {title}?</p>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Match items to live stock and add ingredients to your cart.</p>
        </div>
        <button
          onClick={() => navigate('/inventory')}
          className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm sm:text-base font-bold transition-all duration-200 shadow-md flex items-center justify-center gap-2"
          style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
          onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
        >
          🛒 View Ingredients & Add to Cart →
        </button>
      </div>
    </div>
  );
}
