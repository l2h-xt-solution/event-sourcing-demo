import { HttpException, HttpStatus } from '@nestjs/common';

export class BaseException extends HttpException {
  constructor(
    message: string,
    statusCode: HttpStatus,
    private errorCode?: string,
  ) {
    super(message, statusCode);
  }

  getResponse(): string | object {
    return {
      message: this.message,
      errorCode: this.errorCode,
      status: this.getStatus(),
    };
  }
}
