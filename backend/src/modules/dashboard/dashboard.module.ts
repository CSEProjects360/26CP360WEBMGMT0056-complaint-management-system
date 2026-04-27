import { Module } from '@nestjs/common';
import { CategoriesModule } from '../categories/categories.module';
import { DepartmentsModule } from '../departments/departments.module';
import { RecordsModule } from '../records/records.module';
import { TransactionsModule } from '../transactions/transactions.module';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [CategoriesModule, DepartmentsModule, RecordsModule, TransactionsModule],
  controllers: [DashboardController]
})
export class DashboardModule {}
