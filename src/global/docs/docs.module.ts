import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export class DocsModule {
  static init(app: INestApplication): void {
    const config = new DocumentBuilder()
      .setTitle('Short URL')
      .setDescription('Service for creating short URLs')
      .setVersion('1.0')
      .addTag('shorturl')
      .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, documentFactory);
  }
}
