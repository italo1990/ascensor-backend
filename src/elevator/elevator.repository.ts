import { Injectable } from '@nestjs/common';
import { ElevatorService } from './elevator.service';

@Injectable()
export class ElevatorRepository {
    private elevators: ElevatorService[] = [];
    private readonly numberOfElevators = 2; // Centralizamos la configuración

    initializeElevators(elevatorFactory: (id: number) => ElevatorService) {
        for (let i = 1; i <= this.numberOfElevators; i++) {
            const elevator = elevatorFactory(i);
            this.elevators.push(elevator);
        }
    }

    findAll(): ElevatorService[] {
        return this.elevators;
    }

    findById(elevatorId: number): ElevatorService | undefined {
        return this.elevators.find(e => e.id === elevatorId);
    }
}
