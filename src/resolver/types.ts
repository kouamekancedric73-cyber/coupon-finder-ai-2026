export type QueryKind = 'CODE' | 'ID' | 'NUMBER' | 'IMAGE';
export type ResolveStatus = 'FOUND' | 'NOT_FOUND' | 'EXPIRED' | 'UNSUPPORTED' | 'ERROR';

export interface ResolveInput {
  query: string;
  queryType: QueryKind;
  bookmakerSlug?: string;
  imageUrl?: string;
}

export interface ResolveResult {
  status: ResolveStatus;
  method: 'API' | 'DEEPLINK' | 'OCR' | 'MANUAL';
  confidence: number;
  bookmakerSlug?: string;
  coupon?: {
    code: string;
    deepLink?: string;
    bets: { event: string; market: string; odds: number }[];
    stake?: number;
    totalOdds?: number;
  };
  message?: string;
  alternatives?: string[];
}

export interface BookmakerConnector {
  readonly slug: string;
  canHandle(input: ResolveInput): boolean;
  resolve(input: ResolveInput): Promise<ResolveResult>;
}