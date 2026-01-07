import { Module } from '@nestjs/common';
import { ConfigModule } from './global/config';
import { AppModule } from './app';
import { CoreModule } from './core';
import { DbModule } from './infra/db';
import { CacheModule } from './infra/cache';
import { LoggerModule } from './global/logger/logger.module';

@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    CoreModule.register([DbModule, CacheModule]),
    AppModule,
  ],
})
export class RootModule {}
