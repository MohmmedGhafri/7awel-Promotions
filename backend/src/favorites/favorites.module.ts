import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { FavoritesService } from './favorites.service';
import { Promotion } from 'src/promotions/entities/promotion.entity';
import { AuditEvent } from './entities/audit-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Favorite, Promotion, AuditEvent])],
  providers: [FavoritesService],
  exports: [FavoritesService],
})
export class FavoritesModule {}
