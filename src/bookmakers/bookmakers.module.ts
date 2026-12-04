import { Controller, Get } from '@nestjs/common';
import { BookmakersService } from './bookmakers.service';

@Controller('bookmakers')
export class BookmakersController {
  constructor(private svc: BookmakersService) {}
  @Get() findAll() { return this.svc.findAll(); }
}