import { Test, TestingModule } from '@nestjs/testing';
import { ElevatorGateway } from './elevator.gateway';

describe('ElevatorGateway', () => {
  let gateway: ElevatorGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ElevatorGateway],
    }).compile();

    gateway = module.get<ElevatorGateway>(ElevatorGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
