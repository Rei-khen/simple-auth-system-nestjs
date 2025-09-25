import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, '..', 'public')); //untuk set public folder
  app.setBaseViewsDir(join(__dirname, '..', 'views')); //untuk set view engine source
  app.setViewEngine('ejs'); //penggunaan view engine
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
