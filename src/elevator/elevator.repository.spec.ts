import { Test, TestingModule } from '@nestjs/testing';
import { ElevatorRepository } from './elevator.repository';

describe('ElevatorRepository', () => {
  let service: ElevatorRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ElevatorRepository],
    }).compile();

    service = module.get<ElevatorRepository>(ElevatorRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
