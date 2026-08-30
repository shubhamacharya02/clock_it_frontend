import { useApp } from '../../store';

export default function IngredientsPanel() {
  const { discovery, activeRecipe, addToCart, cart, loading } = useApp();

  const ingredientsList = discovery?.ingredients || [];

  const isInCart = (variantId: string) => cart.some(c => c.variant_id === variantId);
  const getQty = (variantId: string) => cart.find(c => c.variant_id === variantId)?.qty || 0;

  if (ingredientsList.length === 0 && !activeRecipe) {
    return (
      <div className="py-8 text-center" style={{ color: 'var(--muted-foreground)' }}>
        No ingredients found. Search a dish to extract ingredients.
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      {/* Header info */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs sm:text-sm" style={{ color: 'var(--muted-foreground)' }}>
          Showing matched live stock items & AI recommended alternatives
        </p>
      </div>

      {/* Grid of ingredients */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ingredientsList.map((ing) => {
          const product = ing.matched_products?.[0];
          const variant = product?.variants?.[0];
          const isMatch = ing.status === 'MATCHED';
          const isAlternative = ing.status === 'ALTERNATIVE_RECOMMENDED';
          const isOutOfStock = ing.status === 'OUT_OF_STOCK_NO_ALTERNATIVES' || (variant && variant.available_quantity <= 0);

          const inCart = variant ? isInCart(variant.variant_id) : false;
          const qty = variant ? getQty(variant.variant_id) : 0;

          return (
            <div
              key={ing.ingredient_id}
              className="rounded-2xl overflow-hidden flex flex-col p-4 transition-all duration-200"
              style={{
                background: 'var(--card)',
                border: `1px solid ${inCart ? 'var(--primary)' : 'var(--border)'}`,
                opacity: isOutOfStock ? 0.6 : 1,
              }}
            >
              {/* Top tag */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-md" style={{
                  background: isMatch ? 'var(--secondary)' : isAlternative ? '#fef3c7' : '#fee2e2',
                  color: isMatch ? 'var(--primary)' : isAlternative ? '#b45309' : '#991b1b',
                }}>
                  {isMatch ? 'In Stock' : isAlternative ? 'AI Alternative' : 'Out of Stock'}
                </span>
                {inCart && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'var(--primary)', color: 'white' }}>
                    In cart ({qty})
                  </span>
                )}
              </div>

              {/* Ingredient Name */}
              <div className="mb-2">
                <h4 className="text-sm font-semibold leading-snug" style={{ color: 'var(--foreground)' }}>
                  {ing.canonical_name || ing.raw_name}
                </h4>
                <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                  {product ? `${product.brand} · ${product.product_name}` : 'Raw recipe ingredient'}
                </p>
              </div>

              {/* Variant info & add button */}
              <div className="mt-auto pt-3 flex items-center justify-between border-t" style={{ borderColor: 'var(--border)' }}>
                <div>
                  <span className="font-bold text-base" style={{ color: 'var(--foreground)' }}>
                    ₹{variant?.price || '29'}
                  </span>
                  <span className="text-xs ml-1" style={{ color: 'var(--muted-foreground)' }}>
                    / {variant ? `${variant.size} ${variant.size_unit}` : 'pack'}
                  </span>
                </div>

                {variant && !isOutOfStock && (
                  <button
                    onClick={() => addToCart(variant.variant_id)}
                    disabled={loading}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                    style={{
                      background: inCart ? 'var(--secondary)' : 'var(--primary)',
                      color: inCart ? 'var(--primary)' : 'var(--primary-foreground)',
                      border: inCart ? '1px solid var(--primary)' : '1px solid transparent',
                    }}
                  >
                    {inCart ? '+ Add more' : '+ Add to cart'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
