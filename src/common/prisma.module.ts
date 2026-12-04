import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}
  async log(entry: { level: string; event: string; meta?: any }) {
    try {
      await this.prisma.auditLog.create({
        data: { level: entry.level, event: entry.event, meta: entry.meta ?? {} },
      });
    } catch { /* ne bloque jamais l'app */ }
  }
}