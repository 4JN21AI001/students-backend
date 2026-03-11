import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

 app.enableCors({
  // Add your specific Netlify URL here
  origin: [
    'http://localhost:3000', 
    'https://stupendous-rabanadas-0f79e6.netlify.app' // Your actual site
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
});

  // Auto-validate all incoming request bodies using class-validator decorators
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // Strip unknown properties
      forbidNonWhitelisted: true,
      transform: true,       // Auto-convert types (e.g. string "21" → number 21)
    }),
  );

  // Global prefix: all routes will be /api/...
  app.setGlobalPrefix('api');

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`\n🚀 Server running at http://localhost:${port}/api`);
  console.log(`📋 Students API  →  http://localhost:${port}/api/students\n`);
}

bootstrap();
