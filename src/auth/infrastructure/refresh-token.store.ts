import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Types } from 'mongoose';
import ms from 'ms';
import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/redis/redis.module';


const KEY_PREFIX = 'auth:refresh:';

@Injectable()
export class RefreshTokenStore {
  private readonly ttlSeconds: number;

  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly config: ConfigService,
  ) {
    const expiresIn = this.config.get<string>('REFRESH_TOKEN_EXPIRES_IN') ?? '7d';
    const ttlMs = (ms as (value: string) => number | undefined)(expiresIn);
    if (typeof ttlMs !== 'number' || ttlMs < 1000) {
      throw new Error('REFRESH_TOKEN_EXPIRES_IN must be a valid duration (e.g. 7d, 24h)');
    }
    this.ttlSeconds = Math.floor(ttlMs / 1000);
  }

  async set(tokenHash: string, userId: Types.ObjectId): Promise<void> {
    const key = KEY_PREFIX + tokenHash;
    await this.redis.setex(key, this.ttlSeconds, userId.toString());
  }

  async getUserId(tokenHash: string): Promise<string | null> {
    const key = KEY_PREFIX + tokenHash;
    return this.redis.get(key);
  }

  async revoke(tokenHash: string): Promise<void> {
    const key = KEY_PREFIX + tokenHash;
    await this.redis.del(key);
  }

  async revokeAndGetUserId(tokenHash: string): Promise<string | null> {
    const key = KEY_PREFIX + tokenHash;
    const userId = await this.redis.get(key);
    if (userId) {
      await this.redis.del(key);
    }
    return userId;
  }
}
