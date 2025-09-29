import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  hello() {
    return {
      status: 'OK',
      message: 'hello',
    };
  }
}
