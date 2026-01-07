import { NestFactory } from '@nestjs/core';
import { RootModule } from './root.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocsModule } from './global/docs/docs.module';
import { AppLogger } from './global/logger/app.logger';
import { AppConfig } from './global/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(RootModule, {
    bufferLogs: true,
    cors: true,
  });
  app.use(helmet());
  app.set('trust proxy', 'loopback');

  DocsModule.init(app);

  const config = await app.resolve(AppConfig);
  const logger = await app.resolve(AppLogger);
  app.useLogger(logger);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      stopAtFirstError: true,
    }),
  );

  await app.listen(config.port);
}
bootstrap().catch(console.error);
