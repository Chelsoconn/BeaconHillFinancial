import { Controller, Get } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Test } from './test.entity';

@Controller('test')
export class TestController {
  constructor(private readonly em: EntityManager) {}

  @Get()
  async getTest() {
    const [row] = await this.em.findAll(Test, { limit: 1, orderBy: { id: 'ASC' } });
    return row;
  }
}
