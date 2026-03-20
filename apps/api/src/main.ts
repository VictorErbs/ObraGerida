import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    await app.listen(3000);
    console.log('Application is running on: http://localhost:3000');
  } catch (err) {
    console.error('Error during bootstrap:', err);
    process.exit(1);
  }
}
void bootstrap();
