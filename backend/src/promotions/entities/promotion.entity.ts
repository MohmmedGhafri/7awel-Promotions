import { Favorite } from "src/favorites/entities/favorite.entity";
import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('promotions')
export class Promotion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('json')
  title: { en: string; ar: string };

  @Column()
  @Index() // Frequent filter
  merchant: string;

  @Column('decimal')
  rewardAmount: number;

  @Column()
  rewardCurrency: string;

  @Column('json')
  description: { en: string; ar: string };

  @Column('simple-array', { nullable: true })
  terms: string[];

  @Column()
  thumbnailUrl: string;

  @Column()
  @Index() 
  expiresAt: Date;

  @OneToMany(() => Favorite, (favorite) => favorite.promotion)
  favorites: Favorite[];
}
