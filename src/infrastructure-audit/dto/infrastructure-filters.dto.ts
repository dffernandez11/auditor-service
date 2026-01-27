import { Type } from 'class-transformer';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Enumeración de tipos de eventos soportados
 */
export enum EventType {
  CREATED = 'INSERT',
  UPDATED = 'UPDATE',
}

/**
 * DTO para filtro de consulta
 *
 * @description - Define los parámetros opcionales para filtrar eventos
 */
export class InfrastructureFiltersDto {
  /* Nombre de usuario que realizó la acción */
  @ApiPropertyOptional({
    description: 'Nombre de usuario que realizó la acción',
    example: 'jperez',
  })
  @IsOptional()
  @IsString()
  username?: string;

  /**
   * Tipo de entidad auditada
   */
  @ApiPropertyOptional({
    description: 'Tipo de entidad auditada',
    example: 'manhole',
    enum: ['POSTES', 'RECAMARAS', 'UBICACION', 'APOYOS-POSTES', 'APOYOS-RECAMARAS'],
  })
  @IsOptional()
  @IsString()
  source?: string;

  /**
   * Tipo de evento
   */
  @ApiPropertyOptional({
    description: 'Tipo de evento',
    enum: EventType,
    example: EventType.CREATED,
  })
  @IsOptional()
  @IsEnum(EventType)
  eventType?: EventType;

  /**
   * Fecha de inicio del rango de búsqueda (ISO 8601)
   */
  @ApiPropertyOptional({
    description: 'Fecha de inicio del rango de búsqueda (ISO 8601)',
    example: '2026-01-01T00:00:00Z',
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  /**
   * Fecha de fin del rango de búsqueda (ISO 8601)
   */
  @ApiPropertyOptional({
    description: 'Fecha de fin del rango de búsqueda (ISO 8601)',
    example: '2026-01-31T23:59:59Z',
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  /**
   * Número de página para paginación
   * @defaul 1
   */
  @ApiPropertyOptional({
    description: 'Número de página para paginación',
    minimum: 1,
    default: 1,
    example: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  /**
   * Cantidad de elementos por página
   * @default 10
   */
  @ApiPropertyOptional({
    description: 'Cantidad de elementos por página',
    minimum: 1,
    default: 10,
    example: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}
