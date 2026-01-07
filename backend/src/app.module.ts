import { Favorite } from 'src/favorites/entities/favorite.entity';
import { Promotion } from 'src/promotions/entities/promotion.entity';
  import { Module } from '@nestjs/common';
  import { AppController } from './app.controller';
  import { AppService } from './app.service';
  import { PromotionsModule } from './promotions/promotions.module';
  import { FavoritesModule } from './favorites/favorites.module';
  import { ConfigModule, ConfigService } from '@nestjs/config';
  import { TypeOrmModule } from '@nestjs/typeorm';
  import { SeedModule } from './seeds/seed.module';

  @Module({
    imports: [
      ConfigModule.forRoot({
        isGlobal: true,
      }),
      TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          type: 'postgres',
          host: configService.get('DB_HOST', 'localhost'),
          port: Number(configService.get('DB_PORT', 5432)),
          username: configService.get('DB_USERNAME', 'root'),
          password: configService.get('DB_PASSWORD', ''),
          database: configService.get('DB_DATABASE', 'promotions'),
          autoLoadEntities: true,
          synchronize: true,
        }),
        inject: [ConfigService],
      }),
      PromotionsModule,
      FavoritesModule,
      SeedModule,
    ],
    controllers: [AppController],
    providers: [AppService],
  })
  export class AppModule {} 