import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseCrudService } from '../../common/services/base-crud.service';
import { CategoryEntity } from './category.entity';

@Injectable()
export class CategoriesService extends BaseCrudService<CategoryEntity> {
  constructor(@InjectRepository(CategoryEntity) categoryRepo: Repository<CategoryEntity>) {
    super(categoryRepo);
  }
}
