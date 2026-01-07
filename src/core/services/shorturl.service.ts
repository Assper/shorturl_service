import {
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { NanoId, Url } from 'src/shared';
import { ShortUrl } from '../models';
import type { UrlRepo } from '../interface';
import { URL_REPO } from '../provider.tokens';
import { nanoid } from 'nanoid';
import { UniqueTagError, UrlNotFoundError } from '../errors';
import { AppConfig } from 'src/global/config';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ShortUrlService {
  private readonly logger = new Logger(ShortUrlService.name);

  constructor(
    @Inject(URL_REPO) private readonly urlRepo: UrlRepo,
    private readonly config: AppConfig,
  ) {}

  async create(url: Url): Promise<ShortUrl> {
    try {
      const id = nanoid(9);
      const shortUrl = plainToInstance(ShortUrl, {
        id,
        url,
        shortUrl: `${this.config.domain}/${id}`,
      } satisfies ShortUrl);
      return this.urlRepo.create(shortUrl);
    } catch (e) {
      if (e instanceof UniqueTagError) {
        this.logger.warn('UniqueTagError occurred while creating short URL');
        return this.create(url);
      }

      this.logger.error('Error occurred while creating short URL', e);
      throw new InternalServerErrorException(e);
    }
  }

  async getById(id: NanoId): Promise<ShortUrl> {
    const url = await this.urlRepo.getById(id);
    if (!url) {
      throw new UrlNotFoundError(`Url not found for id: ${id}`, {
        context: { id },
        logger: this.logger,
      });
    }
    return url;
  }
}
