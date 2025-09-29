import { AsyncLocalStorage } from 'async_hooks';

import { Injectable } from '@nestjs/common';

export interface ITraceContext {
  traceId: string;
}

@Injectable()
export class TraceContextService extends AsyncLocalStorage<ITraceContext> {
  constructor() {
    super();
  }

  setContext(context: ITraceContext, fn: () => void): void {
    this.run(context, () => {
      fn();
    });
  }

  getTraceId(): string | undefined {
    return this.getStore()?.traceId;
  }
}
