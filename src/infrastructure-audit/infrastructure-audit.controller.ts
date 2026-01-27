import { Controller, Get, HttpCode, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';
import { JwtWhitelistGuard } from '../auth/guard/jwt-whitelist.guard';
import { InfraAuditService } from './infrastructure-audit.service';
import { InfrastructureFiltersDto } from './dto/infrastructure-filters.dto';
import { PaginatedAuditResponseDto } from './dto/infrastructure-response.dto';

/**
 * InfraAuditController
 *
 * @description
 * Gestiona los endpoint REST para consultar eventos de auditoría almacenados
 * Todos los endpoints requieren autenticación JWT válida.
 *
 * @security JWT Bearer Token
 */
@ApiTags('Auditoría de Infraestructura')
@Controller('infrastructure-audit')
@UseGuards(JwtAuthGuard, JwtWhitelistGuard)
export class InfraAuditController {
  constructor(private readonly infraAuditService: InfraAuditService) {}

  /**
   * Obtener listado paginado de auditoría con filtros opcionales
   *
   * @param filters - Parámetros de filtrado y paginación
   * @returns - Lista paginada de eventos de auditoría
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Consultar eventos de auditoría',
    description:
      'Obtiene una lista paginada de eventos de auditoría con filtros opcionales por usuario, entidad, tipo de evento y rango de fechas',
  })
  @ApiQuery({
    name: 'username',
    required: false,
    description: 'Nombre de usuario que realizó la acción',
  })
  @ApiQuery({
    name: 'source',
    required: false,
    description: 'Tipo de entidad auditada (ej: pole, manhole, location)',
  })
  @ApiQuery({
    name: 'eventType',
    required: false,
    enum: ['INSERT', 'UPDATE'],
    description: 'Tipo de evento',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Fecha de inicio del rango (ISO 8601)',
  })
  @ApiQuery({ name: 'endDate', required: false, description: 'Fecha de fin del rango (ISO 8601)' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Número de página (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Elementos por página (default: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de eventos de auditoría obtenida exitosamente',
    type: PaginatedAuditResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Parámetros de consulta inválidos',
  })
  async findAll(@Query() filters: InfrastructureFiltersDto): Promise<PaginatedAuditResponseDto> {
    return await this.infraAuditService.findAll(filters);
  }
}
