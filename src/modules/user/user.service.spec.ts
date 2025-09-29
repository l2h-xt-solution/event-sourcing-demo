import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { CreateUserPayload } from './dto/createUser.payload';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserEntity } from '@/entities/user.entity';

describe('UserService', () => {
  let userService: UserService;
  let module: TestingModule;

  const userRepositoryMocked = {
    create: jest.fn(),
    count: jest.fn(),
    save: jest.fn(),
  };

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: userRepositoryMocked,
        },
      ],
    }).compile();

    userService = module.get(UserService);
  });

  afterAll(async () => {
    await module.close();
  });

  it('Should initial service', () => {
    expect(userService).toBeDefined();
  });

  it('Should create successfully user', async () => {
    const hashPassword = jest
      .spyOn(userService, 'hashPassword')
      .mockResolvedValue('mockHashPassword');

    const payload: CreateUserPayload = {
      username: 'M0001',
      firstName: 'test 1',
      middleName: 'test 1',
      lastName: 'test 1',
      phoneNumber: '+8634567890',
      email: 'test1@xt-solution.co',
      dayOfBirth: '2000-31-01',
      password: 'XTSolution@1',
      agentId: 'A001',
      isTest: true,
    };

    userRepositoryMocked.save.mockResolvedValue({
      id: 'uuid123',
      ...payload,
      password: hashPassword,
    });

    const user = await userService.createUser(payload);

    expect(user).toBeDefined();
  });
});
