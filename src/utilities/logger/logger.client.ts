import util from 'util';
import { join } from 'path';
import { Inject, Injectable } from '@nestjs/common';
import { createLogger, Logger, transports, format } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { AppConfig, IAppConfig } from '@/config/app.config';

@Injectable()
export class LoggerClient {
  private logger: Logger;
  private readonly logLevels = {
    error: 0,
    warn: 1,
    info: 2,
    verbose: 3,
    debug: 4,
  };

  constructor(@Inject(AppConfig.KEY) private readonly config: IAppConfig) {
    this.logger = createLogger({
      levels: this.logLevels,
      defaultMeta: {
        label: config.serviceName,
      },
    });

    if (config.nodeEnv !== 'development') {
      this.logger.add(this.fileTransport());
    }

    this.logger.add(this.consoleTransport());
  }

  private consoleTransport(): transports.ConsoleTransportInstance {
    const { combine, timestamp, printf } = format;
    const transport = new transports.Console({
      level: 'debug',
      format: combine(
        timestamp(),
        // errors({ stack: true }),
        printf((info) => {
          const {
            label,
            serviceName,
            traceId,
            level,
            message,
            timestamp,
            meta,
          } = info;

          const metadata =
            Array.isArray(meta) && meta.length > 0
              ? `${util.format(message, meta)}`
              : util.format(message);

          return `[${label}] [${timestamp}] [${level.toUpperCase()}]${serviceName ? ` [${serviceName}]` : ''}${traceId ? ` [${traceId}]` : ''} ${metadata}`;
        }),
      ),
    });

    return transport;
  }

  private fileTransport(): DailyRotateFile {
    const { combine, timestamp, json, errors } = format;
    const transport = new DailyRotateFile({
      level: 'info',
      dirname: join(__dirname, '../../../assets/logs'),
      filename: `${this.config.serviceName}-log-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d',
      format: combine(
        timestamp(),
        errors({ stack: true }),
        json(),
        format((info) => info)(),
      ),
    });

    return transport;
  }

  getLogger(): Logger {
    return this.logger;
  }
}
