import { DynamicModule, ForwardReference, Type } from '@nestjs/common';
import { CreateUrlUseCase, GetUrlUseCase } from './use-case';
import { ShortUrlService } from './services';

type ImportModule =
  | Type<any>
  | DynamicModule
  | Promise<DynamicModule>
  | ForwardReference;

export class CoreModule {
  static register(imports: ImportModule[]): DynamicModule {
    return {
      global: true,
      module: CoreModule,
      imports,
      providers: [CreateUrlUseCase, GetUrlUseCase, ShortUrlService],
      exports: [CreateUrlUseCase, GetUrlUseCase],
    };
  }
}
