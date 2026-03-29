/**
 * Menu Page
 * Displays all menu items with category filter tabs.
 * Items are loaded from a static dataset (replaceable with API later).
 */

import { useState } from 'react';

const CATEGORIES = ['All', 'Breakfast', 'Mains', 'Desserts', 'Drinks'];

// Static menu data — replace with API fetch when ready
const MENU_ITEMS = [
  // Breakfast
  { id: 1, name: 'Butter Croissant', price: 120, category: 'Breakfast', emoji: '🥐', desc: 'Flaky, buttery croissant baked fresh every morning.' },
  { id: 2, name: 'Eggs Benedict', price: 220, category: 'Breakfast', emoji: '🍳', desc: 'Poached eggs on English muffin with hollandaise sauce.' },
  { id: 3, name: 'Avocado Toast', price: 180, category: 'Breakfast', emoji: '🥑', desc: 'Smashed avocado on sourdough with chilli flakes.' },
  { id: 4, name: 'French Toast', price: 160, category: 'Breakfast', emoji: '🍞', desc: 'Golden-fried brioche with maple syrup and berries.' },
  { id: 5, name: 'Full English Breakfast', price: 280, category: 'Breakfast', emoji: '🍽️', desc: 'Eggs, bacon, sausage, beans, toast — the works.' },
  // Mains
  { id: 6, name: 'Grilled Chicken Sandwich', price: 280, category: 'Mains', emoji: '🥪', desc: 'Tender grilled chicken with chipotle mayo and greens.' },
  { id: 7, name: 'Margherita Pizza', price: 320, category: 'Mains', emoji: '🍕', desc: 'Classic tomato-mozzarella pizza with fresh basil.' },
  { id: 8, name: 'Pasta Arrabbiata', price: 260, category: 'Mains', emoji: '🍝', desc: 'Penne in spicy tomato sauce with garlic and parsley.' },
  { id: 9, name: 'Dragon Burger', price: 350, category: 'Mains', emoji: '🍔', desc: 'Our signature double-patty burger with secret sauce.' },
  { id: 10, name: 'Caesar Salad', price: 220, category: 'Mains', emoji: '🥗', desc: 'Crisp romaine, croutons, parmesan, and Caesar dressing.' },
  { id: 11, name: 'Mushroom Risotto', price: 290, category: 'Mains', emoji: '🍚', desc: 'Creamy arborio rice with wild mushrooms and parmesan.' },
  // Desserts
  { id: 12, name: 'Chocolate Lava Cake', price: 160, category: 'Desserts', emoji: '🍫', desc: 'Warm chocolate cake with molten centre. Served with ice cream.' },
  { id: 13, name: 'Cheesecake Slice', price: 140, category: 'Desserts', emoji: '🍰', desc: 'New York-style baked cheesecake with berry compote.' },
  { id: 14, name: 'Tiramisu', price: 150, category: 'Desserts', emoji: '☕', desc: 'Classic Italian dessert with espresso-soaked ladyfingers.' },
  { id: 15, name: 'Brownie Sundae', price: 170, category: 'Desserts', emoji: '🍨', desc: 'Warm fudge brownie topped with vanilla ice cream and sauce.' },
  // Drinks
  { id: 16, name: 'Cold Brew Coffee', price: 120, category: 'Drinks', emoji: '🧋', desc: 'Slow-steeped cold brew. Smooth, strong, refreshing.' },
  { id: 17, name: 'Mango Smoothie', price: 130, category: 'Drinks', emoji: '🥭', desc: 'Fresh Alphonso mango blended with yoghurt and honey.' },
  { id: 18, name: 'Masala Chai', price: 60, category: 'Drinks', emoji: '🍵', desc: 'Aromatic tea with cardamom, ginger, and cinnamon.' },
  { id: 19, name: 'Fresh Lime Soda', price: 80, category: 'Drinks', emoji: '🍋', desc: 'Zesty fresh lime with soda — sweet or salted.' },
  { id: 20, name: 'Hot Chocolate', price: 110, category: 'Drinks', emoji: '🍫', desc: 'Rich Belgian cocoa with whipped cream and marshmallows.' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="page-enter" style={{ paddingTop: '5rem' }}>
      <div className="section-padding">
        <div className="container-max">

          {/* ── Page Header ──────────────────────────── */}
          <div className="text-center mb-12">
            <p className="section-subtitle">Explore Our Offerings</p>
            <h1 className="section-title">Our Menu</h1>
            <div className="gold-divider mx-auto mb-4" />
            <p style={{ color: 'var(--color-text-muted)' }}>
              Crafted with fresh ingredients and passion. Something for every craving.
            </p>
          </div>

          {/* ── Category Filter Tabs ─────────────────── */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`menu-filter-${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: activeCategory === cat
                    ? 'linear-gradient(135deg, #c8860a, #f0a830)'
                    : 'var(--color-surface)',
                  color: activeCategory === cat ? '#fff' : 'var(--color-text-muted)',
                  border: activeCategory === cat
                    ? '1px solid transparent'
                    : '1px solid var(--color-border)',
                  transform: activeCategory === cat ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ── Menu Grid ────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <div key={item.id} className="card p-5 flex flex-col">
                {/* Emoji Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
                  style={{ background: 'rgba(200,134,10,0.08)', border: '1px solid rgba(200,134,10,0.15)' }}
                >
                  {item.emoji}
                </div>

                {/* Category Badge */}
                <span
                  className="text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {item.category}
                </span>

                {/* Name */}
                <h3
                  className="font-semibold text-base mb-2"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--color-text-muted)' }}>
                  {item.desc}
                </p>

                {/* Price */}
                <div className="mt-4 flex items-center justify-between">
                  <span
                    className="text-lg font-bold"
                    style={{ color: 'var(--color-primary-light)', fontFamily: 'var(--font-heading)' }}
                  >
                    ₹{item.price}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{ background: 'rgba(200,134,10,0.1)', color: 'var(--color-primary)' }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ── Empty State ───────────────────────────── */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🍽️</p>
              <p style={{ color: 'var(--color-text-muted)' }}>No items in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
