import { Promotion } from 'src/promotions/entities/promotion.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([Promotion])],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
