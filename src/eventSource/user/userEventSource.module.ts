import { Module } from '@nestjs/common';
import { UserCreatedCommandHandler } from './commands/createUser.command';
import { UserRepository } from './repositories/user.repository';
import { EventSourcingModule } from '@ocoda/event-sourcing';
import {
  MariaDBEventStore,
  MariaDBEventStoreConfig,
  MariaDBSnapshotStore,
  MariaDBSnapshotStoreConfig,
} from '@ocoda/event-sourcing-mariadb';
import { DatabaseConfig, IDatabaseConfig } from '@/config/database.config';
import { UserCreatedEvent } from './events/createUser.event';
import { UserUpdatedCommandHandler } from './commands/updateUser.command';
import { UserUpdatedEvent } from './events/updateUser.event';
import { UserDeletedEvent } from './events/deleteUser.event';
import { UserDeletedCommandHandler } from './commands/deleteUser.command';
import { UserSnapshot } from './repositories/user.snapshot';
import { GetEventsHandler } from './queries/getEvents.query';

@Module({
  imports: [
    EventSourcingModule.forRootAsync<
      MariaDBEventStoreConfig,
      MariaDBSnapshotStoreConfig
    >({
      inject: [DatabaseConfig.KEY],
      useFactory: (config: IDatabaseConfig) => ({
        events: [UserCreatedEvent, UserUpdatedEvent, UserDeletedEvent],
        eventStore: {
          driver: MariaDBEventStore,
          host: config.host,
          port: config.port,
          database: config.database,
          user: config.username,
          password: config.password,
          useDefaultPool: false,
        },
        snapshotStore: {
          driver: MariaDBSnapshotStore,
          host: config.host,
          port: config.port,
          database: config.database,
          user: config.username,
          password: config.password,
          useDefaultPool: false,
        },
      }),
    }),
  ],
  controllers: [],
  providers: [
    UserRepository,
    UserSnapshot,
    UserCreatedCommandHandler,
    UserUpdatedCommandHandler,
    UserDeletedCommandHandler,
    GetEventsHandler,
  ],
  exports: [
    UserCreatedCommandHandler,
    UserUpdatedCommandHandler,
    UserDeletedCommandHandler,
    GetEventsHandler,
  ],
})
export class UserEventSourceModule {}
