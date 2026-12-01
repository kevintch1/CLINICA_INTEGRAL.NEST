import {
    Controller,
    Body,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Patch
} from '@nestjs/common';

import { CitasService } from './citas.service.js';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiTags
} from '@nestjs/swagger';

import { CreateCitaDto } from './dto/create-cita.dto.js';

@ApiBearerAuth()
@ApiTags('Citas')
@Controller('citas')
export class CitasController {

    constructor(private readonly citasService: CitasService) { }

    @ApiOperation({ summary: 'Registra una nueva cita' })
    @Post()
    create(@Body() body: CreateCitaDto) {
        return this.citasService.create(body);
    }

    @ApiOperation({ summary: 'Lista todas las citas' })
    @Get()
    findAll() {
        return this.citasService.findAll();
    }

    @ApiOperation({ summary: 'Busca una cita por ID' })
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.citasService.findOne(id);
    }

    @ApiOperation({ summary: 'Cancela una cita' })
    @Patch(':id/cancelar')
    cancelar(@Param('id', ParseIntPipe) id: number) {
        return this.citasService.cancelar(id);
    }
}