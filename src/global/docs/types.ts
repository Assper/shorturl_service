import { Type } from '@nestjs/common';

export type CreateUrlDocParams<TBody = unknown, TResponse = unknown> = {
  body: Type<TBody>;
  response: Type<TResponse>;
};
