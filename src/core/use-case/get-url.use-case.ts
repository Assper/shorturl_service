import { Inject, Injectable } from '@nestjs/common';
import { ShortUrlService } from '../services';
import type { CacheRepo } from '../interface';
import { NanoId } from 'src/shared';
import { ShortUrl } from '../models';
import { CACHE_REPO } from '../provider.tokens';

@Injectable()
export class GetUrlUseCase {
  constructor(
    private readonly shortUrl: ShortUrlService,
    @Inject(CACHE_REPO) private readonly cache: CacheRepo,
  ) {}

  async exec(id: NanoId): Promise<ShortUrl> {
    let shorten = await this.cache.get<ShortUrl>(id);
    if (shorten) return shorten;

    shorten = await this.shortUrl.getById(id);
    await this.cache.set(shorten.id, shorten);
    return shorten;
  }
}
