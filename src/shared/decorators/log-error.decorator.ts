import { Constructor } from '../types';
import { Logger, LoggerService } from '@nestjs/common';

type LogTargetOptions = {
  message: string;
  context?: Record<string, unknown>;
  logger?: LoggerService;
};

export const LogError = () => {
  return ((target: Constructor<any>) => {
    return class extends target {
      constructor(...args: any[]) {
        super(...args);

        const {
          message,
          context,
          logger = new Logger(target.name),
        } = this as unknown as LogTargetOptions;
        logger.error(message, context);
      }
    };
  }) as ClassDecorator;
};
