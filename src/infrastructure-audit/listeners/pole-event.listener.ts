import { Injectable, Logger } from '@nestjs/common';
import { InfraAuditService } from '../infrastructure-audit.service';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EventPayload } from '../../rabbitmq/interfaces/event-payload.interface';

@Injectable()
export class PoleEventListener {
  private readonly logger = new Logger(PoleEventListener.name);

  constructor(private readonly auditService: InfraAuditService) {}

  /**
   * Listener para eventos de inserción de postes
   * @param payload Estructura que captura el evento.
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'auditpole.created',
    queue: 'audit.pole.created',
  })
  async handlePoleCreatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento recibido (pole.created): ${JSON.stringify(payload)}`);

    await this.auditService.storeEvent(
      payload.eventId,
      payload.timestamp,
      payload.user,
      payload.entity,
      payload.eventType,
      payload.data,
    );
  }

  /**
   * Listener para eventos de actualización de postes.
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.pole.updated',
    queue: 'audit.pole.updated',
  })
  async handlePoleUpdatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento recibido (pole.updated) ${JSON.stringify(payload)}`);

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
