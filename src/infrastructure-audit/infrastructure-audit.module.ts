import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditEvent } from './entities/audit-event.entity';
import { InfraAuditService } from './infrastructure-audit.service';
import { InfraAuditController } from './infrastructure-audit.controller';
import { PoleEventListener } from './listeners/pole-event.listener';
import { RabbitmqModule } from '../rabbitmq/rabbitmq.module';
import { ManholeEventListener } from './listeners/manhole-event.listener';
import { LocationEventListener } from './listeners/location-event.listener';
import { PoleSupportEventListener } from './listeners/pole-support-event.listener';
import { ManholeSupportEventListener } from './listeners/manhole-support-event.listener';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [RabbitmqModule, forwardRef(() => AuthModule), TypeOrmModule.forFeature([AuditEvent])],
  controllers: [InfraAuditController],
  providers: [
    InfraAuditService,
    PoleEventListener,
    ManholeEventListener,
    LocationEventListener,
    PoleSupportEventListener,
    ManholeSupportEventListener,
  ],
  exports: [InfraAuditService],
})
export class AuditModule {}
