import { Injectable, OnModuleInit } from '@nestjs/common';
import { ElevatorService } from './elevator.service';
import { ElevatorGateway } from 'src/gateway/elevator/elevator.gateway';
import { ElevatorRepository } from './elevator.repository';

@Injectable()
export class ElevatorManagerService implements OnModuleInit {
  private destinationQueue: { floor: number; direction: 'up' | 'down' }[] = [];

  constructor(
    private readonly elevatorGateway: ElevatorGateway,
    private readonly elevatorRepository: ElevatorRepository
  ) {}

  onModuleInit() {
    this.elevatorRepository.initializeElevators(
      (id) => {
        const elevator = new ElevatorService(this.elevatorGateway);
        elevator.id = id;
        return elevator;
      }
    );
    this.emitStatus();
  }

  requestFloor(floor: number, direction: 'up' | 'down') {
    if (this.destinationQueue.some(req => req.floor === floor && req.direction === direction)) {
      return { message: `Request for floor ${floor} and direction ${direction} is already in the queue.` };
    }

    this.destinationQueue.push({ floor, direction });
    this.dispatchElevator();
    this.emitStatus();
    return { message: `Request for floor ${floor} and direction ${direction} added.` };
  }

  // Nuevo método para manejar la selección de pisos desde el interior del ascensor
  selectFloor(elevatorId: number, floor: number) {
    const elevator = this.elevatorRepository.findById(elevatorId);
    if (!elevator) {
      return { error: `Elevator with ID ${elevatorId} not found.` };
    }
    // Asignamos el destino directamente al ascensor
    elevator.assignDestination(floor);
    return { message: `Floor ${floor} selected for Elevator ${elevatorId}.` };
  }

  private getElevatorsStatus() {
    return this.elevatorRepository.findAll().map(e => ({
      ...e.getStatus(),
      destinationQueue: e.destinationQueue 
    }));
  }

  private emitStatus() {
    this.elevatorGateway.sendElevatorsStatus(this.getElevatorsStatus());
  }

  private dispatchElevator() {
    if (this.destinationQueue.length === 0) {
      return;
    }

    const nextRequest = this.destinationQueue.shift();
    if (!nextRequest) return;

    // Lógica de priorización:
    // 1. Encontrar un ascensor que se esté moviendo en la misma dirección y que ya pasó el piso o lo va a pasar
    let bestElevator = this.elevatorRepository.findAll().find(e => 
      e.direction === nextRequest.direction && 
      (e.direction === 'up' ? e.currentFloor <= nextRequest.floor : e.currentFloor >= nextRequest.floor)
    )

    // 2. Si no hay ninguno, buscar el ascensor más cercano que esté "idle"
    if (!bestElevator) {
      const idleElevators = this.elevatorRepository.findAll().filter(e => e.direction === 'idle');
      if (idleElevators.length > 0) {
        bestElevator = idleElevators.sort((a, b) => 
          Math.abs(a.currentFloor - nextRequest.floor) - Math.abs(b.currentFloor - nextRequest.floor)
        )[0];
      }
    }

    // 3. Si no hay ninguno disponible, lo volvemos a poner en la cola y esperamos
    if (!bestElevator) {
      this.destinationQueue.unshift(nextRequest);
      return;
    }

    // Asignamos la solicitud al mejor ascensor encontrado
    bestElevator.assignDestination(nextRequest.floor);
    console.log(`Elevator ${bestElevator.id} dispatched to floor ${nextRequest.floor}`);
    this.emitStatus();

    // Lógica para encontrar el mejor ascensor: el más cercano e inactivo
    /*const availableElevator = this.elevators.find(e => e.direction === 'idle');

    if (availableElevator) {
      const nextFloor = this.destinationQueue.shift();
      if (nextFloor !== undefined) {
        console.log(`Elevator ${availableElevator.id} dispatched to floor ${nextFloor}`);
        availableElevator.moveToFloor(nextFloor);
      }
    }*/
  }
}
