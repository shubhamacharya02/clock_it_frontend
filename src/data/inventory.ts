export interface InventoryItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  inStock: boolean;
}

export const inventory: InventoryItem[] = [
  { id: 'i1', name: 'Basmati Rice', price: 89, unit: '1 kg', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop&auto=format', category: 'grains', inStock: true },
  { id: 'i2', name: 'Yellow Onions', price: 35, unit: '500 g', image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&h=200&fit=crop&auto=format', category: 'vegetables', inStock: true },
  { id: 'i3', name: 'Fresh Tomatoes', price: 40, unit: '500 g', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&h=200&fit=crop&auto=format', category: 'vegetables', inStock: true },
  { id: 'i4', name: 'Garlic', price: 28, unit: '100 g', image: 'https://images.unsplash.com/photo-1615477777903-7a85e6e0e3b2?w=200&h=200&fit=crop&auto=format', category: 'vegetables', inStock: true },
  { id: 'i5', name: 'Fresh Ginger', price: 22, unit: '100 g', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=200&h=200&fit=crop&auto=format', category: 'vegetables', inStock: true },
  { id: 'i6', name: 'Chicken (Curry cut)', price: 259, unit: '500 g', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d11d36?w=200&h=200&fit=crop&auto=format', category: 'meat', inStock: true },
  { id: 'i7', name: 'Cumin Seeds', price: 45, unit: '100 g', image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=200&h=200&fit=crop&auto=format', category: 'spices', inStock: true },
  { id: 'i8', name: 'Turmeric Powder', price: 38, unit: '100 g', image: 'https://images.unsplash.com/photo-1615485291234-9d694218aeb3?w=200&h=200&fit=crop&auto=format', category: 'spices', inStock: true },
  { id: 'i9', name: 'Garam Masala', price: 55, unit: '100 g', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop&auto=format', category: 'spices', inStock: true },
  { id: 'i10', name: 'Yogurt (Full fat)', price: 49, unit: '400 g', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop&auto=format', category: 'dairy', inStock: true },
  { id: 'i11', name: 'Butter', price: 58, unit: '100 g', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&h=200&fit=crop&auto=format', category: 'dairy', inStock: true },
  { id: 'i12', name: 'Fresh Cream', price: 72, unit: '200 ml', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&h=200&fit=crop&auto=format', category: 'dairy', inStock: false },
  { id: 'i13', name: 'Paneer', price: 95, unit: '200 g', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop&auto=format', category: 'dairy', inStock: true },
  { id: 'i14', name: 'Lemon', price: 18, unit: '4 pcs', image: 'https://images.unsplash.com/photo-1582476977752-d1e8ea98ef95?w=200&h=200&fit=crop&auto=format', category: 'fruits', inStock: true },
  { id: 'i15', name: 'Coriander Leaves', price: 15, unit: '1 bunch', image: 'https://images.unsplash.com/photo-1578020190125-f4f7c18bc9cb?w=200&h=200&fit=crop&auto=format', category: 'herbs', inStock: true },
  { id: 'i16', name: 'Red Chilli Powder', price: 42, unit: '100 g', image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=200&h=200&fit=crop&auto=format', category: 'spices', inStock: true },
  { id: 'i17', name: 'Sunflower Oil', price: 145, unit: '1 L', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop&auto=format', category: 'oils', inStock: true },
  { id: 'i18', name: 'Salt', price: 20, unit: '1 kg', image: 'https://images.unsplash.com/photo-1506368083636-6defb67639a2?w=200&h=200&fit=crop&auto=format', category: 'pantry', inStock: true },
  { id: 'i19', name: 'Pasta (Penne)', price: 65, unit: '500 g', image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=200&h=200&fit=crop&auto=format', category: 'grains', inStock: true },
  { id: 'i20', name: 'Eggs', price: 72, unit: '6 pcs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&h=200&fit=crop&auto=format', category: 'dairy', inStock: true },
];

export const RECIPE_INGREDIENTS: Record<string, string[]> = {
  default: ['i1','i2','i3','i4','i5','i8','i9','i16','i17','i18'],
  chicken: ['i6','i2','i3','i4','i5','i8','i9','i7','i16','i10','i17','i18','i15'],
  biryani: ['i1','i6','i2','i3','i4','i5','i7','i8','i9','i10','i11','i14','i15','i16','i17','i18'],
  paneer: ['i13','i2','i3','i4','i5','i8','i9','i16','i10','i11','i17','i18','i15'],
  pasta: ['i19','i3','i4','i11','i18','i17','i15'],
  egg: ['i20','i2','i14','i18','i17','i15'],
};

export function getIngredientsForDish(dish: string): InventoryItem[] {
  const lower = dish.toLowerCase();
  let key = 'default';
  if (lower.includes('chicken') || lower.includes('murgh')) key = 'chicken';
  else if (lower.includes('biryani')) key = 'biryani';
  else if (lower.includes('paneer') || lower.includes('palak') || lower.includes('mutter')) key = 'paneer';
  else if (lower.includes('pasta') || lower.includes('spaghetti')) key = 'pasta';
  else if (lower.includes('egg') || lower.includes('omelette') || lower.includes('omelet')) key = 'egg';
  const ids = RECIPE_INGREDIENTS[key];
  return ids.map(id => inventory.find(i => i.id === id)!).filter(Boolean);
}

export const MOCK_RECIPES: Record<string, { steps: string[]; time: string; serves: string; difficulty: string }> = {
  default: {
    time: '30–40 mins', serves: '2–3', difficulty: 'Easy',
    steps: [
      'Heat oil in a heavy-bottomed pan over medium heat. Once shimmering, add cumin seeds and let them splutter for 30 seconds.',
      'Add finely sliced onions and cook, stirring occasionally, until they turn a deep golden brown — about 12–15 minutes. Don\'t rush this step.',
      'Stir in ginger-garlic paste and cook for 2 minutes until the raw smell disappears.',
      'Add the chopped tomatoes and cook until they completely break down and oil begins to separate from the masala.',
      'Season with turmeric, red chilli powder, garam masala, and salt. Stir well to coat everything evenly.',
      'Add your main ingredient, mix to coat with the masala, and cook covered on low heat until done.',
      'Finish with fresh coriander and a squeeze of lemon. Serve hot.',
    ]
  },
  chicken: {
    time: '45–55 mins', serves: '3–4', difficulty: 'Medium',
    steps: [
      'Marinate chicken pieces with yogurt, half the spices, and a pinch of salt for at least 20 minutes — longer if you have time.',
      'Heat oil in a kadai over high heat. Sear the chicken in batches until golden on all sides. Set aside.',
      'In the same pan, reduce heat to medium. Add whole spices — bay leaf, cardamom, cloves — and let them bloom for 30 seconds.',
      'Add onions and cook until deeply caramelized, about 15 minutes. Add ginger-garlic paste and cook 2 minutes more.',
      'Add tomato puree and cook until oil separates. Add remaining dry spices and stir well.',
      'Return chicken to the pan. Add a splash of water, cover, and simmer on low heat for 20–25 minutes until cooked through.',
      'Stir in a spoonful of butter, garnish with chopped coriander, and serve with rice or naan.',
    ]
  },
  biryani: {
    time: '1 hr 20 mins', serves: '4–5', difficulty: 'Advanced',
    steps: [
      'Wash and soak basmati rice for 30 minutes. Drain and par-boil in salted water with whole spices until 70% cooked. Drain and set aside.',
      'Marinate protein with yogurt, all dry spices, fried onions, mint, and saffron milk. Rest for at least 30 minutes.',
      'Heat ghee in a heavy pot. Layer marinated protein at the bottom.',
      'Spread the par-boiled rice evenly over the protein layer. Drizzle with saffron milk, ghee, and fried onions.',
      'Seal the pot tightly with foil or dough, then the lid. Cook on high heat for 5 minutes.',
      'Reduce to the lowest possible heat and dum cook for 25–30 minutes. Do not lift the lid.',
      'Open at the table for the full aromatic effect. Gently fold from the bottom to mix layers. Serve with raita.',
    ]
  },
  paneer: {
    time: '25–35 mins', serves: '2–3', difficulty: 'Easy',
    steps: [
      'Lightly pan-fry paneer cubes in a teaspoon of butter until golden on both sides. Set aside.',
      'In the same pan, heat oil and add cumin seeds. Once they splutter, add finely chopped onions.',
      'Cook onions until translucent, then add ginger-garlic paste. Stir for 90 seconds.',
      'Add blended tomatoes and cook until the mixture thickens and oil separates.',
      'Season with turmeric, red chilli, coriander powder, and garam masala.',
      'Add the paneer and gently fold in. Pour in a splash of water to adjust consistency.',
      'Finish with a drizzle of fresh cream and torn coriander leaves. Serve immediately.',
    ]
  },
  pasta: {
    time: '20–25 mins', serves: '2', difficulty: 'Easy',
    steps: [
      'Bring a large pot of well-salted water to a rolling boil. Cook pasta until al dente per package instructions.',
      'While pasta cooks, heat olive oil or butter in a wide pan. Add minced garlic and cook gently until fragrant — not brown.',
      'Add cherry tomatoes or crushed tomatoes and cook until they burst and concentrate, about 8 minutes.',
      'Season with salt, black pepper, and a pinch of chilli flakes if you like heat.',
      'Reserve a cup of pasta water before draining. Add pasta to the sauce.',
      'Toss vigorously, adding pasta water a splash at a time until the sauce coats every piece silkily.',
      'Top with fresh basil and parmesan if desired. Serve immediately.',
    ]
  },
  egg: {
    time: '10–15 mins', serves: '1–2', difficulty: 'Easy',
    steps: [
      'Crack eggs into a bowl, season with salt and pepper, and whisk until completely combined and slightly frothy.',
      'Heat a non-stick pan over medium-low heat. Add butter and let it melt without browning.',
      'Pour in the egg mixture. Let it sit undisturbed for 20 seconds until edges just begin to set.',
      'Using a spatula, gently push cooked egg from edges toward center. Tilt the pan to let uncooked egg flow out.',
      'When eggs are mostly set but still slightly glossy on top, fold in half or roll and slide onto a warm plate.',
      'Garnish with fresh herbs, a squeeze of lemon, and serve at once.',
    ]
  },
};

export function getRecipeForDish(dish: string) {
  const lower = dish.toLowerCase();
  if (lower.includes('biryani')) return { name: dish, ...MOCK_RECIPES.biryani };
  if (lower.includes('chicken') || lower.includes('murgh')) return { name: dish, ...MOCK_RECIPES.chicken };
  if (lower.includes('paneer') || lower.includes('palak')) return { name: dish, ...MOCK_RECIPES.paneer };
  if (lower.includes('pasta') || lower.includes('spaghetti')) return { name: dish, ...MOCK_RECIPES.pasta };
  if (lower.includes('egg') || lower.includes('omelette')) return { name: dish, ...MOCK_RECIPES.egg };
  return { name: dish, ...MOCK_RECIPES.default };
}
