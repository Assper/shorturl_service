import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import request from 'supertest';
import { RootModule } from '../src/root.module';
import { AppConfig } from 'src/global/config';
import { Connection } from 'mongoose';
import { NanoId } from 'src/shared';

describe('ShortUrlController (e2e)', () => {
  const createdUrls = [] as NanoId[];
  let app: INestApplication;
  let apiToken: string;
  let connection: Connection;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [RootModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    const configService = app.get(AppConfig);
    apiToken = configService.apiToken;
    connection = app.get<Connection>('DatabaseConnection');
  });

  afterAll(async () => {
    await connection.collection('urls').deleteMany({
      tag: { $in: createdUrls },
    });
    await app.close();
  });

  describe('POST /', () => {
    it('should create a short url', async () => {
      const url = `https://google.com?q=${Math.random()}`;
      const response = await request(app.getHttpServer())
        .post('/')
        .set('x-api-key', apiToken)
        .send({ url })
        .expect(HttpStatus.CREATED);

      createdUrls.push(response.body.id);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('url', url);
    });

    it('should return 403 if no api key is provided', async () => {
      const url = `https://google.com?q=${Math.random()}`;
      await request(app.getHttpServer())
        .post('/')
        .send({ url })
        .expect(HttpStatus.FORBIDDEN);
    });
  });

  describe('GET /:id', () => {
    it('should redirect to the original url', async () => {
      const url = `https://google.com?q=${Math.random()}`;
      const createResponse = await request(app.getHttpServer())
        .post('/')
        .set('x-api-key', apiToken)
        .send({ url });

      const id = createResponse.body.id;
      createdUrls.push(id);

      const getResponse = await request(app.getHttpServer())
        .get(`/${id}`)
        .expect(HttpStatus.PERMANENT_REDIRECT);

      expect(getResponse.headers.location).toBe(url);
    });

    it('should return 404 if id is not found', async () => {
      await request(app.getHttpServer())
        .get('/not-found')
        .expect(HttpStatus.NOT_FOUND);
    });
  });
});
