import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { Promotion } from 'src/promotions/entities/promotion.entity';
import { Repository } from 'typeorm';
import { ApiResponse } from 'src/promotions/dto/response.dto';
import { v4 as uuid } from 'uuid';
import { ErrorCode } from 'src/promotions/error-codes.enum';
import { AuditEvent } from 'src/favorites/entities/audit-event.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite) private favRepo: Repository<Favorite>,
    @InjectRepository(Promotion) private promoRepo: Repository<Promotion>,
    @InjectRepository(AuditEvent) private auditRepo: Repository<AuditEvent>,
  ) {}

  async isFavorite(userId: number, promotionId: number): Promise<boolean> {
    return this.favRepo.exists({ where: { userId, promotionId } });
  }

  async favoritePromotion(
    promotionId: number,
    userId: number,
  ): Promise<ApiResponse<any>> {
    const traceId = uuid();

    const promo = await this.promoRepo.findOne({ where: { id: promotionId } });
    if (!promo) {
      throw new NotFoundException(ErrorCode.PROMOTION_NOT_FOUND);
    }
    if (promo.expiresAt < new Date()) {
      throw new BadRequestException(ErrorCode.PROMOTION_EXPIRED);
    }

    const existing = await this.favRepo.findOne({
      where: { userId, promotionId },
    });
    if (!existing) {
      await this.favRepo.save({
        userId,
        promotionId,
        createdAt: new Date(),
      });
      await this.auditRepo.save({
        userId,
        promotionId,
        action: 'favorite',
        timestamp: new Date(),
      });
      console.log(
        `[traceId: ${traceId}] User ${userId} favorited promotion ${promotionId}`,
      );
    }

    return {
      statusCode: 201,
      message: 'Favorited',
      data: { isFavorite: true },
      traceId,
    };
  }

  async unfavoritePromotion(
    promotionId: number,
    userId: number,
  ): Promise<ApiResponse<any>> {
    const traceId = uuid();

    await this.favRepo.delete({ userId, promotionId });
    await this.auditRepo.save({
      userId,
      promotionId,
      action: 'unfavorite',
      timestamp: new Date(),
    });
    console.log(
      `[traceId: ${traceId}] User ${userId} unfavorited promotion ${promotionId}`,
    );

    const promo = await this.promoRepo.findOne({ where: { id: promotionId } });

    return {
      statusCode: 200,
      message: 'Unfavorited',
      data: { ...promo, isFavorite: false },
      traceId,
    };
  }

  async getFavorites(
    userId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<ApiResponse<any>> {
    const traceId = uuid();
    const skip = (page - 1) * limit;

    const [favs, total] = await this.favRepo.findAndCount({
      where: { userId },
      relations: ['promotion'], // Use proper relation name (assuming ManyToOne promotion)
      order: { promotion: { expiresAt: 'ASC' } },
      take: limit,
      skip,
    });

    const now = new Date();
    const active = favs.filter((f) => f.promotion.expiresAt > now);
    const expired = favs.filter((f) => f.promotion.expiresAt <= now);

    const totalRewards = active.reduce(
      (sum, f) => sum + Number(f.promotion.rewardAmount),
      0,
    );

    return {
      statusCode: 200,
      data: {
        active: active.map((f) => ({ ...f.promotion, isFavorite: true })),
        expired: expired.map((f) => ({ ...f.promotion, isFavorite: true })),
        totalFavorites: total,
        totalPotentialRewards: totalRewards,
        nextPage: page * limit < total ? page + 1 : null,
      },
      traceId,
    };
  }
}
