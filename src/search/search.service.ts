import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { SearchService } from './search.service';
import { SearchInput } from './dto/search.dto';

@Controller('search')
export class SearchController {
  constructor(private svc: SearchService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  run(@Req() req: any, @Body() dto: SearchInput) {
    return this.svc.run(req.user?.sub ?? null, dto);
  }

  @Get('history')
  @UseGuards(JwtAuthGuard)
  history(@Req() req: any) {
    return this.svc.history(req.user.sub);
  }
}