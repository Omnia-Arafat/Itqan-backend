import { Test, TestingModule } from '@nestjs/testing';
import { HalaqasService } from './halaqas.service';

describe('HalaqasService', () => {
  let service: HalaqasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HalaqasService],
    }).compile();

    service = module.get<HalaqasService>(HalaqasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
