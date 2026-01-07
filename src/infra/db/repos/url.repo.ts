import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { ShortUrl, UniqueTagError, UrlRepo } from 'src/core';
import { UrlModel } from '../schemas';
import { InjectModel } from '@nestjs/mongoose';
import { NanoId } from 'src/shared';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class UrlRepoIml implements UrlRepo {
  constructor(
    @InjectModel(UrlModel.name) private readonly url: Model<UrlModel>,
  ) {}

  async create(shortUrl: ShortUrl): Promise<ShortUrl> {
    try {
      await this.url.create({
        url: shortUrl.url,
        tag: shortUrl.id,
        shortUrl: shortUrl.shortUrl,
      });
      return shortUrl;
    } catch (e) {
      if (e?.code === 11000) throw new UniqueTagError();
      throw e;
    }
  }

  async getById(id: NanoId): Promise<ShortUrl | null> {
    const model = await this.url.findOne({ tag: id }).lean();
    if (!model) return null;

    return plainToInstance(ShortUrl, {
      id: model.tag,
      url: model.url,
      shortUrl: model.shortUrl,
    } satisfies ShortUrl);
  }
}
