import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { CreateUrlUseCase, GetUrlUseCase, ShortUrl } from 'src/core';
import { IdDto } from '../dto/id.dto';
import { CreateUrlDto } from '../dto/create-url.dto';
import type { Response } from 'express';
import { AuthGuard } from '../decorators/auth.guard';
import { CreateUrlDoc, GetUrlDoc } from 'src/global/docs';

@Controller()
export class ShortUrlController {
  constructor(
    private readonly createUrl: CreateUrlUseCase,
    private readonly getUrl: GetUrlUseCase,
  ) {}

  @AuthGuard()
  @Post()
  @CreateUrlDoc({ body: CreateUrlDto, response: ShortUrl })
  async create(@Body() dto: CreateUrlDto) {
    const url = await this.createUrl.exec(dto.url);
    return url;
  }

  @Get()
  healthcheck() {
    return { status: 'ok' };
  }

  @Get(':id')
  @HttpCode(HttpStatus.PERMANENT_REDIRECT)
  @GetUrlDoc()
  async get(@Param() dto: IdDto, @Res() res: Response) {
    const url = await this.getUrl.exec(dto.id);
    res.redirect(HttpStatus.PERMANENT_REDIRECT, url.url);
  }
}
