import { NanoId } from 'src/shared';
import { ShortUrl } from '../models';

export interface UrlRepo {
  create(url: ShortUrl): Promise<ShortUrl>;
  getById(id: NanoId): Promise<ShortUrl | null>;
}
