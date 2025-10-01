import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from './base.entity';
import { UserEntity } from './user.entity';

@Entity({ name: 'user_activities' })
export class UserActivityEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'path' })
  path: string;

  @Column({ name: 'method' })
  method: string;

  @Column({ name: 'data', type: 'json' })
  data: UserEntity | UserEntity[];

  @Column({ name: 'old_data', type: 'json', nullable: true })
  oldData?: UserEntity | UserEntity[];
}
