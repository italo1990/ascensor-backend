import { ElevatorRequest } from "../entities/elevator.entity";
import { Elevator } from "../entities/request.entity";


export interface ElevatorStrategy {
  assignElevator(elevators: Elevator[], request: ElevatorRequest): Elevator | null;
}