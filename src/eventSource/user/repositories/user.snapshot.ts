import {
  AggregateRoot,
  ISnapshot,
  Snapshot,
  SnapshotRepository,
} from '@ocoda/event-sourcing';
import { User, UserId } from '../user.model';

@Snapshot(User, { name: 'user', interval: 5 })
export class UserSnapshot extends SnapshotRepository<User> {
  serialize(aggregate: User): ISnapshot<User, Omit<User, keyof AggregateRoot>> {
    return {
      id: aggregate.id.value,
      username: aggregate.username,
      firstName: aggregate.firstName,
      middleName: aggregate.middleName,
      lastName: aggregate.lastName,
      email: aggregate.email,
      phoneNumber: aggregate.phoneNumber,
      dayOfBirth: aggregate.dayOfBirth,
      isTest: aggregate.isTest,
      password: aggregate.password,
      status: aggregate.status,
      deletedAt: aggregate.deletedAt?.toISOString(),
      agentId: aggregate.agentId,
      memberType: aggregate.memberType,
      createdAt: aggregate.createdAt.toISOString(),
      updatedAt: aggregate.updatedAt.toISOString(),
      createdBy: aggregate.createdBy,
      updatedBy: aggregate.updatedBy,
    };
  }
  deserialize(payload: ISnapshot<User, Omit<User, keyof AggregateRoot>>): User {
    const user = new User();
    user.id = UserId.from(payload.id);
    user.username = payload.username;
    user.firstName = payload.firstName;
    user.middleName = payload.middleName;
    user.lastName = payload.lastName;
    user.email = payload.email;
    user.phoneNumber = payload.phoneNumber;
    user.dayOfBirth = payload.dayOfBirth;
    user.isTest = payload.isTest;
    user.password = payload.password;
    user.status = payload.status;
    user.deletedAt = payload.deletedAt && new Date(payload.deletedAt);
    user.agentId = payload.agentId;
    user.memberType = payload.memberType;
    user.createdAt = payload.createdAt && new Date(payload.createdAt);
    user.updatedAt = payload.updatedAt && new Date(payload.updatedAt);
    user.createdBy = payload.createdBy;
    user.updatedBy = payload.updatedBy;

    return user;
  }
}
