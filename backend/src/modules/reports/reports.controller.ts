import { Controller, Get, Header } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RecordsService } from '../records/records.service';
import { TransactionsService } from '../transactions/transactions.service';

@ApiTags('reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  constructor(
    private readonly recordsService: RecordsService,
    private readonly transactionsService: TransactionsService
  ) {}

  @Get('summary')
  async summary() {
    const [records, transactions] = await Promise.all([
      this.recordsService.findAll(),
      this.transactionsService.findAll()
    ]);

    const statusCount: Record<string, number> = {};
    for (const record of records) {
      statusCount[record.status] = (statusCount[record.status] || 0) + 1;
    }

    const totalAmount = transactions.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    return {
      records: records.length,
      transactions: transactions.length,
      totalAmount,
      statusCount
    };
  }

  @Get('transactions-csv')
  @Header('Content-Type', 'text/csv')
  @Header('Content-Disposition', 'attachment; filename="transactions.csv"')
  async transactionsCsv() {
    const data = await this.transactionsService.findAll();
    const lines = ['id,recordId,type,amount,note,createdAt'];
    for (const item of data) {
      lines.push(
        [item.id, item.recordId, item.type, item.amount, item.note, item.createdAt.toISOString()]
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(',')
      );
    }
    return lines.join('\n');
  }
}
