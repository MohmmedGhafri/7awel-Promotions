import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class SimulatedAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    request.user = { id: 1 };
    return true;
  }
}