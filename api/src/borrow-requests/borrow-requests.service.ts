import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowStatus } from '@prisma/client';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  calculateOverdueFine(dueDate: Date | null, returnDate: Date, dailyRate = 50): number {
    if (!dueDate) return 0;
    const msPerDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.ceil((returnDate.getTime() - new Date(dueDate).getTime()) / msPerDay);
    return diffDays > 0 ? diffDays * dailyRate : 0;
  }

  async requestBorrow(userId: number, bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book || book.availableCopies < 1) throw new BadRequestException('Book unavailable');
    return this.prisma.borrowRequest.create({ data: { userId, bookId, status: BorrowStatus.REQUESTED } });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({ include: { user: { select: { id: true, name: true, email: true } }, book: true }, orderBy: { id: 'desc' } });
  }

  findMy(userId: number) {
    return this.prisma.borrowRequest.findMany({ where: { userId }, include: { book: true }, orderBy: { id: 'desc' } });
  }

  async approve(id: number) {
    const req = await this.prisma.borrowRequest.findUnique({ where: { id }, include: { book: true } });
    if (!req) throw new NotFoundException('Request not found');
    if (req.book.availableCopies < 1) throw new BadRequestException('No copies available');

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    await this.prisma.book.update({ where: { id: req.bookId }, data: { availableCopies: { decrement: 1 } } });
    return this.prisma.borrowRequest.update({ where: { id }, data: { status: BorrowStatus.APPROVED, dueDate } });
  }

  async returnBook(id: number) {
    const req = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!req || req.status !== BorrowStatus.APPROVED) throw new BadRequestException('Cannot return unapproved request');

    const returnedAt = new Date();
    const fineAmount = this.calculateOverdueFine(req.dueDate, returnedAt);

    await this.prisma.book.update({ where: { id: req.bookId }, data: { availableCopies: { increment: 1 } } });
    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: BorrowStatus.RETURNED, returnedAt, fineAmount },
    });
  }
}
