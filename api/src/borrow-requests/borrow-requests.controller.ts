import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Req() req: any, @Body('bookId') bookId: number) {
    return this.service.requestBorrow(req.user.userId, Number(bookId));
  }

  @Get('my')
  findMy(@Req() req: any) {
    return this.service.findMy(req.user.userId);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  findAll() {
    return this.service.findAll();
  }

  @Patch(':id/approve')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  approve(@Param('id', ParseIntPipe) id: number) {
    return this.service.approve(id);
  }

  @Patch(':id/return')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  returnBook(@Param('id', ParseIntPipe) id: number) {
    return this.service.returnBook(id);
  }
}
