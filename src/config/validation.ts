/**
 * validationSchema
 *
 * Esquema de validación de variables de entorno.
 *
 * Este esquema asegura que todas las variables críticas para el servicio
 * (base de datos, Redis, JWT/JWKS) estén correctamente definidas.
 *
 * Recomendación: Mantener este archivo actualizado cada vez que se agreguen
 * nuevas variables de entorno críticas para producción.
 */

import * as Joi from 'joi';

export const validationSchema = Joi.object({
  // Entorno de ejecución
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),

  // Puerto del servidor NestJS
  PORT: Joi.number().default(3035),

  // Configuración PostgreSQL
  DB_HOST: Joi.string().required().messages({
    'any.required': '[DATABASE]:[HOST] Variable debe estar definida.',
  }),
  DB_PORT: Joi.number().default(5432).messages({
    'number.base': '[DATABASE]:[PORT] Variable debe tener un número valido',
  }),
  DB_USER: Joi.string().required().messages({
    'any.required': '[DATABASE]:[USER] Variable debe estar definida',
  }),
  DB_PASSWORD: Joi.string().required().messages({
    'any.required': '[DATABASE]:[PASSWORD] Variable debe estar definida',
  }),
  DB_NAME: Joi.string().required().messages({
    'any.required': '[DATABASE]:[NAME] Variable debe estar definida',
  }),
  DB_SSL: Joi.string().required().messages({
    'any.required': '[DATABASE]:[SSL] Variable debe estar definida',
  }),

  // Configuración JWT | JWKS
  AUTH_SERVICE_URL: Joi.string().required().messages({
    'any.required':
      '[AUTH SERVICE]:[URL] Variable es obligatoria para obtener las claves públicas JWT',
  }),
  JWT_ISSUER: Joi.string().required().messages({
    'any.required': '[JWT]:[ISSUER] Variable es obligatoria',
  }),
  JWT_AUDIENCE: Joi.string().required().messages({
    'any.required': '[JWT]:[AUDIENCE] Variable es obligatoria',
  }),

  // Configuración Redis
  REDIS_HOST: Joi.string().required().messages({
    'any.required': '[REDIS]:[HOST] Variable debe estar definida',
  }),
  REDIS_PORT: Joi.number().default(6379).messages({
    'number.base': '[REDIS]:[PORT] Variable debe ser un número válido',
  }),
  REDIS_USERNAME: Joi.string().required().messages({
    'any.required': '[REDIS]:[USERNAME] Variable debe estar definida',
  }),
  REDIS_PASSWORD: Joi.string().required().messages({
    'any.required': '[REDIS]:[PASSWORD] Variable debe estar definida',
  }),
  REDIS_DB: Joi.string().required().messages({
    'any.required': '[REDIS]:[DB] Variable debe estar definida',
  }),

  // Configuración RabbitMQ
  RABBITMQ_URI: Joi.string().uri().required().messages({
    'any.required': '[RABBITMQ]:[URI] Variable debe estar definida',
  }),
  RABBITMQ_EXCHANGE: Joi.string().required().messages({
    'any.required': '[RABBITMQ]:[EXCHANGE] Variable debe estar definida',
  }),
  RABBITMQ_PUBLISH_RETRIES: Joi.number().required().messages({
    'any.required': '[RABBITMQ]:[PUBLISH RETRIES] Variable debe estar definida',
    'number.base': '[RABBITMQ]:[PUBLISH RETRIES] Variable debe ser un número válido',
  }),
  RABBITMQ_RETRY_DELAY: Joi.number().required().messages({
    'any.required': '[RABBITMQ]:[RETRY DELAY] Variable debe estar definida',
    'number.base': '[RABBITMQ]:[RETRY DELAY] Variable debe ser un número válido',
  }),

  // Configuración Rate Limiting
  RATE_LIMIT_TTL: Joi.number().required().messages({
    'any.required': '[RATE LIMIT]:[TTL] Variable debe estar definida',
    'number.base': '[RATE LIMIT][TTL] Variable debe ser un número válido',
  }),
  RATE_LIMIT_MAX: Joi.number().required().messages({
    'any.required': '[RATE LIMIT][MAX] Variable debe estar definida',
    'number.base': '[RATE LIMIT][MAX] Variable debe ser un número válido',
  }),
});
