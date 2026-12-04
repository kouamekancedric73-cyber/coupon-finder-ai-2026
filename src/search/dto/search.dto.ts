import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { ResolverEngine } from '../resolver/resolver.engine';
import { SearchInput } from './dto/search.dto';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService, private resolver: ResolverEngine) {}

  async run(userId: string | null, input: SearchInput) {
    const result = await this.resolver.resolve(input);
    const bm = result.bookmakerSlug
      ? await this.prisma.bookmaker.findUnique({ where: { slug: result.bookmakerSlug } })
      : null;

    const search = await this.prisma.search.create({
      data: {
        userId, query: input.query, queryType: input.queryType,
        status: result.status, bookmakerId: bm?.id ?? null,
        result: result as any, confidence: result.confidence, method: result.method,
      },
    });
    return { searchId: search.id, ...result };
  }

  history(userId: string) {
    return this.prisma.search.findMany({
      where: { userId }, orderBy: { createdAt: 'desc' }, take: 100,
    });
  }
}