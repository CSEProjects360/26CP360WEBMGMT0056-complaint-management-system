import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'audit_logs' })
export class AuditLogEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  actor!: string;

  @Column()
  action!: string;

  @Column()
  entity!: string;

  @Column({ type: 'uuid', nullable: true, name: 'entity_id' })
  entityId!: string | null;

  @Column({ type: 'simple-json', nullable: true })
  payload!: Record<string, unknown> | null;

  @Column({ default: () => 'CURRENT_TIMESTAMP' })
  timestamp!: Date;
}
