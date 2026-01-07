import { Promotion } from './entities/promotion.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { PromotionsService } from './promotions.service';
import { PromotionsController } from './promotions.controller';
import { FavoritesModule } from 'src/favorites/favorites.module';

@Module({
  imports: [TypeOrmModule.forFeature([Promotion]), FavoritesModule ],
  controllers: [PromotionsController],
  providers: [PromotionsService],
  exports: [PromotionsService],
})
export class PromotionsModule {}
