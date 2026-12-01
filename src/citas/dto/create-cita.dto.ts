import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, Min } from 'class-validator';

export class CreateCitaDto {
    @ApiProperty({
        example: '2026-12-02T15:00:00.000Z',
        description: 'Fecha y hora de la cita en formato ISO'
    })
    @IsDateString()
    date: string;

    @ApiProperty({
        example: 1,
        description: 'ID del paciente'
    })
    @IsInt()
    @Min(1)
    patientID: number;

    @ApiProperty({
        example: 1,
        description: 'ID del médico'
    })
    @IsInt()
    @Min(1)
    doctorId: number;
}