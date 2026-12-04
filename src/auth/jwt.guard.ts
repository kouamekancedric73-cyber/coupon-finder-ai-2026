import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class BookmakersService {
  constructor(private prisma: PrismaService) {}
  findAll() { return this.prisma.bookmaker.findMany({ orderBy: { name: 'asc' } }); }
}