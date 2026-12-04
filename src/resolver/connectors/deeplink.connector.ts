import { Bookmaker } from '@prisma/client';
import { BookmakerConnector, ResolveInput, ResolveResult } from '../types';

export class DeepLinkConnector implements BookmakerConnector {
  readonly slug: string;
  constructor(private readonly bm: Bookmaker) { this.slug = bm.slug; }

  canHandle(i: ResolveInput) {
    return !!this.bm.deepLinkTpl &&
      (i.queryType === 'CODE' || i.queryType === 'NUMBER' || i.queryType === 'ID');
  }

  async resolve(i: ResolveInput): Promise<ResolveResult> {
    if (!this.bm.deepLinkTpl || this.bm.status === 'PENDING' || this.bm.status === 'UNSUPPORTED') {
      return {
        status: 'UNSUPPORTED', method: 'DEEPLINK', confidence: 0,
        message: `La récupération directe n'est pas vérifiée pour ${this.bm.name}.`,
        alternatives: ['Importez une capture d’écran du coupon (OCR)', 'Collez le code dans l’application officielle du bookmaker'],
      };
    }
    const deepLink = this.bm.deepLinkTpl.replace('{code}', encodeURIComponent(i.query));
    return {
      status: 'FOUND', method: 'DEEPLINK', confidence: 0.6,
      bookmakerSlug: this.bm.slug,
      coupon: { code: i.query, deepLink, bets: [] },
      message: 'Lien vérifié fourni — le contenu détaillé doit être confirmé via OCR ou dans l’app bookmaker.',
      alternatives: ['Importer une capture d’écran pour extraire les paris'],
    };
  }
}