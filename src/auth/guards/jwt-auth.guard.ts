
import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import jwt from 'jsonwebtoken';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import { EnvVars } from '../../config/env.validation.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly configService: ConfigService<EnvVars, true>,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const isPublic = this.reflector.getAllAndOverride<boolean>(
            IS_PUBLIC_KEY,
            [
                context.getHandler(),
                context.getClass()
            ]
        );

        if (isPublic) {
            return true;
        }

        const request = context.switchToHttp().getRequest();

        const header = request.headers.authorization;

        if (!header || !header.startsWith('Bearer ')) {
            throw new UnauthorizedException('Token no proporcionado');
        }

        try {
            request.user = jwt.verify(
                header.split(' ')[1],
                this.configService.getOrThrow('JWT_SECRET', { infer: true })
            );

            return true;

        } catch {
            throw new UnauthorizedException('Token inválido o expirado');
        }
    }
}
