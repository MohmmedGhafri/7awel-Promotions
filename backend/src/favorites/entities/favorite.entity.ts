import { Promotion } from 'src/promotions/entities/promotion.entity';
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, Unique, Index } from 'typeorm';

@Entity('favorites')
@Unique(['userId', 'promotionId'])
export class Favorite {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @Index()
  userId: number;

  @Column()
  @Index()
  promotionId: number;

  @ManyToOne(() => Promotion, (p) => p.favorites)
  @JoinColumn({ name: 'promotionId' })
  promotion: Promotion;

  @Column()
  createdAt: Date;

}
