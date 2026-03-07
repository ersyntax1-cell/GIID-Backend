import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {
        return super.canActivate(context);
    }

    handleRequest<TUser>(err: Error | null, user: TUser | false): TUser {
        if (err) {
            throw err instanceof UnauthorizedException ? err : new UnauthorizedException('Invalid or expired token');
        }
        if (!user) {
            throw new UnauthorizedException('Unauthorized');
        }
        return user;
    }
}
