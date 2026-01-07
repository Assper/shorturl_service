import { ShortUrlIdProperty } from 'src/global/docs';
import { IsNanoId, type NanoId } from 'src/shared';

export class IdDto {
  @ShortUrlIdProperty()
  @IsNanoId()
  readonly id: NanoId;
}
