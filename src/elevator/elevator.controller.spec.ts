import { Test, TestingModule } from '@nestjs/testing';
import { ElevatorController } from './elevator.controller';

describe('ElevatorController', () => {
  let controller: ElevatorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ElevatorController],
    }).compile();

    controller = module.get<ElevatorController>(ElevatorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
