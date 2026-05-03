import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS enable connect frontend
  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      // strips properties that dont have decorators
      forbidNonWhitelisted: true,
      transform: true,
      // automatically transform payload to be typed according to their dto classes

      disableErrorMessages: false,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
