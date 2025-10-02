import { USER_STATUS, MEMBER_TYPE } from '@/constants/enum/user';
import { UserEntity } from '@/entities/user.entity';
import { Event, IEvent } from '@ocoda/event-sourcing';

@Event('user_deleted')
export class UserDeletedEvent implements IEvent, UserEntity {
  id: string;
  username: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  dayOfBirth?: Date;
  isTest: boolean;
  status: USER_STATUS;
  password?: string;
  deletedAt?: Date;
  agentId?: string;
  memberType: MEMBER_TYPE;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
  constructor(payload: UserEntity) {
    Object.assign(this, payload);
  }
}
