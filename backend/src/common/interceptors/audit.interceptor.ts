import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { AuditService } from '../../modules/audit/audit.service';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private readonly auditService: AuditService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = String(request.method || '').toUpperCase();
    const isMutation = method === 'POST' || method === 'PATCH' || method === 'DELETE';

    return next.handle().pipe(
      tap((responseBody) => {
        if (!isMutation) return;

        void this.auditService.log({
          actor: request.user?.email || 'system',
          action: method,
          entity: request.route?.path || request.url,
          entityId: responseBody?.id || null,
          payload: request.body || null
        });
      })
    );
  }
}
