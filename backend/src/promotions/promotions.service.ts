import { BadRequestException, Delete, Get, Injectable, NotFoundException, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Promotion } from './entities/promotion.entity';
import { LessThan, Like, Repository } from 'typeorm';
import { GetPromotionsQueryDto } from './dto/get-promotions-query.dto';
import { Favorite } from 'src/favorites/entities/favorite.entity';
import { ApiResponse } from './dto/response.dto';
import {v4 as uuid} from 'uuid'
import { FavoritesService } from 'src/favorites/favorites.service';

@Injectable()
export class PromotionsService {
  constructor(
    @InjectRepository(Promotion)
    private promotionRepository: Repository<Promotion>,
    private favoritesService: FavoritesService,
  ) {}
  async getPromotions(
    dto: GetPromotionsQueryDto,
    userId: number,
  ): Promise<ApiResponse<any>> {
    const traceId = uuid();
    const { q, merchant, expiresBefore } = dto;
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (q) where.title = Like(`%${q}%`);
    if (merchant) where.merchant = merchant;
    if (expiresBefore) where.expiresAt = LessThan(new Date(expiresBefore));

    const [promos, total] = await this.promotionRepository.findAndCount({
      where,
      take: limit,
      skip,
    });

    const enriched = await Promise.all(
      promos.map(async (p) => {
        const isFavorite = await this.favoritesService.isFavorite(userId, p.id);
        const daysUntilExpiry = Math.ceil(
          (p.expiresAt.getTime() - Date.now()) / (1000 * 3600 * 24),
        );
        return { ...p, isFavorite, daysUntilExpiry };
      }),
    );

    return {
      statusCode: 200,
      data: { promotions: enriched, total, page, limit },
      traceId,
    };
  }


}
