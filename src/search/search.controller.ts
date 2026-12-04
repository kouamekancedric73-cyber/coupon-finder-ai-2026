import { Module } from '@nestjs/common';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';
import { ResolverEngine } from '../resolver/resolver.engine';

@Module({
  controllers: [SearchController],
  providers: [SearchService, ResolverEngine],
})
export class SearchModule {}