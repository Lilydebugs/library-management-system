import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  findAll(search?: string, genreId?: number) {
    return this.prisma.book.findMany({
      where: {
        AND: [
          search ? { OR: [{ title: { contains: search, mode: 'insensitive' } }, { author: { contains: search, mode: 'insensitive' } }] } : {},
          genreId ? { genreId: Number(genreId) } : {},
        ],
      },
      include: { genre: true, reviews: true },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true, reviews: { include: { user: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' } } },
    });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  create(dto: CreateBookDto) {
    return this.prisma.book.create({
      data: { ...dto, availableCopies: dto.totalCopies },
    });
  }

  remove(id: number) {
    return this.prisma.book.delete({ where: { id } });
  }
}
