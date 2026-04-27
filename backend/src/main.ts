import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { EntityManager, MikroORM, PostgreSqlDriver } from '@mikro-orm/postgresql';
import { Test } from './test.entity';
import { TestController } from './test.controller';

const dbUrl = process.env.DATABASE_URL || 'postgres://postgres:password@localhost:5432/testdb';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      entities: [Test],
      clientUrl: process.env.DATABASE_URL,
      driver: PostgreSqlDriver,
      allowGlobalContext: true,
      driverOptions: {
        connection: {
          ssl: {
            rejectUnauthorized: false,
          },
        },
      },
    }),
  ],
  controllers: [TestController],
})
class AppModule implements OnApplicationBootstrap {
  constructor(
    private readonly orm: MikroORM,
    private readonly em: EntityManager,
  ) {}

  async onApplicationBootstrap() {
    const generator = this.orm.getSchemaGenerator();
  
    await generator.updateSchema(); 
  
    const count = await this.em.count(Test);
    if (count === 0) {
      const row = this.em.create(Test, { name: 'hello world' });
      await this.em.flush();
    }
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(3000);
  console.log('Backend running on http://localhost:3000');
}
bootstrap();
