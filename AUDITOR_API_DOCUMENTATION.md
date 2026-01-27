# 📑 Documentación API - Servicio de Auditoría

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Autenticación](#autenticación)
- [Endpoints](#endpoints)
- [Modelos de Datos](#modelos-de-datos)
- [Códigos de Respuesta](#códigos-de-respuesta)

---

## 📖 Descripción General

El **Servicio de Auditoría** permite consultar el historial de cambios realizados en la infraestructura de telecomunicaciones (postes, recámaras, ubicaciones, etc.). Esta API está diseñada para ser consumida por aplicaciones frontend que requieran mostrar trazas de auditoría.

---

## 🔐 Autenticación

Todos los endpoints requieren autenticación mediante **JWT Bearer Token**. El token debe ser enviado en el header `Authorization`.

### Header Requerido

```http
Authorization: Bearer <TU_TOKEN_JWT>
```

---

## 🌐 Endpoints

### Base URL

```
http://localhost:6000/api/v1
```

---

### `GET /infrastructure-audit`

Obtiene el listado paginado de eventos de auditoría. Permite filtrar por usuario, tipo de entidad, tipo de evento y rango de fechas.

#### Parámetros de Consulta (Query Params)

| Parámetro   | Tipo     | Requerido | Descripción                                             | Ejemplo                |
| ----------- | -------- | --------- | ------------------------------------------------------- | ---------------------- |
| `page`      | `number` | No        | Número de página (default: `1`)                         | `1`                    |
| `limit`     | `number` | No        | Cantidad de elementos por página (default: `10`)        | `10`                   |
| `username`  | `string` | No        | Filtrar por nombre de usuario exacto                    | `jperez`               |
| `source`    | `string` | No        | Filtrar por tipo de entidad (ej: `POSTES`, `RECAMARAS`) | `POSTES`               |
| `eventType` | `string` | No        | Filtrar por tipo de evento (`INSERT`, `UPDATE`)         | `INSERT`               |
| `startDate` | `string` | No        | Fecha inicio del rango (ISO 8601)                       | `2026-01-01T00:00:00Z` |
| `endDate`   | `string` | No        | Fecha fin del rango (ISO 8601)                          | `2026-01-31T23:59:59Z` |

#### Respuesta Exitosa (200 OK)

La respuesta incluye un objeto con dos propiedades principales: `data` (lista de eventos) y `meta` (información de paginación).

```json
{
  "data": [
    {
      "eventId": "550e8400-e29b-41d4-a716-446655440000",
      "createdAt": "2026-01-26T14:35:00Z",
      "username": "juan.perez",
      "type": "INSERT",
      "source": "POSTES",
      "payload": {
        "id": "123",
        "serialNumber": "P-001",
        "height": 12.5,
        "material": "CONCRETO",
        "status": "ACTIVO"
      }
    },
    {
      "eventId": "660e8400-e29b-41d4-a716-446655440001",
      "createdAt": "2026-01-26T15:20:00Z",
      "username": "maria.garcia",
      "type": "UPDATE",
      "source": "RECAMARAS",
      "payload": {
        "id": "456",
        "serialNumber": "R-002",
        "length": 2.5,
        "bg_id": "BG-99"
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

#### Ejemplos de Petición

**1. Consulta básica (paginada):**

```http
GET /api/v1/infrastructure-audit?page=1&limit=10
```

**2. Filtrar por usuario:**

```http
GET /api/v1/infrastructure-audit?username=juan.perez
```

**3. Filtrar por rango de fechas:**

```http
GET /api/v1/infrastructure-audit?startDate=2026-01-01T00:00:00Z&endDate=2026-01-31T23:59:59Z
```

**4. Filtros combinados:**

```http
GET /api/v1/infrastructure-audit?source=POSTES&eventType=INSERT&limit=20
```

---

## 📦 Modelos de Datos

Tipos TypeScript recomendados para la integración en Frontend.

### Interfaz de Respuesta (Response)

```typescript
export interface PaginatedAuditResponse {
  data: AuditEvent[];
  meta: PaginationMeta;
}

export interface AuditEvent {
  eventId: string;
  createdAt: string; // ISO 8601 Date String
  username: string;
  type: 'INSERT' | 'UPDATE';
  source: string;
  payload: Record<string, any>; // Estructura variable según la entidad
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
```

### Enumeración de Entidades (`source`)

Estos son los valores posibles que puede tomar el campo `source` y que se pueden usar para filtrar:

- `POSTES`
- `RECAMARAS`
- `UBICACION`
- `APOYOS-POSTES`
- `APOYOS-RECAMARAS`

---

## 📊 Códigos de Respuesta

| Código | Significado  | Descripción                                               |
| ------ | ------------ | --------------------------------------------------------- |
| `200`  | OK           | La consulta se realizó con éxito.                         |
| `400`  | Bad Request  | Parámetros inválidos (ej: fecha mal formada, página < 1). |
| `401`  | Unauthorized | No se envió token, el token es inválido o expiró.         |
| `500`  | Server Error | Error interno del servidor.                               |
