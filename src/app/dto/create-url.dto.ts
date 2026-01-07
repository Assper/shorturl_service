import { IsUrl } from 'class-validator';
import { UrlProperty } from 'src/global/docs';

export class CreateUrlDto {
  @UrlProperty()
  @IsUrl()
  readonly url: string;
}
