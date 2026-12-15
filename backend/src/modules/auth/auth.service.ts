import { UserService } from './../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt'
;
@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private readonly userService: UserService,
    ) {}

    async login(LoginDto: LoginDto) {
        const user = await this.userService.findByEmail(LoginDto.email);

        if (user) {
            if (await bcrypt.compare(LoginDto.password, user.password)) {
                const payload = {email: user.email, sub: user.id };
                return {
                    accessToken: await this.jwtService.signAsync(payload),
                };
            } else {
                throw new UnauthorizedException('Email e/ ou senha inválidos.')

            }
        }

        throw new UnauthorizedException('Email e/ ou senha inválidos.')
    }
}
