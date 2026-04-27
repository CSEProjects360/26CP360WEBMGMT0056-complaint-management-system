import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { AuditInterceptor } from './common/interceptors/audit.interceptor';
import { SeedService } from './seed.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { RecordsModule } from './modules/records/records.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { ReportsModule } from './modules/reports/reports.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { AuditModule } from './modules/audit/audit.module';
import { HealthModule } from './modules/health/health.module';
import { RoleEntity } from './modules/roles/role.entity';
import { UserEntity } from './modules/users/user.entity';
import { CategoryEntity } from './modules/categories/category.entity';
import { DepartmentEntity } from './modules/departments/department.entity';
import { RecordEntity } from './modules/records/record.entity';
import { TransactionEntity } from './modules/transactions/transaction.entity';
import { AuditLogEntity } from './modules/audit/audit-log.entity';

const databaseType = process.env.DB_TYPE || 'postgres';
const sqlEntities = [
  RoleEntity,
  UserEntity,
  CategoryEntity,
  DepartmentEntity,
  RecordEntity,
  TransactionEntity,
  AuditLogEntity
];

function databaseConfig() {
  if (databaseType === 'sqlite') {
    return {
      type: 'sqlite' as const,
      database: process.env.DB_SQLITE_PATH || './data/app.sqlite',
      entities: sqlEntities,
      synchronize: true
    };
  }

  return {
    type: databaseType as 'postgres' | 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || (databaseType === 'mysql' ? 3306 : 5432)),
    username: process.env.DB_USER || (databaseType === 'mysql' ? 'root' : 'postgres'),
    password: process.env.DB_PASSWORD || (databaseType === 'mysql' ? 'mysql' : 'postgres'),
    database: process.env.DB_NAME || 'student_factory',
    entities: sqlEntities,
    synchronize: true
  };
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(databaseConfig()),
    TypeOrmModule.forFeature(sqlEntities),
    AuthModule,
    UsersModule,
    RolesModule,
    CategoriesModule,
    DepartmentsModule,
    RecordsModule,
    TransactionsModule,
    ReportsModule,
    DashboardModule,
    AuditModule,
    HealthModule
  ],
  providers: [
    SeedService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditInterceptor
    }
  ]
})
export class AppModule {}
