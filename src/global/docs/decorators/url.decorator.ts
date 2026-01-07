import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiHeader,
  ApiParam,
  ApiPermanentRedirectResponse,
  ApiProperty,
} from '@nestjs/swagger';
import { CreateUrlDocParams } from '../types';

export const ShortUrlIdProperty = () =>
  ApiProperty({
    description: 'The ID (tag) of the short URL',
    example: 'zWaokc7',
    type: String,
    required: true,
  });

export const ShortUrlIdParam = () =>
  ApiParam({
    name: 'id',
    description: 'The ID of the URL',
    example: 'zWaokc7',
    required: true,
    type: String,
  });

export const UrlProperty = () =>
  ApiProperty({
    description: 'The original URL',
    example: 'https://verylongdomain.com/verylongurl/withpaths?and=params',
    type: String,
    required: true,
  });

export const ShortUrlProperty = () =>
  ApiProperty({
    description: 'Short URL (domain + ID)',
    example: 'https://shorturl.com/zWaokc7',
    type: String,
    required: true,
  });

export const CreateUrlDoc = <TBody, TResponse>({
  body,
  response,
}: CreateUrlDocParams<TBody, TResponse>) =>
  applyDecorators(
    ApiBody({
      type: body,
      description: 'The URL to shorten',
      required: true,
    }),
    ApiCreatedResponse({
      description: 'The shortened URL',
      type: response,
    }),
    ApiHeader({
      description: 'Auth token',
      name: 'x-api-key',
      required: true,
    }),
  );

export const GetUrlDoc = () =>
  applyDecorators(
    ShortUrlIdParam(),
    ApiPermanentRedirectResponse({
      description: 'Redirect to the original URL',
    }),
  );
