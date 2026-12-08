import { Body, Controller, Get, Module, Post, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('genres')
export class GenresController {
  constructor(private prisma: PrismaService) {}
  @Get() findAll() { return this.prisma.genre.findMany(); }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('ADMIN') create(@Body('name') name: string) { return this.prisma.genre.create({ data: { name } }); }
}

@Module({ controllers: [GenresController] })
export class GenresModule {}
