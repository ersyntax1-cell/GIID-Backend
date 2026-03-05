import {
    Body,
    Controller,
    Get,
    Post,
    Req,
    UnauthorizedException,
    UseGuards,
} from '@nestjs/common';

import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserDto } from 'src/user/dto/user.dto';
import { UserService } from 'src/user/user.service';

import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guard/auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(
        private authService: AuthService,
        private usersService: UserService,
    ) { }


    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiBody({ type: UserDto })
    @ApiResponse({ status: 201, description: 'User registered successfully; returns access token' })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async register(@Body() body: UserDto) {
        const user = await this.usersService.create(body);
        return this.authService.login(user);
    }

    @Post('login')
    @ApiOperation({ summary: 'Login with name and password' })
    @ApiBody({ type: UserDto })
    @ApiResponse({ status: 200, description: 'Login successful; returns access token' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async login(@Body() body: UserDto) {
        const user = await this.authService.validateUser(body.name, body.password);

        if (!user) {
            throw new UnauthorizedException('The name or password is incorrect.');
        }

        return this.authService.login(user);
    }

    @UseGuards(JwtAuthGuard)
    @Get('token')
    @ApiOperation({ summary: 'Validate JWT and return user payload' })
    @ApiResponse({ status: 200, description: 'Token is valid; returns valid flag and user' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    checkToken(
        @Req() req: Request
    ) {
        return {
            valid: true,
            user: req['user']
        };
    }
}
