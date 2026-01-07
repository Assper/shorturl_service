import { HttpException, HttpStatus, LoggerService } from '@nestjs/common';
import { LogError } from 'src/shared';

type UrlNotFoundErrorParams = {
  context?: Record<string, unknown>;
  logger?: LoggerService;
};

@LogError()
export class UrlNotFoundError extends HttpException {
  readonly logger?: LoggerService;
  readonly context?: Record<string, unknown>;

  constructor(message: string, { context, logger }: UrlNotFoundErrorParams) {
    super(message, HttpStatus.NOT_FOUND);

    this.logger = logger;
    this.context = context;
  }
}
