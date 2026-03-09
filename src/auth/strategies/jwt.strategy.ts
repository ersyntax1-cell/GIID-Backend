import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy as JwtStrategyBase } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Payload } from '../models/payload.model';

@Injectable()
export class JwtStrategy extends PassportStrategy(JwtStrategyBase) {
  constructor(configService: ConfigService) {
    const jwtSecret = configService.get<string>('ACCESS_TOKEN_KEY');
    if (!jwtSecret) {
      throw new Error('ACCESS_TOKEN_KEY is not defined in .env');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  // http, https protocol, rest api, mongodb, sql

  async validate(payload: Payload) {
    return { userId: payload.sub, name: payload.name };
  }
}
