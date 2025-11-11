import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { JwtStrategy } from './strategy/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { UserModule } from 'src/user/user.module';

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
  providers: [AuthService, JwtStrategy],
  exports: [AuthService]
})
export class AuthModule { }
