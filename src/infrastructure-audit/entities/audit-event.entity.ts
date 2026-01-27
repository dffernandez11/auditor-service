import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('historial')
export class AuditEvent {
  @PrimaryGeneratedColumn('uuid', { name: 'evento_id' })
  id: string;

  @CreateDateColumn({ name: 'fecha_evento' })
  createdAt: Date;

  @Column({ name: 'usuario' })
  username: string;

  @Column({ name: 'tipo_evento' })
  type: string;

  @Column({ name: 'entidad' })
  source: string;

  @Column({ name: 'datos', type: 'jsonb' })
  payload: Record<string, unknown>;
}
