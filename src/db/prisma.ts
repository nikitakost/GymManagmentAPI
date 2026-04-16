import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

// 1. Створюємо адаптер, вказуючи шлях до нашої бази
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});

// 2. Передаємо цей адаптер у PrismaClient
const prisma = new PrismaClient({ adapter });

export default prisma;