import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@library.com' },
    update: {},
    create: { email: 'admin@library.com', name: 'Admin Librarian', password: hash, role: Role.ADMIN },
  });

  const patron = await prisma.user.upsert({
    where: { email: 'patron@library.com' },
    update: {},
    create: { email: 'patron@library.com', name: 'Lily Mwangi', password: hash, role: Role.PATRON },
  });

  const sciFi = await prisma.genre.upsert({ where: { name: 'Sci-Fi' }, update: {}, create: { name: 'Sci-Fi' } });
  const tech = await prisma.genre.upsert({ where: { name: 'Computing' }, update: {}, create: { name: 'Computing' } });
  const business = await prisma.genre.upsert({ where: { name: 'Business' }, update: {}, create: { name: 'Business' } });

  const b1 = await prisma.book.upsert({
    where: { isbn: '978-0132350884' },
    update: {},
    create: { title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', description: 'A handbook of agile software craftsmanship.', availableCopies: 3, totalCopies: 3, genreId: tech.id },
  });

  await prisma.book.upsert({
    where: { isbn: '978-0441172719' },
    update: {},
    create: { title: 'Dune', author: 'Frank Herbert', isbn: '978-0441172719', description: 'Epic science fiction saga set on the desert planet Arrakis.', availableCopies: 2, totalCopies: 2, genreId: sciFi.id },
  });

  await prisma.book.upsert({
    where: { isbn: '978-0307887894' },
    update: {},
    create: { title: 'The Lean Startup', author: 'Eric Ries', isbn: '978-0307887894', description: 'How today’s entrepreneurs use continuous innovation.', availableCopies: 4, totalCopies: 4, genreId: business.id },
  });

  await prisma.space.upsert({
    where: { name: 'Quiet Study Pod A' },
    update: {},
    create: { name: 'Quiet Study Pod A', capacity: 2, description: 'Soundproof booth with power outlets' },
  });

  await prisma.space.upsert({
    where: { name: 'Collaboration Room 101' },
    update: {},
    create: { name: 'Collaboration Room 101', capacity: 8, description: 'Whiteboard + smart display' },
  });

  await prisma.review.upsert({
    where: { userId_bookId: { userId: patron.id, bookId: b1.id } },
    update: {},
    create: { userId: patron.id, bookId: b1.id, rating: 5, comment: 'Essential reading for writing maintainable TypeScript.' },
  });

  console.log('SEED_COMPLETE');
}

main().finally(() => prisma.$disconnect());
