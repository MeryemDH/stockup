/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Core NestJS - Used to create the Nest application
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app/app.module';

//Security middleware
import helmet from 'helmet';

//Validation
import { ValidationPipe } from '@nestjs/common';

//common
import { SuccessResponseInterceptor } from './common/interceptors/success-response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TrimPipe } from './common/pipes/trim.pipe';
import { setupSwagger } from './config/swagger.config';
import cookieParser from 'cookie-parser';

/* -------------------------------------------------------------------------- */
/*                               Bootstrap App                                */
/* -------------------------------------------------------------------------- */

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /* ------------------------------------------------------------------------ */
  /*                                 Security middleware                      */
  /* ------------------------------------------------------------------------ */

  /**
   * Helmet automatically sets secure HTTP headers:
   * - Protects against XSS attacks
   * - Prevents click jacking
   * - Hides certain server information
   */
  app.use(helmet());

  /* ------------------------------------------------------------------------ */
  /*                              Global Prefix                               */
  /* ------------------------------------------------------------------------ */

  /**
   * Adds a global prefix to all routes
   * Example:
   * http://localhost:3000/api/v1/users
   */
  app.setGlobalPrefix(process.env.GLOBAL_PREFIX || 'api/v1');

  /* ------------------------------------------------------------------------ */
  /*                                   CORS                                   */
  /* ------------------------------------------------------------------------ */

  /**
   * Enables Cross-Origin Resource Sharing (CORS)
   * Allows frontend applications to access the API
   */
  app.enableCors({
    origin: [process.env.FRONTEND_URL],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 600,
  });

  /* ------------------------------------------------------------------------ */
  /*                                Cookies                                  */
  /* ------------------------------------------------------------------------ */

  /**
   * Cookie parser middleware - MUST be registered early
   * Parses Cookie header and populates req.cookies
   * Needed BEFORE pipes, interceptors, and routes
   */
  app.use(cookieParser());

  /* ------------------------------------------------------------------------ */
  /*                            Validation                             */
  /* ------------------------------------------------------------------------ */

  /**
   * Enables global request validation using class-validator decorators
   *
   * Options:
   * - whitelist: strips properties not defined in the DTO
   * - forbidNonWhitelisted: throws an error if unknown properties exist
   * - transform: automatically transforms payloads to DTO instances
   */
  app.useGlobalPipes(
    new TrimPipe(),
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  /* ------------------------------------------------------------------------ */
  /*                            Response Interceptor                          */
  /* ------------------------------------------------------------------------ */

  /**
   * Adds a global interceptor to format the response
   */

  app.useGlobalInterceptors(new SuccessResponseInterceptor(new Reflector()));

  /* ------------------------------------------------------------------------ */
  /*                            Exception Filter                       ,      */
  /* ------------------------------------------------------------------------ */

  /**
   * Adds a global filter to handle HTTP exceptions
   */

  app.useGlobalFilters(new HttpExceptionFilter());

  /* ------------------------------------------------------------------------ */
  /*                                Swagger                                  */
  /* ------------------------------------------------------------------------ */

  setupSwagger(app);

  /* ------------------------------------------------------------------------ */
  /*                                Start Server                              */
  /* ------------------------------------------------------------------------ */

  await app.listen(process.env.PORT ?? 3000);

  /**
   * Useful log to confirm the server is running
   */
  console.log(
    `🚀 Server running at http://localhost:${process.env.PORT}/${process.env.GLOBAL_PREFIX}`,
  );
  console.log(`📚 Swagger running at : http://localhost:3000/docs`);
}

/* -------------------------------------------------------------------------- */
/*                                 Run App                                    */
/* -------------------------------------------------------------------------- */
void bootstrap();
