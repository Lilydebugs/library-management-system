import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('RBAC & Booking Conflicts (e2e)', () => {
  let app: INestApplication;
  let jwtService: JwtService;

  const mockPrisma = {
    $connect: jest.fn(),
    book: { findMany: jest.fn().mockResolvedValue([]), create: jest.fn().mockResolvedValue({ id: 1, title: 'Test' }) },
    booking: { findFirst: jest.fn().mockResolvedValue({ id: 99 }) },
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    jwtService = moduleRef.get(JwtService);
  });

  afterAll(async () => {
    await app.close();
  });

  it('blocks PATRON from creating a book (403 Forbidden)', () => {
    const patronToken = jwtService.sign({ sub: 2, email: 'patron@library.com', role: 'PATRON' });
    return request(app.getHttpServer())
      .post('/books')
      .set('Authorization', Bearer ${patronToken})
      .send({ title: 'Book', author: 'Author', isbn: '123', totalCopies: 1, genreId: 1 })
      .expect(403);
  });

  it('allows ADMIN to create a book (201 Created)', () => {
    const adminToken = jwtService.sign({ sub: 1, email: 'admin@library.com', role: 'ADMIN' });
    return request(app.getHttpServer())
      .post('/books')
      .set('Authorization', Bearer ${adminToken})
      .send({ title: 'Book', author: 'Author', isbn: '123', totalCopies: 1, genreId: 1 })
      .expect(201);
  });

  it('returns 409 Conflict when space booking overlaps', () => {
    const patronToken = jwtService.sign({ sub: 2, email: 'patron@library.com', role: 'PATRON' });
    return request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', Bearer ${patronToken})
      .send({ spaceId: 1, date: '2026-12-20', startTime: '10:00', endTime: '11:00' })
      .expect(409);
  });
});
