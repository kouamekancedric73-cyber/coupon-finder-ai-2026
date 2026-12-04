import { Module } from '@nestjs/common';
import { DatabaseModule } from './common/database.module';
import { AuthModule } from './auth/auth.module';
import { BookmakersModule } from './bookmakers/bookmakers.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [DatabaseModule, AuthModule, BookmakersModule, SearchModule],
})
export class AppModule {}