import { createHash } from 'crypto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Types } from 'mongoose';
import { nanoid } from 'nanoid';
import { UserDocument } from 'src/user/schema/user.schema';
import { UserService } from 'src/user/user.service';

import { RefreshTokenStore } from './infrastructure/refresh-token.store';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
        private readonly refreshTokenStore: RefreshTokenStore,
    ) {}

    async validateUser(name: string, password: string): Promise<UserDocument | null> {
        return this.userService.validateUser(name, password);
    }

    async login(user: UserDocument) {
        const access_token = this.jwtService.sign({ name: user.name, sub: user._id });
        const refresh_token = await this.createRefreshToken(user._id as Types.ObjectId);
        return { access_token, refresh_token };
    }

    async refresh(refreshToken: string) {
        const hash = this.hashToken(refreshToken);
        const userId = await this.refreshTokenStore.revokeAndGetUserId(hash);
        if (!userId) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
        const user = await this.userService.findById(new Types.ObjectId(userId));
        if (!user) {
            throw new UnauthorizedException('User not found');
        }
        const access_token = this.jwtService.sign({ name: user.name, sub: user._id });
        const refresh_token = await this.createRefreshToken(user._id as Types.ObjectId);
        return { access_token, refresh_token };
    }

    async logout(refreshToken: string): Promise<void> {
        const hash = this.hashToken(refreshToken);
        await this.refreshTokenStore.revoke(hash);
    }

    private async createRefreshToken(userId: Types.ObjectId): Promise<string> {
        const token = nanoid(32);
        const hash = this.hashToken(token);
        await this.refreshTokenStore.set(hash, userId);
        return token;
    }

    private hashToken(token: string): string {
        return createHash('sha256').update(token).digest('hex');
    }
}
