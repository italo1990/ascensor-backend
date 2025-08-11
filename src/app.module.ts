import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ElevatorModule } from './elevator/elevator.module';
import { ElevatorGateway } from './gateway/elevator/elevator.gateway';

@Module({
  imports: [ElevatorModule],
  controllers: [AppController],
  providers: [AppService, ElevatorGateway],
})
export class AppModule {}
