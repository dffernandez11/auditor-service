import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

import { validationSchema } from './config/validation';
import { typeOrmConfig } from './config/typeorm.config';
import { createThrottlerConfig } from './config/throttler.config';

import { AuthModule } from './auth/auth.module';
import { AuditModule } from './infrastructure-audit/infrastructure-audit.module';
import { RabbitmqModule } from './rabbitmq/rabbitmq.module';
import { RedisCacheModule } from './redis/redis-cache.module';

@Module({
  imports: [
    // Configuración global
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: validationSchema,
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createThrottlerConfig,
    }),

    // Conexión a PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeOrmConfig,
    }),

    // Módulo de Redis
    RedisCacheModule,
    // Módulo de Autenticación
    AuthModule,
    // Módulo de Auditoría
    AuditModule,
    // Módulo de RabbitMQ
    RabbitmqModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
