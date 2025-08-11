import { Test, TestingModule } from '@nestjs/testing';
import { ElevatorManagerService } from './elevator.manager.service';

describe('ElevatorManagerService', () => {
  let service: ElevatorManagerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ElevatorManagerService],
    }).compile();

    service = module.get<ElevatorManagerService>(ElevatorManagerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
