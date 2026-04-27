import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';

async function migrate() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const dataSource = app.get(DataSource);
    await dataSource.synchronize();
    console.log('[migrate] schema synchronized');
  } finally {
    await app.close();
  }
}

migrate().catch((error) => {
  console.error('[migrate] failed', error);
  process.exit(1);
});
