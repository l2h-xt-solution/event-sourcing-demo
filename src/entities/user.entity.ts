import {
  Column,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { MEMBER_TYPE, USER_STATUS } from '@/constants/enum/user';

@Entity({ name: 'users' })
export class UserEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'username' })
  username: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'middle_name' })
  middleName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ name: 'email' })
  email: string;

  @Column({ name: 'phone_number', nullable: true })
  phoneNumber?: string;

  @Column({
    name: 'day_of_birth',
    type: 'timestamp',
    precision: 6,
    nullable: true,
  })
  dayOfBirth?: Date;

  @Column({ name: 'is_test', type: 'boolean', default: false })
  isTest: boolean;

  @Column({
    name: 'status',
    type: 'enum',
    enum: USER_STATUS,
    default: USER_STATUS.ACTIVE,
  })
  status: USER_STATUS;

  @Column({ name: 'password', nullable: true })
  password?: string;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', precision: 6 })
  deletedAt?: Date;

  @Column({ name: 'agent_id', nullable: true })
  agentId?: string;

  @Column({
    name: 'member_type',
    type: 'enum',
    enum: MEMBER_TYPE,
    default: MEMBER_TYPE.DEPOSIT,
  })
  memberType: MEMBER_TYPE;
}
