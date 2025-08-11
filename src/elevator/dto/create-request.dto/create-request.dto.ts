import { IsIn, IsNumber, Min, Max } from 'class-validator';

export class CreateRequestDto {
    @IsNumber()
    @Min(1)
    @Max(5)
    floor: number;

    @IsIn(['UP', 'DOWN'])
    direction: 'UP' | 'DOWN';
}
