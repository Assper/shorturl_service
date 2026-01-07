import { Global, Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { config } from './config';
import { AppConfig } from './app.config';
import { DbConfig } from './db.config';

const configs = [AppConfig, DbConfig];

@Global()
@Module({
  imports: [NestConfigModule.forRoot({ load: [config] })],
  providers: [...configs],
  exports: [...configs],
})
export class ConfigModule {}
