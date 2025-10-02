import { UserEntity } from '@/entities/user.entity';
import {
  CommandHandler,
  ICommand,
  ICommandHandler,
} from '@ocoda/event-sourcing';
import { UserRepository } from '../repositories/user.repository';
import { UserId } from '../user.model';

export class UserCreatedCommand implements ICommand {
  constructor(public readonly user: UserEntity) {}
}

@CommandHandler(UserCreatedCommand)
export class UserCreatedCommandHandler
  implements ICommandHandler<UserCreatedCommand>
{
  constructor(private readonly repository: UserRepository) {}

  async execute(command: UserCreatedCommand): Promise<void> {
    const aggregateId = UserId.from(command.user.id);

    const aggregate = await this.repository.getById(aggregateId);
    aggregate.createUser(command.user);

    await this.repository.save(aggregate);
  }
}
