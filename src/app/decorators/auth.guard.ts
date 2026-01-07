import {
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  Logger,
  UseGuards,
} from '@nestjs/common';
import { AppConfig } from 'src/global/config';

export const AuthToken = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest();
    const token = req.headers.authorization;
    if (!token) {
      throw new ForbiddenException('Forbidden');
    }
    return token;
  },
);

@Injectable()
export class AuthTokenGuard {
  private readonly logger = new Logger(AuthTokenGuard.name);

  constructor(private readonly config: AppConfig) {}

  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    const token = req.headers['x-api-key'];
    if (token !== this.config.apiToken) {
      this.logger.error(`Invalid token: ${token}`);
      throw new ForbiddenException('Forbidden');
    }
    return true;
  }
}

export const AuthGuard = () => UseGuards(AuthTokenGuard);
