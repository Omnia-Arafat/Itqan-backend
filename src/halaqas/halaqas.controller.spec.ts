import { Test, TestingModule } from '@nestjs/testing';
import { HalaqasController } from './halaqas.controller';

describe('HalaqasController', () => {
  let controller: HalaqasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HalaqasController],
    }).compile();

    controller = module.get<HalaqasController>(HalaqasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
