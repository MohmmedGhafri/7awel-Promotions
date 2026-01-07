import {
  IsOptional,
  IsString,
  IsNumber,
  Min,
  Max,
  IsDateString,
} from 'class-validator';

export class PromotionResponseDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(50)
  limit: number = 10;

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsString()
  merchant?: string;

  @IsOptional()
  @IsDateString()
  expiresBefore?: string;
}
