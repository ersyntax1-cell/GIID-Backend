import {
    Body,
    Controller,
    Get,
    Post,
    Req,
    UnauthorizedException,
    UseGuards,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { UserService } from 'src/user/user.service';
import { UserDto } from 'src/user/dto/user.dto';
import { JwtAuthGuard } from './guard/auth.guard';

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

    @UseGuards(JwtAuthGuard)
    @Get("token")
    checkToken (
        @Req() req: Request
    ) {
        return {
            valid: true,
            user: req['user']
        };
    }
}
