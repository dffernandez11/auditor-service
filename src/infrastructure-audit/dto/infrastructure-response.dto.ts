import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO de respuesta para un evento de auditoría individual
 *
 * @description - Representa un evento de auditoría con toda su información
 */
export class AuditResponseDto {
  /** ID único del evento */
  @ApiProperty({
    description: 'ID único del evento',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  eventId: string;

  /** Fecha y hora en que ocurrió el evento */
  @ApiProperty({
    description: 'Fecha y hora en que ocurrió el evento',
    example: '2026-01-26T14:35:00Z',
  })
  createdAt: Date;

  /** Usuario que realizó la acción */
  @ApiProperty({
    description: 'Usuario que realizó la acción',
    example: 'juan.perez',
  })
  username: string;

  /** Tipo de evento */
  @ApiProperty({
    description: 'Tipo de evento',
    example: 'INSERT',
    enum: ['INSERT', 'UPDATE'],
  })
  type: string;

  /** Entidad afectada */
  @ApiProperty({
    description: 'Entidad afectada',
    example: 'manhole',
  })
  source: string;

  /** Datos del evento en formato JSON */
  @ApiProperty({
    description: 'Datos del evento en formato JSON',
    example: { id: '123', name: 'Recámara Principal', status: 'active' },
  })
  payload: Record<string, unknown>;
}

/**
 * DTO de metadatos de paginación
 */
export class PaginationMetaDto {
  /** Página actual */
  @ApiProperty({ description: 'Página actual', example: 1 })
  page: number;

  /** Cantidad de elementos por página */
  @ApiProperty({ description: 'Cantidad de elementos por página', example: 10 })
  limit: number;

  /** Total de elementos disponibles */
  @ApiProperty({ description: 'Total de elementos disponibles', example: 100 })
  total: number;

  /** Total de páginas disponibles */
  @ApiProperty({ description: 'Total de páginas disponibles', example: 10 })
  totalPages: number;
}

/**
 * DTO de respuesta paginada para listado de auditorías
 *
 * @description - Incluye los datos y metadatos de paginación
 */
export class PaginatedAuditResponseDto {
  /** Lista de eventos de auditoría */
  @ApiProperty({
    description: 'Lista de eventos de auditoría',
    type: [AuditResponseDto],
  })
  data: AuditResponseDto[];

  /** Metadatos de paginación */
  @ApiProperty({
    description: 'Metadatos de paginación',
    type: PaginationMetaDto,
  })
  meta: PaginationMetaDto;
}
