/** */

import { RabbitMQConfig } from '@golevelup/nestjs-rabbitmq';
import { ConfigService } from '@nestjs/config';

export const rabbitMQConfig = (configService: ConfigService): RabbitMQConfig => ({
  uri: configService.getOrThrow<string>('RABBITMQ_URI'), // URI de conexión a RabbitMQ

  /** Configuración del exchange principal */
  exchanges: [
    {
      name: configService.getOrThrow<string>('RABBITMQ_EXCHANGE'),
      type: 'topic', // Permite routing basado en patterns
      options: {
        durable: true, // Sobrevive a reinicios de RabbitMQ
        autoDelete: false, // No se elimina cuando hay bindings
        arguments: {
          /* Tiempo en el que se descartan mensajes */
          'x-message-ttl': 86400000, // 1 día (en ms)
        },
      },
    },
  ],

  /* Opciones de inicialización de conexión */
  connectionInitOptions: {
    wait: true, // Espera conexión antes de consumir
    timeout: 10000, // 10 segundos de timeout
    reject: true, // Rechazar si no se puede conectar
  },
  prefetchCount: 10,
  /* Opciones de gestión de conexión */
  connectionManagerOptions: {
    heartbeatIntervalInSeconds: 15,
    reconnectTimeInSeconds: 30,
  },
});
