import { Injectable, Logger } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';

import { InfraAuditService } from '../infrastructure-audit.service';
import { EventPayload } from '../../rabbitmq/interfaces/event-payload.interface';

@Injectable()
export class ManholeEventListener {
  private readonly logger = new Logger(ManholeEventListener.name);

  constructor(private readonly auditService: InfraAuditService) {}

  /**
   * Listener para evento de inserción de recámaras
   *
   * @param payload Interfaz para capturar el evento
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.manhole.created',
    queue: 'audit.manhole.created',
  })
  async handleManholeCreatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento recibido (manhole.created): ${JSON.stringify(payload)}`);

    await this.auditService.storeEvent(
      payload.eventId,
      payload.timestamp,
      payload.user,
      payload.entity,
      payload.eventType,
      payload.data,
    );
  }

  /** */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.manhole.updated',
    queue: 'audit.manhole.updated',
  })
  async handleManholeUpdatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento recibido (manhole.updated): ${JSON.stringify(payload)}`);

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
