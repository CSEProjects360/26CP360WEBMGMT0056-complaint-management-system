import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { Repository } from 'typeorm';
import { RoleEntity } from './modules/roles/role.entity';
import { UserEntity } from './modules/users/user.entity';
import { CategoryEntity } from './modules/categories/category.entity';
import { DepartmentEntity } from './modules/departments/department.entity';
import { RecordEntity } from './modules/records/record.entity';
import { TransactionEntity } from './modules/transactions/transaction.entity';

interface SeedConfig {
  admin: {
    email: string;
    password: string;
    displayName: string;
    role: string;
  };
  categories: string[];
  departments: string[];
  records: Array<{ title: string; description: string; status: string }>;
  transactions: Array<{ type: string; amount: number; note: string }>;
}

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(RoleEntity) private readonly roleRepo: Repository<RoleEntity>,
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(CategoryEntity) private readonly categoryRepo: Repository<CategoryEntity>,
    @InjectRepository(DepartmentEntity) private readonly departmentRepo: Repository<DepartmentEntity>,
    @InjectRepository(RecordEntity) private readonly recordRepo: Repository<RecordEntity>,
    @InjectRepository(TransactionEntity) private readonly transactionRepo: Repository<TransactionEntity>
  ) {}

  async run() {
    const config = this.readSeedConfig();

    const adminRole = await this.ensureRole(config.admin.role, 'Full platform access');
    await this.ensureRole('manager', 'Business management role');
    await this.ensureRole('viewer', 'Read-only role');

    const existingAdmin = await this.userRepo.findOne({ where: { email: config.admin.email } });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(config.admin.password, 10);
      const admin = this.userRepo.create({
        email: config.admin.email,
        displayName: config.admin.displayName,
        passwordHash,
        role: adminRole
      });
      await this.userRepo.save(admin);
    }

    const categories = [] as CategoryEntity[];
    for (const name of config.categories) {
      let category = await this.categoryRepo.findOne({ where: { name } });
      if (!category) {
        category = await this.categoryRepo.save(this.categoryRepo.create({ name, description: `${name} category` }));
      }
      categories.push(category);
    }

    const departments = [] as DepartmentEntity[];
    for (const name of config.departments) {
      let department = await this.departmentRepo.findOne({ where: { name } });
      if (!department) {
        department = await this.departmentRepo.save(this.departmentRepo.create({ name, description: `${name} department` }));
      }
      departments.push(department);
    }

    const hasRecords = await this.recordRepo.count();
    if (hasRecords === 0 && categories.length && departments.length) {
      for (const item of config.records) {
        const record = this.recordRepo.create({
          title: item.title,
          description: item.description,
          status: item.status,
          categoryId: categories[0].id,
          departmentId: departments[0].id
        });
        await this.recordRepo.save(record);
      }
    }

    const hasTransactions = await this.transactionRepo.count();
    if (hasTransactions === 0) {
      const firstRecord = await this.recordRepo.findOne({ where: {} });
      if (firstRecord) {
        for (const item of config.transactions) {
          const tx = this.transactionRepo.create({
            recordId: firstRecord.id,
            type: item.type,
            amount: item.amount,
            note: item.note
          });
          await this.transactionRepo.save(tx);
        }
      }
    }
  }

  private async ensureRole(name: string, description: string) {
    const existing = await this.roleRepo.findOne({ where: { name } });
    if (existing) return existing;
    return this.roleRepo.save(this.roleRepo.create({ name, description }));
  }

  private readSeedConfig(): SeedConfig {
    const seedPath = path.join(process.cwd(), 'config', 'seed.json');
    if (!fs.existsSync(seedPath)) {
      throw new Error(`Missing seed config at ${seedPath}`);
    }
    return JSON.parse(fs.readFileSync(seedPath, 'utf8')) as SeedConfig;
  }
}
