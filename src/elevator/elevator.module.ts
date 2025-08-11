import { Module } from '@nestjs/common';
import { ElevatorController } from './elevator.controller';
import { ElevatorService } from './elevator.service';
import { ElevatorRepository } from './elevator.repository';
import { ElevatorGateway } from 'src/gateway/elevator/elevator.gateway';
import { ElevatorManagerService } from './elevator.manager.service';

@Module({
  controllers: [ElevatorController],
  providers: [ElevatorService, ElevatorRepository, ElevatorGateway, ElevatorManagerService],
  exports: [ElevatorService, ElevatorRepository],
})
export class ElevatorModule {}
