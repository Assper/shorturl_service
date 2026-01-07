import { IsUrl } from 'class-validator';
import {
  ShortUrlIdProperty,
  ShortUrlProperty,
  UrlProperty,
} from 'src/global/docs';
import { IsNanoId } from 'src/shared';

export class ShortUrl {
  @ShortUrlIdProperty()
  @IsNanoId()
  readonly id: string;

  @UrlProperty()
  @IsUrl({ require_tld: false })
  readonly url: string;

  @ShortUrlProperty()
  @IsUrl({ require_tld: false })
  readonly shortUrl: string;
}
