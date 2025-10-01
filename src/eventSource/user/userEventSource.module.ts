import { Module } from '@nestjs/common';
import { UserCreatedCommandHandler } from './commands/createUser.command';
import { UserRepository } from './user.repository';
import { EventSourcingModule } from '@ocoda/event-sourcing';
import {
  MariaDBEventStore,
  MariaDBEventStoreConfig,
} from '@ocoda/event-sourcing-mariadb';
import { DatabaseConfig, IDatabaseConfig } from '@/config/database.config';
import { UserCreatedEvent } from './events/createUser.event';
import { UserUpdatedCommandHandler } from './commands/updateUser.command';
import { UserUpdatedEvent } from './events/updateUser.event';

@Module({
  imports: [
    EventSourcingModule.forRootAsync<MariaDBEventStoreConfig>({
      inject: [DatabaseConfig.KEY],
      useFactory: (config: IDatabaseConfig) => ({
        events: [UserCreatedEvent, UserUpdatedEvent],
        eventStore: {
          driver: MariaDBEventStore,
          host: config.host,
          port: config.port,
          database: config.database,
          user: config.username,
          password: config.password,
        },
      }),
    }),
  ],
  controllers: [],
  providers: [
    UserRepository,
    UserCreatedCommandHandler,
    UserUpdatedCommandHandler,
  ],
  exports: [UserCreatedCommandHandler, UserUpdatedCommandHandler],
})
export class UserEventSourceModule {}
