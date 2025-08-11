import { Injectable } from '@nestjs/common';
import { ElevatorGateway } from 'src/gateway/elevator/elevator.gateway';

@Injectable()
export class ElevatorService {

    constructor(private readonly elevatorGateway: ElevatorGateway) {
    }

  public id: number;
  public currentFloor: number = 0;
  public direction: 'up' | 'down' | 'idle' = 'idle';
  public destinationQueue: number[] = []; // Cada ascensor ahora tiene su propia cola de destinos

  getStatus() {
    return {
      id: this.id,
      currentFloor: this.currentFloor,
      direction: this.direction,
    };
  }

  assignDestination(floor: number) {
    if (!this.destinationQueue.includes(floor)) {
      this.destinationQueue.push(floor);
      // Inicia el movimiento solo si el ascensor está inactivo
      if (this.direction === 'idle') {
        this.moveToNextFloor();
      }
    }
  }

  private async moveToNextFloor() {
    if (this.destinationQueue.length === 0) {
      this.direction = 'idle';
      this.elevatorGateway.sendElevatorStatusUpdate(this.getStatus());
      return;
    }

    const nextFloor = this.destinationQueue.shift();
    if (nextFloor !== undefined) {
      this.direction = nextFloor > this.currentFloor ? 'up' : 'down';
      
      while (this.currentFloor !== nextFloor) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        this.currentFloor += (this.direction === 'up' ? 1 : -1);
        this.elevatorGateway.sendElevatorStatusUpdate(this.getStatus());
      }
      
     this.moveToNextFloor();
    }
  }
}
