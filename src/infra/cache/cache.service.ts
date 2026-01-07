import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import type { CacheRepo } from 'src/core';

@Injectable()
export class CacheService implements CacheRepo {
  private readonly logger = new Logger(CacheService.name);

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await this.cacheManager.get<T>(key);
      return value ?? null;
    } catch (error) {
      this.logger.error(`Error fetching from cache: ${error}`);
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await this.cacheManager.set(key, value);
    } catch (error) {
      this.logger.error(`Error setting in cache: ${error}`);
    }
  }
}
