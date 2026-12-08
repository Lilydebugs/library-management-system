import { Body, Controller, Get, Module, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('books/:bookId/reviews')
export class ReviewsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findByBook(@Param('bookId', ParseIntPipe) bookId: number) {
    const reviews = await this.prisma.review.findMany({
      where: { bookId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });
    const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
    return { averageRating: Number(avg.toFixed(1)), count: reviews.length, reviews };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  upsertReview(@Req() req: any, @Param('bookId', ParseIntPipe) bookId: number, @Body() dto: CreateReviewDto) {
    return this.prisma.review.upsert({
      where: { userId_bookId: { userId: req.user.userId, bookId } },
      update: { rating: dto.rating, comment: dto.comment },
      create: { userId: req.user.userId, bookId, rating: dto.rating, comment: dto.comment },
      include: { user: { select: { id: true, name: true } } },
    });
  }
}

@Module({ controllers: [ReviewsController] })
export class ReviewsModule {}
