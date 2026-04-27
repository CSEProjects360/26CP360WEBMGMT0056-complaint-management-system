import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseCrudService } from '../../common/services/base-crud.service';
import { TransactionEntity } from './transaction.entity';

@Injectable()
export class TransactionsService extends BaseCrudService<TransactionEntity> {
  constructor(@InjectRepository(TransactionEntity) txRepo: Repository<TransactionEntity>) {
    super(txRepo);
  }
}
