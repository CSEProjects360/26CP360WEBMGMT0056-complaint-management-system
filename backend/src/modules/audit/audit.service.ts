import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLogEntity } from './audit-log.entity';

interface AuditPayload {
  actor: string;
  action: string;
  entity: string;
  entityId: string | null;
  payload: Record<string, unknown> | null;
}

@Injectable()
export class AuditService {
  constructor(@InjectRepository(AuditLogEntity) private readonly auditRepo: Repository<AuditLogEntity>) {}

  log(payload: AuditPayload) {
    return this.auditRepo.save(this.auditRepo.create(payload));
  }

  list() {
    return this.auditRepo.find({
      order: { timestamp: 'DESC' },
      take: 100
    });
  }

  async listPaginated(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
    const [data, total] = await this.auditRepo.findAndCount({
      order: { timestamp: 'DESC' },
      skip: (safePage - 1) * safeLimit,
      take: safeLimit
    });

    return {
      data,
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit))
      }
    };
  }
}
