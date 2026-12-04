import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class SearchInput {
  @IsString() @MinLength(3)
  query!: string;

  @IsIn(['CODE', 'ID', 'NUMBER', 'IMAGE'])
  queryType!: 'CODE' | 'ID' | 'NUMBER' | 'IMAGE';

  @IsOptional() @IsString()
  bookmakerSlug?: string;

  @IsOptional() @IsString()
  imageUrl?: string;
}