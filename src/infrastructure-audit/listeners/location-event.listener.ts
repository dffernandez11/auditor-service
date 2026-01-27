import { Injectable, Logger } from '@nestjs/common';
import { InfraAuditService } from '../infrastructure-audit.service';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EventPayload } from 'src/rabbitmq/interfaces/event-payload.interface';

@Injectable()
export class LocationEventListener {
  private readonly logger = new Logger(LocationEventListener.name);

  constructor(private readonly auditService: InfraAuditService) {}

  /**
   * Listener para eventos de actualización de ubicación.
   * @param payload Estructura del evento capturado
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.location.updated',
    queue: 'audit.location.updated',
  })
  async handleLocationUpdatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento recibido (location.updated) ${JSON.stringify(payload)}`);

    await this.auditService.storeEvent(
      payload.eventId,
      payload.timestamp,
      payload.user,
      payload.entity,
      payload.eventType,
      payload.data,
    );
  }
}
