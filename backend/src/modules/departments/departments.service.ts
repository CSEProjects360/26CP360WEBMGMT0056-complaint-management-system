import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseCrudService } from '../../common/services/base-crud.service';
import { DepartmentEntity } from './department.entity';

@Injectable()
export class DepartmentsService extends BaseCrudService<DepartmentEntity> {
  constructor(@InjectRepository(DepartmentEntity) departmentRepo: Repository<DepartmentEntity>) {
    super(departmentRepo);
  }
}
