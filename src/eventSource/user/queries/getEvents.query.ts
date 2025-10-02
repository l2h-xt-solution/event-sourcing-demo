import { UserRepository } from '@/eventSource/user/repositories/user.repository';
import { IQuery, IQueryHandler, QueryHandler } from '@ocoda/event-sourcing';
import { User, UserId } from '../user.model';

export class GetEvents implements IQuery {
  constructor(public userId: string) {}
}

@QueryHandler(GetEvents)
export class GetEventsHandler implements IQueryHandler<GetEvents> {
  constructor(private readonly repository: UserRepository) {}

  execute(query: GetEvents): Promise<User> {
    const userId = UserId.from(query.userId);

    return this.repository.getAll(userId);
  }
}
