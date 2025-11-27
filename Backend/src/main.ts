/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   // Active CORS pour permettre les requêtes depuis le frontend
  app.enableCors({
    origin: 'http://localhost:3000', // ton frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('API Gestion des Utilisateurs')
    .setDescription('API CRUD Documentation protocolaire')
    .setVersion('1.0')
    .addTag('users', 'Opérations CRUD sur les utilisateurs')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(3001);

  console.log('API lancée sur http://localhost:3001');
  console.log('Documentation Swagger disponible sur http://localhost:3001/api-docs');
}
bootstrap();
