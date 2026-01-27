<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# 🛡️ Servicio de Auditoría (Audit Microservice)

Bienvenido al repositorio del **Servicio de Auditoría** para la plataforma SYSGTE. Este microservicio es el encargado de capturar, procesar y almacenar de manera persistente todos los eventos críticos y cambios en la infraestructura de telecomunicaciones, garantizando la trazabilidad y seguridad de las operaciones.

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Características Principales](#-características-principales)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Variables de Entorno](#-variables-de-entorno)
- [Ejecución](#-ejecución)
- [Testing](#-testing)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Módulos Principales](#-módulos-principales)
- [Documentación de API](#-documentación-de-api)
- [Soporte](#-soporte)

---

## 📖 Descripción General

El **Servicio de Auditoría** es un componente fundamental en la arquitectura de microservicios de SYSGTE. Su función principal es actuar como un **consumidor de eventos** (Event Consumer) que escucha las notificaciones emitidas por otros servicios (como el servicio de Manholes, Postes, Ubicaciones, etc.) a través de **RabbitMQ**.

Una vez capturado un evento, el servicio lo procesa y lo almacena en una base de datos **PostgreSQL**, creando un historial inmutable de acciones. Además, expone una **API REST** segura para que los administradores y auditores puedan consultar, filtrar y analizar estos registros.

---

## ✨ Características Principales

- **Arquitectura Orientada a Eventos (EDA)**: Desacoplamiento total mediante el uso de RabbitMQ para la ingesta de eventos.
- **Persistencia Robusta**: Almacenamiento estructurado en PostgreSQL utilizando TypeORM.
- **Seguridad Avanzada**:
  - Autenticación JWT con validación de firma y expiración.
  - **Whitelist de Tokens en Redis**: Revocación inmediata de tokens y control de sesiones activas.
  - **Helmet**: Protección de cabeceras HTTP.
  - **Rate Limiting**: Protección contra ataques de fuerza bruta y DoS.
  - **Sanitización de Datos**: Prevención de inyección NoSQL y XSS.
- **Consultas Avanzadas**: API REST con soporte para filtrado dinámico, paginación y búsqueda por rangos de fecha.
- **Escalabilidad**: Diseño stateless (excepto por la conexión a Redis/DB) que permite escalado horizontal.
- **Documentación Automática**: Integración con Swagger/OpenAPI.

---

## 🏗️ Arquitectura del Sistema

El servicio sigue una arquitectura hexagonal simplificada, organizada por módulos de dominio.

### Flujo de Datos

1.  **Ingesta**: Los microservicios de infraestructura publican eventos (ej. `audit.pole.created`) en el exchange `infra_exchange` de RabbitMQ.
2.  **Consumo**: Los **Listeners** del servicio de auditoría (`PoleEventListener`, `ManholeListener`, etc.) reciben los mensajes.
3.  **Procesamiento y Persistencia**: `InfraAuditService` procesa el payload y lo guarda en la tabla `historial` de PostgreSQL.
4.  **Consulta**: Los clientes (Frontend/Backoffice) consumen la API REST (`GET /api/v1/infrastructure-audit`) para visualizar los logs.
5.  **Seguridad**: Cada petición REST es interceptada por `JwtAuthGuard` y `JwtWhitelistGuard` (Redis) antes de llegar al controlador.

---

## ✅ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js**: v18 o superior.
- **npm**: v9 o superior.
- **Docker** y **Docker Compose**: Para levantar las dependencias (RabbitMQ, Redis, PostgreSQL).
- **NestJS CLI**: (Opcional) `npm i -g @nestjs/cli`.

---

## 🚀 Instalación y Configuración

1.  **Clonar el repositorio**

    ```bash
    git clone https://github.com/dffernandez11/auditor-service.git
    cd auditor-service
    ```

2.  **Instalar dependencias**

    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno**

    Copia el archivo de ejemplo `.env.example` (si existe) o crea un archivo `.env` en la raíz del proyecto basándote en la siguiente sección.

---

## ⚙️ Variables de Entorno

El servicio utiliza `Joi` para validar las variables de entorno al inicio. Si falta alguna variable crítica, el servicio no arrancará.

### Base de Datos (PostgreSQL)

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `DB_HOST` | Host de la base de datos | `localhost` |
| `DB_PORT` | Puerto de la base de datos | `5432` |
| `DB_USER` | Usuario de la base de datos | `postgres` |
| `DB_PASSWORD` | Contraseña del usuario | `Secreto123` |
| `DB_NAME` | Nombre de la base de datos | `auditoria_db` |
| `DB_SSL` | Habilitar SSL (true/false) | `false` |

### Autenticación (JWT & Auth Service)

| Variable           | Descripción                                   | Ejemplo                        |
| ------------------ | --------------------------------------------- | ------------------------------ |
| `AUTH_SERVICE_URL` | URL del servicio de autenticación (para JWKS) | `http://localhost:3031/api/v1` |
| `JWT_ISSUER`       | Emisor esperado del token                     | `user-auth-service`            |
| `JWT_AUDIENCE`     | Audiencia esperada del token                  | `internal-service`             |

### Redis (Caché & Whitelist)

| Variable         | Descripción                      | Ejemplo     |
| ---------------- | -------------------------------- | ----------- |
| `REDIS_HOST`     | Host de Redis                    | `localhost` |
| `REDIS_PORT`     | Puerto de Redis                  | `6379`      |
| `REDIS_USERNAME` | Usuario (si aplica)              | `default`   |
| `REDIS_PASSWORD` | Contraseña                       | `RedisPass` |
| `REDIS_DB`       | Índice de la base de datos Redis | `0`         |

### RabbitMQ (Mensajería)

| Variable                   | Descripción                 | Ejemplo                           |
| -------------------------- | --------------------------- | --------------------------------- |
| `RABBITMQ_URI`             | URI de conexión completa    | `amqp://user:pass@localhost:5672` |
| `RABBITMQ_EXCHANGE`        | Nombre del exchange         | `infra_exchange`                  |
| `RABBITMQ_PUBLISH_RETRIES` | Reintentos de publicación   | `3`                               |
| `RABBITMQ_RETRY_DELAY`     | Delay entre reintentos (ms) | `1000`                            |

### Seguridad y Entorno

| Variable          | Descripción                                        | Ejemplo                 |
| ----------------- | -------------------------------------------------- | ----------------------- |
| `PORT`            | Puerto del servicio                                | `3036`                  |
| `NODE_ENV`        | Entorno (`development`, `production`)              | `development`           |
| `API_PREFIX`      | Prefijo global de la API                           | `api/v1`                |
| `ALLOWED_ORIGINS` | Orígenes permitidos para CORS (separados por coma) | `http://localhost:3000` |
| `RATE_LIMIT_TTL`  | Ventana de tiempo para rate limit (segundos)       | `60`                    |
| `RATE_LIMIT_MAX`  | Máximo de peticiones por ventana                   | `10`                    |

---

## ▶️ Ejecución

### Desarrollo

```bash
# Iniciar en modo watch (recomendado para desarrollo)
npm run start:dev

# Iniciar en modo normal
npm run start
```

### Producción

```bash
# Construir el proyecto
npm run build

# Iniciar la versión compilada
npm run start:prod
```

La aplicación estará disponible en `http://localhost:6000/api/v1` (por defecto).

---

## 🧪 Testing

```bash
# Ejecutar pruebas unitarias
npm run test

# Ejecutar pruebas E2E (End-to-End)
npm run test:e2e

# Ver cobertura de pruebas
npm run test:cov
```

---

## 📂 Estructura del Proyecto

```
src/
├── auth/                 # Módulo de Autenticación
│   ├── guard/            # Guards (JWT, Whitelist)
│   ├── strategies/       # Estrategias Passport
│   └── services/         # Servicios de validación de tokens
├── common/               # Utilidades compartidas (Filtros, Middleware)
├── config/               # Configuraciones (TypeORM, RabbitMQ, Joi)
├── infrastructure-audit/ # Módulo Principal de Auditoría
│   ├── dto/              # Objetos de Transferencia de Datos
│   ├── entities/         # Entidades de Base de Datos
│   ├── listeners/        # Listeners de eventos RabbitMQ
│   └── ...controller.ts  # Controladores REST
├── rabbitmq/             # Módulo de conexión a RabbitMQ
├── redis/                # Módulo de conexión a Redis
├── app.module.ts         # Módulo Raíz
└── main.ts               # Punto de entrada (Bootstrap)
```

---

## 🧩 Módulos Principales

### 1. `InfrastructureAuditModule`

Es el corazón del servicio. Contiene:

- **Controlador**: Maneja las peticiones HTTP GET para consultar logs.
- **Servicio**: Lógica de negocio para guardar y consultar eventos.
- **Listeners**: Clases dedicadas (`PoleEventListener`, etc.) que reaccionan a eventos específicos de RabbitMQ.

### 2. `AuthModule`

Encargado de la seguridad. Valida los tokens JWT entrantes contra el servicio de autenticación (vía clave pública/JWKS) y verifica su validez contra la Whitelist en Redis. **No genera tokens**, solo los valida.

### 3. `RabbitmqModule`

Configura la conexión asíncrona con el bus de eventos utilizando `@golevelup/nestjs-rabbitmq`.

### 4. `RedisCacheModule` (Global)

Provee una instancia compartida de Redis para toda la aplicación, utilizada principalmente por los Guards de autenticación.

---

## 📚 Documentación de API

La documentación detallada de los endpoints, incluyendo ejemplos de peticiones y respuestas, se encuentra en:

👉 [**AUDITOR_API_DOCUMENTATION.md**](./AUDITOR_API_DOCUMENTATION.md)

Además, si el servicio se ejecuta en modo `development`, puedes acceder a la interfaz interactiva de **Swagger** en:

`http://localhost:6000/api/v1/docs`

---

## 🤝 Soporte

Para dudas, reportes de bugs o sugerencias, por favor contactar al equipo de desarrollo backend o abrir un issue en el repositorio.

---

<p align="center">
  Hecho con ❤️ por el equipo de Desarrollo - SYSGTE
</p>
