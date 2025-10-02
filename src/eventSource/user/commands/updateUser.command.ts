import { UserEntity } from '@/entities/user.entity';
import {
  CommandHandler,
  ICommand,
  ICommandHandler,
} from '@ocoda/event-sourcing';
import { UserRepository } from '../repositories/user.repository';
import { UserId } from '../user.model';

export class UserUpdatedCommand implements ICommand {
  constructor(public readonly user: UserEntity) {}
}

@CommandHandler(UserUpdatedCommand)
export class UserUpdatedCommandHandler
  implements ICommandHandler<UserUpdatedCommand>
{
  constructor(private readonly repository: UserRepository) {}

  async execute(command: UserUpdatedCommand): Promise<void> {
    const aggregateId = UserId.from(command.user.id);

    const aggregate = await this.repository.getById(aggregateId);
    aggregate.updateUser(command.user);

    await this.repository.save(aggregate);
  }
}
