import { Inject, Injectable } from '@nestjs/common';
import { ShortUrlService } from '../services';
import type { CacheRepo } from '../interface';
import { ShortUrl } from '../models';
import { CACHE_REPO } from '../provider.tokens';

@Injectable()
export class CreateUrlUseCase {
  constructor(
    private readonly shortUrl: ShortUrlService,
    @Inject(CACHE_REPO) private readonly cache: CacheRepo,
  ) {}

  async exec(url: string): Promise<ShortUrl> {
    const shorten = await this.shortUrl.create(url);
    await this.cache.set(shorten.id, shorten);
    return shorten;
  }
}
