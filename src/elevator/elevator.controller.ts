import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ElevatorService } from './elevator.service';
import { CreateRequestDto } from './dto/create-request.dto/create-request.dto';
import { Elevator } from './entities/request.entity';
import { ElevatorManagerService } from './elevator.manager.service';

@Controller('elevator')
export class ElevatorController {
    constructor(private readonly elevatorsService: ElevatorService, private readonly elevatorManagerService: ElevatorManagerService) {}

    @Get('status')
    getStatus() {
        return this.elevatorsService.getStatus();
    }

    @Post('request')
    requestFloor(@Body() body: { floor: number; direction: 'up' | 'down' }) {
        return this.elevatorManagerService.requestFloor(body.floor, body.direction);
    }

    // Nuevo endpoint para seleccionar un piso dentro del ascensor
    @Post('select-floor')
    selectFloorInElevator(@Body() body: { elevatorId: number; floor: number }) {
        return this.elevatorManagerService.selectFloor(body.elevatorId, body.floor);
    }
}
