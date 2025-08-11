import { ElevatorRequest } from "./elevator.entity";


export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  IDLE = 'IDLE',
}

export class Elevator {
  id: string;
  currentFloor: number;
  direction: Direction;
  isDoorOpen: boolean;
  requests: ElevatorRequest[];
}