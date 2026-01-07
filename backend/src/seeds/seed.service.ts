import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Promotion } from 'src/promotions/entities/promotion.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Promotion)
    private promotionsRepository: Repository<Promotion>,
  ) {}

  async seedPromotions() {
    const promotions = [
      {
        title: {
          en: '20% Cashback on Electronics',
          ar: '٢٠٪ استرجاع نقدي على الإلكترونيات',
        },
        merchant: 'Amazon',
        rewardAmount: 20.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Get 20% cashback on all electronics purchases',
          ar: 'احصل على ٢٠٪ استرجاع نقدي على جميع مشتريات الإلكترونيات',
        },
        terms: ['Minimum purchase 100 SAR', 'Valid for 30 days'],
        thumbnailUrl:
          'https://content-images.thekrazycouponlady.com/nie44ndm9bqr/74vKAm0Bl4arbG3Z3JMbo6/f3c1cf2c9f16c27a502996373eef0b57/amazon-prime-credit-deal-pg-products-offer-phone-2025-2.png?fit=max&auto=format',
        expiresAt: new Date('2026-02-01'), // Active
      },
      {
        title: {
          en: '15% Cashback on Fashion',
          ar: '١٥٪ استرجاع نقدي على الأزياء',
        },
        merchant: 'Namshi',
        rewardAmount: 15.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Exclusive 15% cashback on fashion items',
          ar: '١٥٪ استرجاع نقدي حصري على منتجات الأزياء',
        },
        terms: ['Only on selected brands', 'Max cashback 50 SAR'],
        thumbnailUrl: 'https://i.ytimg.com/vi/ZGy_nl3b0HY/maxresdefault.jpg',
        expiresAt: new Date('2025-12-01'), // Expired
      },
      {
        title: {
          en: '10% Cashback on Groceries',
          ar: '١٠٪ استرجاع نقدي على البقالة',
        },
        merchant: 'Carrefour',
        rewardAmount: 10.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Weekly groceries with 10% cashback',
          ar: 'بقالة أسبوعية مع ١٠٪ استرجاع نقدي',
        },
        terms: ['Valid every Friday', 'Online orders only'],
        thumbnailUrl:
          'https://www.shutterstock.com/image-photo/kuala-lumpur-malaysia-on-19-260nw-2596496467.jpg',
        expiresAt: new Date('2026-02-01'), // Active
      },
      {
        title: {
          en: '25% Cashback on Restaurant Orders',
          ar: '٢٥٪ استرجاع نقدي على طلبات المطاعم',
        },
        merchant: 'HungerStation',
        rewardAmount: 25.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Order from your favorite restaurants',
          ar: 'اطلب من مطاعمك المفضلة',
        },
        terms: ['First order only', 'Min order 50 SAR'],
        thumbnailUrl:
          'https://cdn2.egglandsbest.com/assets/images/products/_1200x630_crop_center-center_82_none/category_product-thumbnail-broccoli-cheese-2025-1.jpg?mtime=1758818865',
        expiresAt: new Date('2025-12-01'), // Expired
      },
      {
        title: {
          en: '30% Cashback on Coffee',
          ar: '٣٠٪ استرجاع نقدي على القهوة',
        },
        merchant: 'Starbucks',
        rewardAmount: 30.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Morning coffee with extra cashback',
          ar: 'قهوة الصباح مع استرجاع نقدي إضافي',
        },
        terms: ['Valid before 11 AM', 'In-store only'],
        thumbnailUrl:
          'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=1216939843796672',
        expiresAt: new Date('2026-02-01'), // Active
      },
      {
        title: {
          en: '50 SAR Cashback on First Ride',
          ar: '٥٠ ريال استرجاع نقدي على أول رحلة',
        },
        merchant: 'Uber',
        rewardAmount: 50.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'New user offer for ride sharing',
          ar: 'عرض للمستخدمين الجدد لمشاركة الركوب',
        },
        terms: ['New users only', 'Valid in Riyadh'],
        thumbnailUrl:
          'https://www.tvi-mp3.com/blog/wp-content/uploads/2025/07/Transparent-Pricing-YT-Thumbnail-4.png',
        expiresAt: new Date('2025-12-01'), // Expired
      },
      {
        title: {
          en: '12% Cashback on Cinema Tickets',
          ar: '١٢٪ استرجاع نقدي على تذاكر السينما',
        },
        merchant: 'Vox Cinemas',
        rewardAmount: 12.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Watch movies and earn cashback',
          ar: 'شاهد الأفلام واربح استرجاع نقدي',
        },
        terms: ['Weekdays only', 'Excluding holidays'],
        thumbnailUrl:
          'https://sdavidmiller.com/octo/images/best_of_2019/best_of_2019_thumb.jpg',
        expiresAt: new Date('2026-02-01'), // Active
      },
      {
        title: {
          en: '18% Cashback on Home Appliances',
          ar: '١٨٪ استرجاع نقدي على الأجهزة المنزلية',
        },
        merchant: 'IKEA',
        rewardAmount: 18.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Furnish your home with cashback',
          ar: 'جهز منزلك مع استرجاع نقدي',
        },
        terms: ['Min purchase 500 SAR', 'Delivery included'],
        thumbnailUrl:
          'https://mobileimages.lowes.com/productimages/1b8cd40b-6ee6-47b6-bf26-aaebbd11f89b/05322464.jpg',
        expiresAt: new Date('2025-12-01'), // Expired
      },
      {
        title: {
          en: '22% Cashback on Beauty Products',
          ar: '٢٢٪ استرجاع نقدي على منتجات التجميل',
        },
        merchant: 'Sephora',
        rewardAmount: 22.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Beauty products with great savings',
          ar: 'منتجات تجميل مع توفير كبير',
        },
        terms: ['Limited edition products', 'While stock lasts'],
        thumbnailUrl:
          'https://media.glamour.com/photos/61717d0568c9e29ad7fb4979/16:9/w_1280,c_limit/Best%20Glow%20Recipe%20Reviews%202021.jpg',
        expiresAt: new Date('2026-02-01'), // Active
      },
      {
        title: {
          en: '5% Cashback on All Purchases',
          ar: '٥٪ استرجاع نقدي على جميع المشتريات',
        },
        merchant: 'Jarir Bookstore',
        rewardAmount: 5.0,
        rewardCurrency: 'SAR',
        description: {
          en: 'Everything you need with cashback',
          ar: 'كل ما تحتاجه مع استرجاع نقدي',
        },
        terms: ['All categories', 'No minimum purchase'],
        thumbnailUrl:
          'https://ar-pay.com/blog/wp-content/webp-express/webp-images/uploads/2025/09/Jarir-Back-to-School-Offers-2025.jpg.webp',
        expiresAt: new Date('2025-12-01'), // Expired
      },
    ];

    await this.promotionsRepository.save(promotions);
    console.log('Seeded 10 promotions');
  }
}
