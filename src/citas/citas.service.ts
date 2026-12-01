import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PacientesService } from '../pacientes/pacientes.service.js';

@Injectable()
export class CitasService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly pacientesService: PacientesService
    ) { }

    async create(data: {
        patientID: number;
        date: string;
        doctorId: number;
    }) {
        const paciente = await this.pacientesService.findOne(data.patientID);

        if (!paciente) {
            throw new NotFoundException('El paciente no existe');
        }

        return this.prisma.appointment.create({
            data: {
                patientID: data.patientID,
                date: new Date(data.date),
                doctorId: data.doctorId
            }
        });
    }

    findAll() {
        return this.prisma.appointment.findMany({
            include: {
                patient: true
            }
        });
    }

    async findOne(id: number) {
        const cita = await this.prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: true
            }
        });

        if (!cita) {
            throw new NotFoundException('La cita no existe');
        }

        return cita;
    }

    async cancelar(id: number) {
        await this.findOne(id);

        return this.prisma.appointment.update({
            where: { id },
            data: {
                status: 'CANCELADA'
            }
        });
    }
}