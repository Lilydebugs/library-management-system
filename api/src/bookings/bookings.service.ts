import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException('End time must be after start time');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: dto.date,
        status: 'CONFIRMED',
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    });

    if (conflict) {
      throw new ConflictException('This space is already booked for the selected time slot');
    }

    return this.prisma.booking.create({
      data: { userId, spaceId: dto.spaceId, date: dto.date, startTime: dto.startTime, endTime: dto.endTime },
      include: { space: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({ include: { space: true, user: { select: { id: true, name: true, email: true } } }, orderBy: { id: 'desc' } });
  }

  findMy(userId: number) {
    return this.prisma.booking.findMany({ where: { userId }, include: { space: true }, orderBy: { id: 'desc' } });
  }
}
