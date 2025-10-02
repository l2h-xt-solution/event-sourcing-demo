import { UserEntity } from '@/entities/user.entity';
import {
  CommandHandler,
  ICommand,
  ICommandHandler,
} from '@ocoda/event-sourcing';
import { UserRepository } from '../repositories/user.repository';
import { UserId } from '../user.model';

export class UserDeletedCommand implements ICommand {
  constructor(public readonly user: UserEntity) {}
}

@CommandHandler(UserDeletedCommand)
export class UserDeletedCommandHandler
  implements ICommandHandler<UserDeletedCommand>
{
  constructor(private readonly repository: UserRepository) {}

  async execute(command: UserDeletedCommand): Promise<void> {
    const aggregateId = UserId.from(command.user.id);

    const aggregate = await this.repository.getById(aggregateId);
    aggregate.deleteUser(command.user);

    await this.repository.save(aggregate);
  }
}
