import { Module } from '@nestjs/common';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';

import { PassportModule } from '@nestjs/passport';
import { UserModule } from 'src/user/user.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RefreshTokenStore } from './infrastructure/refresh-token.store';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    UserModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => {
        const secret = configService.get<string>('ACCESS_TOKEN_KEY');
        const expiresIn = configService.get<string>('ACCESS_TOKEN_EXPIRES_IN');

        if (!secret || !expiresIn) {
          throw new Error('ACCESS_TOKEN_KEY or ACCESS_TOKEN_EXPIRES_IN is not defined in .env');
        }

        return {
          secret,
          signOptions: { expiresIn: expiresIn as any }
        };
      },
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RefreshTokenStore],
  exports: [AuthService],
})
export class AuthModule { }
