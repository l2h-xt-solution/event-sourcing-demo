import { USER_STATUS, MEMBER_TYPE } from '@/constants/enum/user';
import { UserEntity } from '@/entities/user.entity';
import { Event, IEvent } from '@ocoda/event-sourcing';

@Event('user_created')
export class UserCreatedEvent implements IEvent, UserEntity {
  id: string;
  username: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phoneNumber?: string | undefined;
  dayOfBirth?: Date | undefined;
  isTest: boolean;
  status: USER_STATUS;
  password?: string | undefined;
  deletedAt?: Date | undefined;
  agentId?: string | undefined;
  memberType: MEMBER_TYPE;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string | undefined;
  updatedBy?: string | undefined;
  constructor(user: UserEntity) {
    Object.assign(this, user);
  }
}
