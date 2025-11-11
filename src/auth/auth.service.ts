import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserDocument } from 'src/user/schema/user.schema';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {

    constructor(
        private userService: UserService,
        private jwtService: JwtService,
    ) {
    }

    async validateUser(email: string, password: string): Promise<UserDocument | null> {
        return this.userService.validateUser(email, password);
    }

    async login(user: UserDocument) {
        const payload = { name: user.name, sub: user._id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}
