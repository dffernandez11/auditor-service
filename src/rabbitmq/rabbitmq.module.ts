import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';

import { rabbitMQConfig } from '../config/rabbitmq.config';

@Module({
  imports: [
    ConfigModule,

    // RabbitMQ (configuración desde rabbitmq.config.ts)
    RabbitMQModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: rabbitMQConfig,
    }),
  ],
  exports: [RabbitMQModule],
})
export class RabbitmqModule {}
