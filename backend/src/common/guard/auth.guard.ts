import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';

@Injectable() 
export class AuthGuard implements CanActivate {
    constructor(
        private readonly JwtService: JwtService,
        private readonly ConfigService: ConfigService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('Token não enviado.');
        }

        const secretKey = this.ConfigService.get('SECRET_KEY');

        try {
            const payload = await this.JwtService.verifyAsync(token, {
                secret: secretKey,
            });

            request.user = payload;

        } catch(error) {
            throw new UnauthorizedException('Token inválido.')

        }

        return true;
        
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];

        if (type == 'Bearer') {
            return token;

        } 
    }





}