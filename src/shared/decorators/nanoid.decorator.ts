import { applyDecorators } from '@nestjs/common';
import { IsNotEmpty, IsString, ValidationOptions } from 'class-validator';

export const IsNanoId = (options?: ValidationOptions) =>
  applyDecorators(IsString(options), IsNotEmpty(options));
