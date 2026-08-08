/**
 * Menu Data Manager
 * Uses LocalStorage to persist menu items
 */

const STORAGE_KEY = 'akc_menu_v1';

// Default demo menu items
const DEFAULT_MENU = [
  {
    id: 'm1',
    name: 'Bibimbap',
    description: 'Mixed rice bowl with seasoned vegetables, beef, fried egg, and gochujang chili paste.',
    price: 14.50,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1553163147-6221e66edfc4?w=600&h=400&fit=crop'
  },
  {
    id: 'm2',
    name: 'Kimchi Jjigae',
    description: 'Spicy kimchi stew with tender pork belly, tofu, and scallions served with rice.',
    price: 13.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1583224964978-2257b96070d3?w=600&h=400&fit=crop'
  },
  {
    id: 'm3',
    name: 'Korean Fried Chicken',
    description: 'Crispy twice-fried chicken glazed with sweet & spicy yangnyeom sauce.',
    price: 16.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop'
  },
  {
    id: 'm4',
    name: 'Japchae',
    description: 'Stir-fried sweet potato glass noodles with vegetables, beef, and sesame oil.',
    price: 12.50,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&h=400&fit=crop'
  },
  {
    id: 'm5',
    name: 'Haemul Pajeon',
    description: 'Crispy Korean seafood scallion pancake with shrimp, squid, and spring onions.',
    price: 11.00,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&h=400&fit=crop'
  },
  {
    id: 'm6',
    name: 'Tteokbokki',
    description: 'Chewy rice cakes simmered in a sweet and spicy gochujang-based sauce.',
    price: 10.00,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1635368373860-038445a6c7e7?w=600&h=400&fit=crop'
  },
  {
    id: 'm7',
    name: 'Mandu (Dumplings)',
    description: 'Hand-folded Korean dumplings stuffed with pork, beef, and vegetables. Steamed or fried.',
    price: 9.50,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&h=400&fit=crop'
  },
  {
    id: 'm8',
    name: 'Samgyetang',
    description: 'Traditional ginseng chicken soup with glutinous rice, jujubes, and medicinal herbs.',
    price: 18.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=400&fit=crop'
  },
  {
    id: 'm9',
    name: 'Hotteok',
    description: 'Sweet Korean pancake filled with brown sugar, cinnamon, and chopped nuts.',
    price: 7.50,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1600490256735-428e6e319297?w=600&h=400&fit=crop'
  },
  {
    id: 'm10',
    name: 'Bingsu',
    description: 'Shaved milk ice topped with red bean, mochi, fresh fruit, and condensed milk.',
    price: 8.50,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1516559828984-fb3b99548b21?w=600&h=400&fit=crop'
  },
  {
    id: 'm11',
    name: 'Soju',
    description: 'Korean distilled rice liquor, 20% ABV. Clean and crisp finish.',
    price: 6.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1626202384366-c2f2578127dc?w=600&h=400&fit=crop'
  },
  {
    id: 'm12',
    name: 'Makgeolli',
    description: 'Traditional Korean rice wine. Milky, lightly sweet, and slightly effervescent.',
    price: 7.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1563223371-234ede2d1d60?w=600&h=400&fit=crop'
  }
];

function getMenuItems() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.warn('Failed to load menu from storage:', e);
  }
  return [...DEFAULT_MENU];
}

function saveMenuItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function addMenuItem(item) {
  const items = getMenuItems();
  const newItem = {
    ...item,
    id: 'm' + Date.now()
  };
  items.push(newItem);
  saveMenuItems(items);
  return newItem;
}

function updateMenuItem(id, updates) {
  const items = getMenuItems();
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates };
  saveMenuItems(items);
  return items[idx];
}

function deleteMenuItem(id) {
  const items = getMenuItems();
  const filtered = items.filter(i => i.id !== id);
  saveMenuItems(filtered);
  return filtered.length !== items.length;
}

function resetToDefaults() {
  saveMenuItems([...DEFAULT_MENU]);
}

function getCategories() {
  return [
    { key: 'all', label: 'All' },
    { key: 'starters', label: 'Starters' },
    { key: 'mains', label: 'Main Dishes' },
    { key: 'desserts', label: 'Desserts' },
    { key: 'drinks', label: 'Drinks' }
  ];
}

// Auto-init if empty
(function init() {
  const items = getMenuItems();
  if (!items || items.length === 0) {
    resetToDefaults();
  }
})();
