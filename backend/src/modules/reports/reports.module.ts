import { Module } from '@nestjs/common';
import { RecordsModule } from '../records/records.module';
import { TransactionsModule } from '../transactions/transactions.module';
import { ReportsController } from './reports.controller';

@Module({
  imports: [RecordsModule, TransactionsModule],
  controllers: [ReportsController]
})
export class ReportsModule {}
