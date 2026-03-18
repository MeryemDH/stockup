/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

/* ------------------------------------------------------------------------ */
/*                                Swagger Config                            */
/* ------------------------------------------------------------------------ */

/**
 * Sets up Swagger documentation for the StockUp API.
 *
 * The function creates a new DocumentBuilder instance and configures it with the API title, description, version, and a single server.
 * If the environment is not 'production', it writes the Swagger document to a file named 'swagger.json'.
 * Finally, it sets up the Swagger module with the application, passing in the document and configuration options.
 */
export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('StockUp API Documentation')
    .setDescription('Documentation for the StockUp NestJS core API')
    .setVersion('1.0')
    .addServer('http://localhost:3000', 'Local')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'Authorization',
      in: 'header',
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);

  if (process.env.NODE_ENV !== 'production') {
    writeFileSync('./swagger.json', JSON.stringify(document, null, 2));
  }

  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
    },
    customSiteTitle: 'StockUp API Documentation',
  });
}
