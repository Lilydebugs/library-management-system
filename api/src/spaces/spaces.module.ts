import { Body, Controller, Get, Module, Post, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('spaces')
export class SpacesController {
  constructor(private prisma: PrismaService) {}
  @Get() findAll() { return this.prisma.space.findMany(); }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('ADMIN') create(@Body() body: { name: string; capacity: number; description?: string }) {
    return this.prisma.space.create({ data: { name: body.name, capacity: Number(body.capacity), description: body.description || '' } });
  }
}

@Module({ controllers: [SpacesController] })
export class SpacesModule {}
