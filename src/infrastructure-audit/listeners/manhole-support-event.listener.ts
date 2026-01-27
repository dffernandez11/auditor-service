import { Injectable, Logger } from '@nestjs/common';
import { InfraAuditService } from '../infrastructure-audit.service';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EventPayload } from '../../rabbitmq/interfaces/event-payload.interface';

@Injectable()
export class ManholeSupportEventListener {
  private readonly logger = new Logger(ManholeSupportEventListener.name);

  constructor(private readonly auditService: InfraAuditService) {}

  /**
   * Listener para eventos de asignación de apoyos a una recámara
   * @param payload Interfaz para entrada de datos
   */
  @RabbitSubscribe({
    exchange: 'infra_exchange',
    routingKey: 'audit.support.created',
    queue: 'audit.support.created',
  })
  async handleManholeSupportCreatedEvent(payload: EventPayload): Promise<void> {
    this.logger.debug(`Evento (manhole.support.created) recibido: ${JSON.stringify(payload)}`);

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
