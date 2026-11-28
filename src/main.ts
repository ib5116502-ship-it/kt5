import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Включаем валидацию DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Настройка Swagger
  const config = new DocumentBuilder()
    .setTitle('Social Network API')
    .setDescription('API с PostgreSQL и MongoDB')
    .setVersion('1.0')
    .addBearerAuth() // Кнопка Authorize для JWT
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Приложение запущено: http://localhost:3000');
  console.log('Swagger документация: http://localhost:3000/api');
}
bootstrap();






