
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { EnvVars } from '../config/env.validation.js';

@Injectable()
export class PrismaService extends PrismaClient {
    constructor(
        private readonly configService: ConfigService<EnvVars, true>,
    ) {
        const adapter = new PrismaPg({
            connectionString: configService.getOrThrow('DATABASE_URL', {
                infer: true,
            }),
        });

        super({ adapter });
    }
}
