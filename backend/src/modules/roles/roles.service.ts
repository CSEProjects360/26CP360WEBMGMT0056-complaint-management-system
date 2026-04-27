import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseCrudService } from '../../common/services/base-crud.service';
import { RoleEntity } from './role.entity';

@Injectable()
export class RolesService extends BaseCrudService<RoleEntity> {
  constructor(@InjectRepository(RoleEntity) roleRepo: Repository<RoleEntity>) {
    super(roleRepo);
  }

  findByName(name: string) {
    return this.repository.findOne({ where: { name } });
  }
}
