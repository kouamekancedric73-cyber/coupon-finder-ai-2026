import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AuditService } from '../common/audit.service';
import { BookmakerConnector, ResolveInput, ResolveResult } from './types';
import { DeepLinkConnector } from './connectors/deeplink.connector';
import { OcrConnector } from './connectors/ocr.connector';

@Injectable()
export class ResolverEngine {
  constructor(private prisma: PrismaService, private audit: AuditService) {}

  async resolve(input: ResolveInput): Promise<ResolveResult> {
    const bookmakers = input.bookmakerSlug
      ? await this.prisma.bookmaker.findMany({ where: { slug: input.bookmakerSlug } })
      : await this.prisma.bookmaker.findMany();

    if (bookmakers.length === 0) {
      return {
        status: 'NOT_FOUND', method: 'MANUAL', confidence: 0,
        message: 'Bookmaker inconnu.',
        alternatives: ['Vérifiez le nom ou choisissez dans la liste'],
      };
    }

    for (const bm of bookmakers) {
      const connectors: BookmakerConnector[] = [new DeepLinkConnector(bm), new OcrConnector(bm)];
      for (const c of connectors) {
        if (!c.canHandle(input)) continue;
        const result = await c.resolve(input);
        await this.audit.log({
          level: result.status === 'ERROR' ? 'error' : 'info',
          event: `resolver.${c.slug}.${result.status}`,
          meta: { queryType: input.queryType, confidence: result.confidence },
        });
        if (result.status === 'FOUND' || result.status === 'UNSUPPORTED') return result;
      }
    }

    return {
      status: 'NOT_FOUND', method: 'MANUAL', confidence: 0,
      message: 'Aucun connecteur vérifié n’a pu récupérer ce coupon.',
      alternatives: ['Importer une capture d’écran', 'Vérifier le code saisi', 'Essayer un autre bookmaker'],
    };
  }
}