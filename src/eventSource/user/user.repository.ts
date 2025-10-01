import { Injectable } from '@nestjs/common';
import { EventStore, EventStream, Id } from '@ocoda/event-sourcing';
import { User, UserId } from './user.model';

@Injectable()
export class UserRepository {
  constructor(private readonly eventStore: EventStore) {}

  async getById(aggregateId: Id): Promise<User> {
    const eventStream = EventStream.for<User>(User, aggregateId);

    const userAggregate = new User();
    const eventCursor = this.eventStore.getEvents(eventStream, {
      fromVersion: userAggregate.version + 1,
    });
    await userAggregate.loadFromHistory(eventCursor);

    return userAggregate;
  }

  async save(userAggregate: User) {
    const events = userAggregate.commit();
    const stream = EventStream.for<User>(User, userAggregate.id);
    await this.eventStore.appendEvents(stream, userAggregate.version, events);
  }

  getAll(id: UserId) {}
}
