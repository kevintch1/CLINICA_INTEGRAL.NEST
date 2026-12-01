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
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('citas')
export class CitasController {

    constructor(private readonly citasService: CitasService) { }


    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                date: { type: 'string', example: '2026-12-02T15:00:00.000Z' },
                patientID: { type: 'number', example: 1 },
                doctorId: { type: 'number', example: 1 }
            },
            required: ['date', 'patientID', 'doctorId']
        }
    })
    @Post()
    create(@Body() body: {
        patientID: number;
        date: string;
        doctorId: number;
    }) {
        return this.citasService.create(body);
    }

    @Get()
    findAll() {
        return this.citasService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.citasService.findOne(id);
    }

    @Patch(':id/cancelar')
    cancelar(@Param('id', ParseIntPipe) id: number) {
        return this.citasService.cancelar(id);
    }
}