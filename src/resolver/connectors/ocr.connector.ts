import { Bookmaker } from '@prisma/client';
import { BookmakerConnector, ResolveInput, ResolveResult } from '../types';

const OCR_URL = process.env.OCR_SERVICE_URL ?? 'http://localhost:8000';

export class OcrConnector implements BookmakerConnector {
  readonly slug: string;
  constructor(private readonly bm: Bookmaker) { this.slug = bm.slug; }

  canHandle(i: ResolveInput) { return i.queryType === 'IMAGE' && !!i.imageUrl; }

  async resolve(i: ResolveInput): Promise<ResolveResult> {
    try {
      const res = await fetch(`${OCR_URL}/extract`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_url: i.imageUrl }),
      });
      if (!res.ok) throw new Error(`OCR ${res.status}`);
      const data: any = await res.json();
      const confidence = data.confidence ?? 0;
      if (confidence < 0.5) {
        return {
          status: 'NOT_FOUND', method: 'OCR', confidence,
          message: 'Image trop peu lisible. Essayez une capture plus nette.',
          alternatives: ['Recadrer le coupon', 'Saisir le code manuellement'],
        };
      }
      return {
        status: 'FOUND', method: 'OCR', confidence,
        bookmakerSlug: data.bookmakerSlug,
        coupon: { code: data.code ?? '', bets: data.bets ?? [], stake: data.stake, totalOdds: data.totalOdds },
        message: 'Champs extraits — merci de confirmer avant enregistrement.',
      };
    } catch {
      return { status: 'ERROR', method: 'OCR', confidence: 0, message: 'Service OCR indisponible.' };
    }
  }
}