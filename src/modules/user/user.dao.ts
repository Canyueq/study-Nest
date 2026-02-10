import { Injectable } from '@nestjs/common';

@Injectable()
export class UserDao {
  constructor() {}
  get(): string {
    return 'hello,world';
  }
}
