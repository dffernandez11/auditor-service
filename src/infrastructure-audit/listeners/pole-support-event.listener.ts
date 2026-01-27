import { Injectable, Logger } from '@nestjs/common';
import { InfraAuditService } from '../infrastructure-audit.service';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EventPayload } from 'src/rabbitmq/interfaces/event-payload.interface';

@Injectable()
export class PoleSupportEventListener {
  private readonly logger = new Logger(PoleSupportEventListener.name);

  constructor(private readonly auditService: InfraAuditService) {}

  /**
   * Listener para eventos de asignación de apoyos a un poste
   * @param payload Estructura que captura el evento
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.support.created',
    queue: 'audit.support.created',
  })
  async handlePoleSupportCreatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento (pole.support.created) recibido: ${JSON.stringify(payload)}`);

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
