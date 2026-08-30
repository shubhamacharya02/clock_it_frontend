const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

// Token Management
export function getStoredToken(): string | null {
  return localStorage.getItem('clock_it_token');
}

export function setStoredToken(token: string): void {
  localStorage.setItem('clock_it_token', token);
}

export function removeStoredToken(): void {
  localStorage.removeItem('clock_it_token');
}

// Interfaces matching backend Pydantic schemas
export interface UserResponse {
  id: string;
  email: string;
  full_name?: string | null;
  is_active: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface RecipeIngredientResponse {
  id: string;
  raw_name: string;
  canonical_name: string;
  quantity?: number | null;
  unit?: string | null;
  confidence: number;
  requires_confirmation: boolean;
  is_user_modified: boolean;
}

export interface RecipeResponse {
  id: string;
  user_id: string;
  title: string;
  source_type: 'IMAGE' | 'TEXT' | 'URL' | 'YOUTUBE_VIDEO';
  source_url?: string | null;
  storage_path?: string | null;
  status: 'PENDING' | 'EXTRACTED' | 'FAILED';
  ingredients: RecipeIngredientResponse[];
  created_at: string;
  updated_at: string;
}

export interface VariantMatchResponse {
  variant_id: string;
  sku: string;
  size: number;
  size_unit: string;
  price: number;
  available_quantity: number;
  is_alternative: boolean;
  alternative_reason?: string | null;
}

export interface ProductMatchResponse {
  product_id: string;
  product_name: string;
  brand: string;
  category: string;
  description?: string | null;
  variants: VariantMatchResponse[];
}

export interface IngredientProductMatchResponse {
  ingredient_id: string;
  raw_name: string;
  canonical_name: string;
  status: 'MATCHED' | 'OUT_OF_STOCK_NO_ALTERNATIVES' | 'ALTERNATIVE_RECOMMENDED';
  requires_confirmation: boolean;
  matched_products: ProductMatchResponse[];
}

export interface RecipeProductDiscoveryResponse {
  recipe_id: string;
  ingredients: IngredientProductMatchResponse[];
}

export interface CartItemResponse {
  id: string;
  cart_id: string;
  variant_id: string;
  sku: string;
  product_name: string;
  brand: string;
  size: number;
  size_unit: string;
  unit_price: number;
  quantity: number;
  line_subtotal: number;
  available_quantity: number;
  created_at: string;
  updated_at: string;
}

export interface CartResponse {
  id: string;
  user_id: string;
  status: string;
  items: CartItemResponse[];
  grand_total: number;
  created_at: string;
  updated_at: string;
}

export interface OrderItemResponse {
  id: string;
  order_id: string;
  variant_id: string;
  product_name_snapshot: string;
  brand_snapshot: string;
  size_snapshot: number;
  unit_snapshot: string;
  unit_price_snapshot: number;
  quantity: number;
  line_total: number;
}

export interface OrderResponse {
  id: string;
  user_id: string;
  order_number: string;
  total_amount: number;
  status: string;
  items: OrderItemResponse[];
  created_at: string;
  updated_at: string;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.error?.message || data?.detail || `HTTP Error ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  // Auth
  signup: (email: string, password: string, full_name?: string) =>
    request<UserResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name }),
    }),

  login: async (email: string, password: string) => {
    const res = await request<TokenResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.access_token) {
      setStoredToken(res.access_token);
    }
    return res;
  },

  getMe: () => {
    const token = getStoredToken();
    if (!token) return Promise.reject(new Error('No auth token'));
    return request<UserResponse>('/auth/me');
  },

  // Recipes (GCP Vertex AI & Ingestion)
  processImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request<RecipeResponse>('/recipes/process-image', {
      method: 'POST',
      body: formData,
    });
  },

  processText: (title: string, text: string) =>
    request<RecipeResponse>('/recipes/process-text', {
      method: 'POST',
      body: JSON.stringify({ title, text }),
    }),

  processUrl: (url: string) =>
    request<RecipeResponse>('/recipes/process-url', {
      method: 'POST',
      body: JSON.stringify({ url }),
    }),

  processVideo: (video_url: string) =>
    request<RecipeResponse>('/recipes/process-video', {
      method: 'POST',
      body: JSON.stringify({ video_url }),
    }),

  getRecipe: (recipeId: string) =>
    request<RecipeResponse>(`/recipes/${recipeId}`),

  updateRecipeIngredients: (recipeId: string, ingredients: Partial<RecipeIngredientResponse>[]) =>
    request<RecipeResponse>(`/recipes/${recipeId}/ingredients`, {
      method: 'PATCH',
      body: JSON.stringify({ ingredients }),
    }),

  // Products
  discoverRecipeProducts: (recipeId: string) =>
    request<RecipeProductDiscoveryResponse>(`/recipes/${recipeId}/products`, {
      method: 'POST',
    }),

  getProductVariant: (variantId: string) =>
    request<ProductMatchResponse>(`/products/${variantId}`),

  // Cart
  getCart: async () => {
    const token = getStoredToken();
    if (!token) {
      return { id: '', user_id: '', status: 'ACTIVE', items: [], grand_total: 0, created_at: '', updated_at: '' } as CartResponse;
    }
    return request<CartResponse>('/cart');
  },

  addCartItem: (variantId: string, quantity: number = 1) =>
    request<CartResponse>('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ variant_id: variantId, quantity }),
    }),

  updateCartItem: (itemId: string, quantity: number) =>
    request<CartResponse>(`/cart/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    }),

  deleteCartItem: (itemId: string) =>
    request<CartResponse>(`/cart/items/${itemId}`, {
      method: 'DELETE',
    }),

  // Orders
  checkoutCart: () =>
    request<OrderResponse>('/orders', {
      method: 'POST',
    }),

  getOrder: (orderId: string) => request<OrderResponse>(`/orders/${orderId}`),

  listOrders: () => request<OrderResponse[]>('/orders'),
};
