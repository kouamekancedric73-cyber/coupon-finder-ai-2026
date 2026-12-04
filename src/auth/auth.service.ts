import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(email: string, password: string) {
    const exists = await this.prisma.user.findUnique({ where: { email } });
    if (exists) throw new ConflictException('Email déjà utilisé');
    const hash = await bcrypt.hash(password, 12);
    const user = await this.prisma.user.create({ data: { email, password: hash } });
    return this.issue(user.id, user.email, user.role);
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Identifiants invalides');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('Identifiants invalides');
    return this.issue(user.id, user.email, user.role);
  }

  private async issue(sub: string, email: string, role: string) {
    const accessToken = await this.jwt.signAsync({ sub, email, role });
    return { accessToken, user: { id: sub, email, role } };
  }
}