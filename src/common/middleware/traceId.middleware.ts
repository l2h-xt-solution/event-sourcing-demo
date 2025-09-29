import { Injectable, NestMiddleware } from '@nestjs/common';

import { TraceContextService } from '@/utilities/logger/traceContext.service';
import { Request, Response } from 'express';
import { uuid } from '@/utilities/uuid';

@Injectable()
export class TraceIdMiddleware implements NestMiddleware {
  constructor(private readonly loggerContextService: TraceContextService) {}

  use(req: Request, res: Response, next: () => void) {
    const traceId = req.headers['x-trace-id']?.toString() || uuid();
    req.headers['x-trace-id'] = traceId;
    res.setHeader('x-trace-id', traceId);
    this.loggerContextService.setContext({ traceId }, () => {
      next();
    });
  }
}
