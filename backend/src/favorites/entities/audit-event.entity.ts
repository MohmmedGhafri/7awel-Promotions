import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AuditEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  promotionId: number;

  @Column()
  action: 'favorite' | 'unfavorite';

  @Column()
  timestamp: Date;
}
