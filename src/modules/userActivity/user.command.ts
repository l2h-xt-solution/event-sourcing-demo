import { UserEntity } from '@/entities/user.entity';
import { UserActivityEntity } from '@/entities/userActivities.entity';
import { Command, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

export class UserCommand extends Command<{ userActivity: UserActivityEntity }> {
  constructor(
    public user: UserEntity,
    public path: string,
    public method: string,
  ) {
    super();
  }
}

@CommandHandler(UserCommand)
export class UserCommandHandler implements ICommandHandler<UserCommand> {
  constructor(
    @InjectRepository(UserActivityEntity)
    private readonly repository: Repository<UserActivityEntity>,
  ) {}

  async execute(
    command: UserCommand,
  ): Promise<{ userActivity: UserActivityEntity }> {
    const userActivity = this.repository.create({
      path: command.path,
      method: command.method,
      data: command.user,
    });

    await this.repository.save(userActivity);
    return { userActivity };
  }
}
