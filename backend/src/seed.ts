import { NestFactory } from '@nestjs/core';
import { SeedService } from './seed.service';
import { AppModule } from './app.module';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const service = app.get(SeedService);
    await service.run();
    console.log('[seed] completed');
  } finally {
    await app.close();
  }
}

seed().catch((error) => {
  console.error('[seed] failed', error);
  process.exit(1);
});
