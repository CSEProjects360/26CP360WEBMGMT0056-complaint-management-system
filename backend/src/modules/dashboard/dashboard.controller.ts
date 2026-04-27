import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import fs from 'node:fs';
import path from 'node:path';
import { CategoriesService } from '../categories/categories.service';
import { DepartmentsService } from '../departments/departments.service';
import { RecordsService } from '../records/records.service';
import { TransactionsService } from '../transactions/transactions.service';

@ApiTags('dashboard')
@ApiBearerAuth()
@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly categoriesService: CategoriesService,
    private readonly departmentsService: DepartmentsService,
    private readonly recordsService: RecordsService,
    private readonly transactionsService: TransactionsService
  ) {}

  @Get('stats')
  async stats() {
    const [categories, departments, records, transactions] = await Promise.all([
      this.categoriesService.findAll(),
      this.departmentsService.findAll(),
      this.recordsService.findAll(),
      this.transactionsService.findAll()
    ]);

    return {
      categories: categories.length,
      departments: departments.length,
      records: records.length,
      transactions: transactions.length
    };
  }

  @Get('modules')
  modules() {
    const modulesPath = path.join(process.cwd(), 'config', 'modules.json');
    if (!fs.existsSync(modulesPath)) {
      return { modules: [] };
    }
    return JSON.parse(fs.readFileSync(modulesPath, 'utf8'));
  }
}
