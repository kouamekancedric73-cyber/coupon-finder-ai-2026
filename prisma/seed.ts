import { PrismaClient, CompatStatus } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const bms = [
    { slug: '1xbet',      name: '1xBet',       status: CompatStatus.OCR_ONLY, deepLinkTpl: 'https://1xbet.com/fr/coupon/{code}' },
    { slug: 'betwinner',  name: 'Betwinner',   status: CompatStatus.OCR_ONLY, deepLinkTpl: 'https://betwinner.com/fr/coupon/{code}' },
    { slug: 'melbet',     name: 'MelBet',      status: CompatStatus.OCR_ONLY, deepLinkTpl: 'https://melbet.com/fr/coupon/{code}' },
    { slug: 'betclic',    name: 'Betclic',     status: CompatStatus.OCR_ONLY, deepLinkTpl: 'https://www.betclic.fr/coupon/{code}' },
    { slug: 'bet365',     name: 'Bet365',      status: CompatStatus.UNSUPPORTED },
    { slug: 'premierbet', name: 'Premier Bet', status: CompatStatus.OCR_ONLY },
    { slug: 'sportybet',  name: 'SportyBet',   status: CompatStatus.OCR_ONLY },
  ];
  for (const b of bms) {
    await prisma.bookmaker.upsert({ where: { slug: b.slug }, create: b, update: b });
  }
  console.log('✅ Bookmakers seedés');
}
main().finally(() => prisma.$disconnect());