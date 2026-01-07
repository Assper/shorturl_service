import { Module } from '@nestjs/common';
import { CacheModule as CacheManagerModule } from '@nestjs/cache-manager';
import { CACHE_REPO } from 'src/core';
import { CacheService } from './cache.service';

const providers = [
  {
    provide: CACHE_REPO,
    useClass: CacheService,
  },
];

@Module({
  imports: [CacheManagerModule.register()],
  providers,
  exports: providers,
})
export class CacheModule {}
