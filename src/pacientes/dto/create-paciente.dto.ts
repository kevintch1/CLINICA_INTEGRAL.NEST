import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    IsEmail,
    IsDateString,
    MaxLength
} from 'class-validator';

export class CreatePacienteDto {
    @ApiProperty({ example: 'Juan' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @ApiProperty({ example: 'Pérez' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    lastName: string;

    @ApiProperty({ example: 'juan@gmail.com' })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ example: '70012345' })
    @IsString()
    @IsNotEmpty()
    phone: string;

    @ApiProperty({ example: '2000-05-15' })
    @IsDateString()
    birthDate: string;

    @ApiProperty({ example: 'Santa Cruz, Bolivia' })
    @IsString()
    @IsNotEmpty()
    address: string;
}