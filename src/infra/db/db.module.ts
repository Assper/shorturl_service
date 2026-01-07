import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UrlModel, UrlSchema } from './schemas';
import { UrlRepoIml } from './repos';
import { URL_REPO } from 'src/core';
import { DbConfig } from 'src/global/config';

const providers = [
  {
    provide: URL_REPO,
    useClass: UrlRepoIml,
  },
];

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: (config: DbConfig) => ({
        uri: config.uri,
      }),
      inject: [DbConfig],
    }),
    MongooseModule.forFeature([{ name: UrlModel.name, schema: UrlSchema }]),
  ],
  providers: providers,
  exports: providers,
})
export class DbModule {}
