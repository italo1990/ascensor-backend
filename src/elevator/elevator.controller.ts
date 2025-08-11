import { Body, Controller, Post } from '@nestjs/common';
import { ElevatorManagerService } from './elevator.manager.service';

@Controller('elevator')
export class ElevatorController {
    constructor(private readonly elevatorManagerService: ElevatorManagerService) {}

    @Post('request')
    requestFloor(@Body() body: { floor: number; direction: 'up' | 'down' }) {
        return this.elevatorManagerService.requestFloor(body.floor, body.direction);
    }

    @Post('select-floor')
    selectFloorInElevator(@Body() body: { elevatorId: number; floor: number }) {
        return this.elevatorManagerService.selectFloor(body.elevatorId, body.floor);
    }
}
