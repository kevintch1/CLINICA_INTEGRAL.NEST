import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    NotFoundException,
    UseGuards
} from '@nestjs/common';

import { PacientesService } from './pacientes.service.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { UpdatePacienteDto } from './dto/update-paciente.dto.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
@ApiBearerAuth()
@ApiTags('Pacientes')
@UseGuards(RolesGuard)
@Roles('RECEPCIONISTA')
@Controller('pacientes')
export class PacientesController {
    constructor(private readonly pacientesService: PacientesService) { }

    @Get()
    @ApiOperation({ summary: 'Lista todos los pacientes' })
    findAll() {
        return this.pacientesService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Busca un paciente por ID' })
    async findOne(@Param('id') id: string) {
        const paciente = await this.pacientesService.findOne(Number(id));

        if (!paciente) {
            throw new NotFoundException('Paciente no encontrado');
        }

        return paciente;
    }

    @Post()
    @ApiOperation({ summary: 'Registra un nuevo paciente' })
    create(@Body() datos: CreatePacienteDto) {
        return this.pacientesService.create(datos);
    }


    @Put(':id')
    @ApiOperation({ summary: 'Actualiza los datos de un paciente' })
    update(
        @Param('id') id: string,
        @Body() datos: UpdatePacienteDto
    ) {

        return this.pacientesService.update(Number(id), datos);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Elimina un paciente' })
    async remove(@Param('id') id: string) {
        const paciente = await this.pacientesService.findOne(Number(id));

        if (!paciente) {
            throw new NotFoundException('Paciente no encontrado');
        }

        return this.pacientesService.remove(Number(id));
    }
}