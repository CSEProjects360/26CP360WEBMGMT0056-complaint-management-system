import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseCrudService } from '../../common/services/base-crud.service';
import { RecordEntity } from './record.entity';

@Injectable()
export class RecordsService extends BaseCrudService<RecordEntity> {
  constructor(@InjectRepository(RecordEntity) recordRepo: Repository<RecordEntity>) {
    super(recordRepo);
  }
}
