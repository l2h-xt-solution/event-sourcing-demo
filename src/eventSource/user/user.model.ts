import {
  Aggregate,
  AggregateRoot,
  EventHandler,
  Id,
} from '@ocoda/event-sourcing';
import { UserCreatedEvent } from './events/createUser.event';

import { UserEntity } from '@/entities/user.entity';
import { UserUpdatedEvent } from './events/updateUser.event';

export class UserId extends Id {}

@Aggregate({ streamName: 'user' })
export class User extends AggregateRoot {
  id: UserId;

  createUser(user: UserEntity) {
    this.applyEvent(new UserCreatedEvent(user));
  }

  @EventHandler(UserCreatedEvent)
  async createUserEventHandler(event: UserCreatedEvent) {
    this.id = UserId.from(event.id);
  }

  updateUser(user: UserEntity) {
    this.applyEvent(new UserUpdatedEvent(user));
  }

  @EventHandler(UserUpdatedEvent)
  updateUserEventHandler(event: UserUpdatedEvent) {
    this.id = UserId.from(event.id);
  }
}
