import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Books & Auth (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let adminToken: string;
  let patronToken: string;
  let genreId: number;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    prisma = app.get(PrismaService);
    const genre = await prisma.genre.findFirst();
    genreId = genre!.id;

    const adminRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@library.com', password: 'password123' });
    adminToken = adminRes.body.access_token;

    const patronRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'patron@library.com', password: 'password123' });
    patronToken = patronRes.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /books returns catalog', async () => {
    const res = await request(app.getHttpServer()).get('/books').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /books blocks non-admin users (403)', async () => {
    await request(app.getHttpServer())
      .post('/books')
      .set('Authorization', 'Bearer ' + patronToken)
      .send({ title: 'Test', author: 'Test', isbn: '000', totalCopies: 1, genreId })
      .expect(403);
  });

  it('POST /books allows admin to create and delete a book', async () => {
    const created = await request(app.getHttpServer())
      .post('/books')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        title: 'E2E Test Book',
        author: 'E2E Author',
        isbn: '978-0000000999',
        totalCopies: 3,
        genreId,
      })
      .expect(201);

    await request(app.getHttpServer())
      .delete('/books/' + created.body.id)
      .set('Authorization', 'Bearer ' + adminToken)
      .expect(200);
  });
});