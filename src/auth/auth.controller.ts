import {
    Body,
    Controller,
    Post,
    UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { UserService } from 'src/user/user.service';
import { UserDto } from 'src/user/dto/user.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private authService: AuthService,
        private usersService: UserService,
    ) { }

    @Post('register')
    async register(@Body() body: UserDto) {
        const user = await this.usersService.create(body);
        return this.authService.login(user);
    }

    @Post('login')
    async login(@Body() body: UserDto) {
        const user = await this.authService.validateUser(body.name, body.password);

        if (!user) {
            throw new UnauthorizedException('The name or password is incorrect.');
        }

        return this.authService.login(user);
    }
}
