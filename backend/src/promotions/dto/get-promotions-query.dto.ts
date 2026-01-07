// backend/src/promotions/dto/get-promotions-query.dto.ts
import {
  IsOptional,
  IsString,
  IsInt,
  Min,
  Max,
  IsISO8601,
} from 'class-validator';
import { Type } from 'class-transformer';

export class GetPromotionsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10)
  limit?: number = 5;

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsString()
  merchant?: string;

  @IsOptional()
  @IsISO8601()
  expiresBefore?: string;

  @IsOptional()
  @IsString()
  category?: string;
}
