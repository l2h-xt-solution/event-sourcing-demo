import {
  Aggregate,
  AggregateRoot,
  EventHandler,
  Id,
} from '@ocoda/event-sourcing';
import { UserCreatedEvent } from './events/createUser.event';

import { UserEntity } from '@/entities/user.entity';
import { UserUpdatedEvent } from './events/updateUser.event';
import { USER_STATUS, MEMBER_TYPE } from '@/constants/enum/user';
import { uuid } from '@/utilities/uuid';
import { UserDeletedEvent } from './events/deleteUser.event';

export class UserId extends Id {
  static generate() {
    return new UserId(uuid());
  }
}

@Aggregate({ streamName: 'user' })
export class User extends AggregateRoot implements Omit<UserEntity, 'id'> {
  id: UserId;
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

  createUser(user: UserEntity) {
    this.applyEvent(new UserCreatedEvent(user));
  }

  @EventHandler(UserCreatedEvent)
  async createUserEventHandler(event: UserCreatedEvent) {
    Object.assign(this, { ...event, id: UserId.from(event.id) });
  }

  updateUser(user: UserEntity) {
    this.applyEvent(new UserUpdatedEvent(user));
  }

  @EventHandler(UserUpdatedEvent)
  updateUserEventHandler(event: UserUpdatedEvent) {
    Object.assign(this, { ...event, id: UserId.from(event.id) });
  }

  deleteUser(user: UserEntity) {
    this.applyEvent(new UserDeletedEvent(user));
  }

  @EventHandler(UserDeletedEvent)
  deleteUserEventHandler(event: UserDeletedEvent) {
    Object.assign(this, { ...event, id: UserId.from(event.id) });
  }
}
