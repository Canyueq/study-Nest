import { Injectable } from '@nestjs/common';
import { UserDao } from './user.dao';

@Injectable()
export class UserService {
  constructor(private readonly userDao: UserDao) {}
  get(): string {
    return this.userDao.get();
  }
}
