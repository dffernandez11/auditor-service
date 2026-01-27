import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuditEvent } from './entities/audit-event.entity';
import { Repository } from 'typeorm';
import { InfrastructureFiltersDto } from './dto/infrastructure-filters.dto';
import { PaginatedAuditResponseDto } from './dto/infrastructure-response.dto';

@Injectable()
export class InfraAuditService {
  private readonly logger = new Logger(InfraAuditService.name);

  constructor(
    @InjectRepository(AuditEvent)
    private readonly auditRepository: Repository<AuditEvent>,
  ) {}

  /**
   * Almacena un evento de auditoría en la base de datos.
   *
   * @param eventType Tipo de evento recibido
   * @param source Nombre del usuario que emitió el evento
   * @param payload Cuerpo del evento, se almacena como JSON
   */
  async storeEvent(
    eventId: string,
    timestamp: string,
    user: string,
    entity: string,
    eventType: string,
    data: Record<string, any>,
  ): Promise<void> {
    try {
      const audit = this.auditRepository.create({
        id: eventId,
        createdAt: new Date(timestamp),
        username: user,
        type: eventType,
        source: entity,
        payload: data,
      });

      await this.auditRepository.save(audit);
      this.logger.debug(`Evento de auditoría almacenado: ${audit.type}`);
    } catch (err) {
      this.logger.error(`Error al almacenar el evento de auditoría: ${(err as Error).message}`);
    }
  }

  /**
   * Obtiene una lista paginada de eventos de auditoría con filtros opcionales
   *
   * @param filters - Objeto con criterios de filtrado y paginación
   * @returns - Objeto con datos paginados y metadatos
   */
  async findAll(filters: InfrastructureFiltersDto): Promise<PaginatedAuditResponseDto> {
    const { username, source, eventType, startDate, endDate, page = 1, limit = 10 } = filters;

    // Construir query con QueryBuilder de TypeORM
    const queryBuilder = this.auditRepository
      .createQueryBuilder('audit')
      .orderBy('audit.createdAt', 'DESC');

    // Aplicar filtros opcionales
    if (username) {
      queryBuilder.andWhere('audit.username = :username', { username });
    }

    if (source) {
      queryBuilder.andWhere('audit.source = :source', { source });
    }

    if (eventType) {
      queryBuilder.andWhere('audit.type ILIKE :eventType', { eventType: `%${eventType}%` });
    }

    if (startDate) {
      queryBuilder.andWhere('audit.createdAt >= :startDate', { startDate: new Date(startDate) });
    }

    if (endDate) {
      queryBuilder.andWhere('audit.createdAt <= :endDate', { endDate: new Date(endDate) });
    }

    // Ejecutar query con paginación
    const [data, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    // Calcular total de páginas
    const totalPages = Math.ceil(total / limit);

    this.logger.debug(`Consulta de auditoría: ${data.length} resultados de ${total} totales`);

    // Mapear entidades a DTOs
    const mappedData = data.map((event) => ({
      eventId: event.id,
      createdAt: event.createdAt,
      username: event.username,
      type: event.type,
      source: event.source,
      payload: event.payload,
    }));

    return {
      data: mappedData,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }
}
