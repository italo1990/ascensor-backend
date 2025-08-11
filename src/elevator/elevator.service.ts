import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ElevatorRepository } from './elevator.repository';
import { ElevatorStrategy } from './interfaces/elevator-strategy.entity';
import chalk from 'chalk';
import { ElevatorGateway } from 'src/gateway/elevator/elevator.gateway';

@Injectable()
export class ElevatorService {

    constructor(private readonly elevatorGateway: ElevatorGateway) {
        /*this.elevatorStrategy = new OptimalElevatorStrategy();
        this.elevatorsRepository.getAllElevators().forEach(elevator => {
            this.simulateMovement(elevator.id);
        });*/
    }

  //prueba interesante
  public id: number;
  public currentFloor: number = 0;
  public direction: 'up' | 'down' | 'idle' = 'idle';
  public destinationQueue: number[] = []; // Cada ascensor ahora tiene su propia cola de destinos
  private maxFloor: number = 10;
  private minFloor: number = 0;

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

  private sortAndMove() {
    // La cola se ordena según la dirección actual del ascensor
    if (this.direction === 'up') {
      this.destinationQueue.sort((a, b) => a - b);
    } else if (this.direction === 'down') {
      this.destinationQueue.sort((a, b) => b - a);
    }
    
    if (this.direction === 'idle') {
      this.moveToNextFloor();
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
      
     this.moveToNextFloor(); // Llama a la función de nuevo para procesar la cola
    }
  }

  // Ahora el movimiento es gestionado por el manager
  /*async moveToFloor(destinationFloor: number) {
    const direction = destinationFloor > this.currentFloor ? 1 : -1;
    this.direction = direction === 1 ? 'up' : 'down';
    
    // Simula el movimiento piso por piso
    while (this.currentFloor !== destinationFloor) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      this.currentFloor += direction;
      // Notifica al manager cada vez que cambia de piso
      this.elevatorGateway.sendElevatorStatusUpdate(this.getStatus());
    }

    this.direction = 'idle';
    // Notifica al manager cuando ha llegado y está inactivo
    this.elevatorGateway.sendElevatorStatusUpdate(this.getStatus());
  }*/
}
