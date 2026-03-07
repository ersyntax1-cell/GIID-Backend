import {
    ExecutionContext,
    Injectable,
    UnauthorizedException
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtRefreshGuard extends AuthGuard('jwt-refresh') {
    async canActivate(context: ExecutionContext) {
        try {
            const result = (await super.canActivate(context)) as boolean;
            const request = context.switchToHttp().getRequest();
            await super.logIn(request);
            return result;
        } catch (err) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }
}