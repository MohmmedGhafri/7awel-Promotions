import { SeedService } from './seeds/seed.service';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3000', // Allow only your frontend
    credentials: true, // If you use cookies/auth later
  });
  await app.listen(process.env.PORT ?? 3000);

  if (process.env.NODE_ENV !== 'production') {
    const seedService = app.get(SeedService);
    await seedService.seedPromotions();
  }

}
bootstrap();
