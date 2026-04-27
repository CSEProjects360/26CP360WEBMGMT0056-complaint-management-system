import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecordEntity } from './record.entity';
import { RecordsController } from './records.controller';
import { RecordsService } from './records.service';

@Module({
  imports: [TypeOrmModule.forFeature([RecordEntity])],
  providers: [RecordsService],
  controllers: [RecordsController],
  exports: [RecordsService]
})
export class RecordsModule {}
