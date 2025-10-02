import { Injectable, OnModuleInit } from '@nestjs/common';
import { EventStore, EventStream, Id } from '@ocoda/event-sourcing';
import { User, UserId } from '../user.model';
import { UserSnapshot } from './user.snapshot';

@Injectable()
export class UserRepository implements OnModuleInit {
  constructor(
    private readonly eventStore: EventStore,
    private readonly snapshotRepository: UserSnapshot,
  ) {}

  async onModuleInit() {
    await this.eventStore.ensureCollection('user');
    await this.snapshotRepository.snapshotStore.ensureCollection('user');
  }

  async getById(aggregateId: Id): Promise<User> {
    const eventStream = EventStream.for<User>(User, aggregateId);

    const userAggregate = await this.snapshotRepository.load(
      aggregateId,
      'user',
    );
    const eventCursor = this.eventStore.getEvents(eventStream, {
      fromVersion: userAggregate.version + 1,
      pool: 'user',
    });
    await userAggregate.loadFromHistory(eventCursor);

    return userAggregate;
  }

  async save(userAggregate: User) {
    const events = userAggregate.commit();
    const stream = EventStream.for<User>(User, userAggregate.id);
    await this.eventStore.appendEvents(
      stream,
      userAggregate.version,
      events,
      'user',
    );
    await this.snapshotRepository.save(userAggregate.id, userAggregate, 'user');
  }

  async getAll(userId: UserId): Promise<User> {
    const eventStream = EventStream.for(User, userId);
    const userAggregate = await this.snapshotRepository.load(userId, 'user');

    const eventCursor = this.eventStore.getEvents(eventStream);
    await userAggregate.loadFromHistory(eventCursor);

    return userAggregate;
  }
}
