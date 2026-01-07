import { FavoritesService } from 'src/favorites/favorites.service';
import { GetPromotionsQueryDto } from './dto/get-promotions-query.dto';
import { ApiResponse } from './dto/response.dto';
import { ErrorCode } from './error-codes.enum';
import { PromotionsService } from './promotions.service';
import {
  Controller,
  Delete,
  Get,
  HttpException,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { SimulatedAuthGuard } from 'src/auth/simulated-auth.guard';

@Controller('promotions')
export class PromotionsController {
  constructor(
    private readonly promotionService: PromotionsService,
    private favoritesService: FavoritesService,
  ) {}

  @Get()
  @UsePipes(ValidationPipe)
  async getPromotions(
    @Query() dto: GetPromotionsQueryDto,
    @Req() req,
  ): Promise<ApiResponse<any>> {
    try {
      const userId = req.user?.id || 1;
      return await this.promotionService.getPromotions(dto, userId);
    } catch (err) {
      throw new HttpException(
        {
          statusCode: err.status || 500,
          errorCode: err.message || ErrorCode.INTERNAL_ERROR,
          traceId: 'error-trace',
        },
        err.status || 500,
      );
    }
  }

  @Post(':promotionId/favorite')
  @UseGuards(SimulatedAuthGuard)
  async favorite(@Req() req, @Param('promotionId') promotionId: number) {
      const userId = req.user.id || 1;
      console.log('usessrId', userId);
    return this.favoritesService.favoritePromotion(+promotionId, userId);
  }

  @Delete(':promotionId/favorite')
  @UseGuards(SimulatedAuthGuard)
  async unfavorite(@Req() req, @Param('promotionId') promotionId: number) {
    const userId = req.user.id || 1;
    return this.favoritesService.unfavoritePromotion(+promotionId, userId);
  }

  @Get('favorites')
  @UseGuards(SimulatedAuthGuard)
  async getUserFavorites(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Req() req,
  ) {
    const userId = req.user.id || 1;
    return this.favoritesService.getFavorites(userId, +page, +limit);
  }
}
