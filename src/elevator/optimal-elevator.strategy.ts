import { ElevatorRequest } from "./entities/elevator.entity";
import { Direction, Elevator } from "./entities/request.entity";
import { ElevatorStrategy } from "./interfaces/elevator-strategy.entity";


export class OptimalElevatorStrategy implements ElevatorStrategy {
  assignElevator(elevators: Elevator[], request: ElevatorRequest): Elevator | null {
    // 1. Priorizar ascensores moviéndose en la dirección correcta
    const matchingDirectionElevators = elevators.filter(e =>
      e.direction === request.direction &&
      (request.direction === Direction.UP && request.floor >= e.currentFloor) ||
      (request.direction === Direction.DOWN && request.floor <= e.currentFloor)
    );

    if (matchingDirectionElevators.length > 0) {
      return this.findClosestElevator(matchingDirectionElevators, request.floor);
    }

    // 2. Priorizar ascensores parados que estén más cerca
    const idleElevators = elevators.filter(e => e.direction === Direction.IDLE);
    if (idleElevators.length > 0) {
      return this.findClosestElevator(idleElevators, request.floor);
    }

    // 3. Si no hay, asignar al ascensor más cercano sin importar la dirección
    return this.findClosestElevator(elevators, request.floor);
  }

  private findClosestElevator(elevators: Elevator[], targetFloor: number): Elevator {
    return elevators.reduce((closest, current) => {
      const closestDistance = Math.abs(closest.currentFloor - targetFloor);
      const currentDistance = Math.abs(current.currentFloor - targetFloor);
      return currentDistance < closestDistance ? current : closest;
    });
  }
}