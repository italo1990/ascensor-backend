import { Injectable, Logger } from '@nestjs/common';
import { Direction, Elevator } from './entities/request.entity';
import { ElevatorRequest } from './entities/elevator.entity';
import chalk from 'chalk';

@Injectable()
export class ElevatorRepository {
    private elevators: Elevator[] = [
        {
            id: 'elevator-1',
            currentFloor: 1,
            direction: Direction.IDLE,
            isDoorOpen: false,
            requests: [],
        },
        {
            id: 'elevator-2',
            currentFloor: 5,
            direction: Direction.IDLE,
            isDoorOpen: false,
            requests: [],
        },
    ];
    
    private readonly logger = new Logger(ElevatorRepository.name);
    private readonly colors = [chalk.blue, chalk.yellow];

    getAllElevators(): Elevator[] {
        return this.elevators;
    }

    getElevatorById(id: string): Elevator {
        const elevator = this.elevators.find((e) => e.id === id);
        if(elevator){
            return elevator;
        }
        else{
            throw new Error(`Elevator with id ${id} not found`);
        }
    }

    addRequestToElevator(elevatorId: string, request: ElevatorRequest) {
        const elevator = this.getElevatorById(elevatorId);
        if (elevator) {
            elevator.requests.push(request);
            // Aquí se implementaría la lógica para ordenar las solicitudes y mover el ascensor
        }
    }

    // Nuevo método para actualizar el piso
  updateElevatorFloor(id: string, newFloor: number): void {
      const elevator = this.getElevatorById(id);
      if (elevator) {
          elevator.currentFloor = newFloor;
      }
  }

  // Nuevo método para actualizar la dirección
  updateElevatorDirection(id: string, newDirection: Direction): void {
      const elevator = this.getElevatorById(id);
      if (elevator) {
          elevator.direction = newDirection;
      }
  }

  // Nuevo método para "servir" una solicitud (abrir puertas y eliminar de la cola)
  serveRequest(id: string, floor: number): void {
      const elevator = this.getElevatorById(id);
      if (elevator) {
        this.logger.log(this.getColoredMessage(id, `¡Llegada! El ascensor ha llegado al piso ${floor}. Puertas abriéndose.`));
          elevator.isDoorOpen = true; // Simular apertura de puertas
          setTimeout(() => {
              elevator.isDoorOpen = false; // Simular cierre de puertas
              elevator.requests = elevator.requests.filter(req => req.floor !== floor);
              this.logger.log(this.getColoredMessage(id, `Puertas cerrándose.`));
              // Podríamos cambiar la dirección si ya no hay más solicitudes en la ruta

              if (elevator.requests.length === 0) {
                this.updateElevatorDirection(id, Direction.IDLE);
            }
          }, 3000); // Espera 3 segundos para cerrar puertas
      }
  }

  private getColoredMessage(elevatorId: string, message: string): string {
    const elevatorIndex = parseInt(elevatorId.split('-')[1]) - 1;
    const color = this.colors[elevatorIndex % this.colors.length];
    return color(`[${elevatorId}] ${message}`);
  }
}
