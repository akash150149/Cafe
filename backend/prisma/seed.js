/**
 * Prisma Database Seed Script
 * Seeds default admin user, restaurant tables, and sample menu items
 * Run with: npx prisma db seed
 */

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Silver-Dragon Café database...');

  // ── Seed Admin User ──────────────────────────────────────
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@silverdragon.com' },
    update: {},
    create: {
      email: 'admin@silverdragon.com',
      password: hashedPassword,
    },
  });
  console.log(`✅ Admin created: ${admin.email}`);

  // ── Seed Restaurant Tables ────────────────────────────────
  const tables = [
    { tableNumber: 1, capacity: 2 },
    { tableNumber: 2, capacity: 2 },
    { tableNumber: 3, capacity: 4 },
    { tableNumber: 4, capacity: 4 },
    { tableNumber: 5, capacity: 4 },
    { tableNumber: 6, capacity: 6 },
    { tableNumber: 7, capacity: 6 },
    { tableNumber: 8, capacity: 8 },
    { tableNumber: 9, capacity: 8 },
    { tableNumber: 10, capacity: 10 },
  ];

  for (const table of tables) {
    await prisma.table.upsert({
      where: { tableNumber: table.tableNumber },
      update: {},
      create: table,
    });
  }
  console.log(`✅ ${tables.length} restaurant tables seeded`);

  // ── Seed Menu Items ───────────────────────────────────────
  const menuItems = [
    // Breakfast
    { name: 'Butter Croissant', price: 120, category: 'Breakfast' },
    { name: 'Eggs Benedict', price: 220, category: 'Breakfast' },
    { name: 'Avocado Toast', price: 180, category: 'Breakfast' },
    { name: 'French Toast', price: 160, category: 'Breakfast' },
    { name: 'Full English Breakfast', price: 280, category: 'Breakfast' },
    // Mains
    { name: 'Grilled Chicken Sandwich', price: 280, category: 'Mains' },
    { name: 'Margherita Pizza', price: 320, category: 'Mains' },
    { name: 'Pasta Arrabbiata', price: 260, category: 'Mains' },
    { name: 'Dragon Burger', price: 350, category: 'Mains' },
    { name: 'Caesar Salad', price: 220, category: 'Mains' },
    { name: 'Mushroom Risotto', price: 290, category: 'Mains' },
    // Desserts
    { name: 'Chocolate Lava Cake', price: 160, category: 'Desserts' },
    { name: 'Cheesecake Slice', price: 140, category: 'Desserts' },
    { name: 'Tiramisu', price: 150, category: 'Desserts' },
    { name: 'Brownie Sundae', price: 170, category: 'Desserts' },
    // Drinks
    { name: 'Cold Brew Coffee', price: 120, category: 'Drinks' },
    { name: 'Mango Smoothie', price: 130, category: 'Drinks' },
    { name: 'Masala Chai', price: 60, category: 'Drinks' },
    { name: 'Fresh Lime Soda', price: 80, category: 'Drinks' },
    { name: 'Hot Chocolate', price: 110, category: 'Drinks' },
  ];

  await prisma.menuItem.createMany({
    data: menuItems,
    skipDuplicates: true,
  });
  console.log(`✅ ${menuItems.length} menu items seeded`);

  console.log('🎉 Seeding complete!');
}

main()
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
