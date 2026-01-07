import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { IsNotEmpty, IsString } from 'class-validator';
import { ValidateEnv } from 'src/shared';

@ValidateEnv()
@Injectable()
export class DbConfig {
  @IsString({ message: `${DbConfig.name} - Uri should be valid Mongo URI` })
  @IsNotEmpty({ message: `${DbConfig.name} - Uri should be valid Mongo URI` })
  readonly uri: string;

  constructor(private readonly configService: NestConfigService) {
    this.uri = this.configService.getOrThrow<string>('db.uri');
  }
}
