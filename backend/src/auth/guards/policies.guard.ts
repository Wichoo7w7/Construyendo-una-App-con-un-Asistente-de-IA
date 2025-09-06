import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AbilityFactory, AppAbility } from '../casl/ability.factory';
import { UsersService } from '../../users/users.service';

export const CHECK_POLICIES_KEY = 'check_policy';
export const CheckPolicies = (...handlers: AppPolicyHandler[]) =>
  SetMetadata(CHECK_POLICIES_KEY, handlers);

interface PolicyHandler {
  handle(ability: AppAbility): boolean;
}

type PolicyHandlerCallback = (ability: AppAbility) => boolean;

export type AppPolicyHandler = PolicyHandler | PolicyHandlerCallback;

function SetMetadata<K = string, V = any>(
  metadataKey: K,
  metadataValue: V,
): ClassDecorator & MethodDecorator {
  const decoratorFactory = (target: any, key?: any, descriptor?: any) => {
    if (descriptor) {
      Reflect.defineMetadata(metadataKey, metadataValue, descriptor.value);
      return descriptor;
    }
    Reflect.defineMetadata(metadataKey, metadataValue, target);
    return target;
  };
  decoratorFactory.KEY = metadataKey;
  return decoratorFactory;
}

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private abilityFactory: AbilityFactory,
    private usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const policyHandlers =
      this.reflector.get<AppPolicyHandler[]>(
        CHECK_POLICIES_KEY,
        context.getHandler(),
      ) || [];

    if (policyHandlers.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    const fullUser = await this.usersService.findOne(user.userId);
    
    if (!fullUser) {
      throw new ForbiddenException('Usuario no encontrado');
    }

    const ability = this.abilityFactory.createForUser(fullUser);

    return policyHandlers.every((handler) =>
      this.execPolicyHandler(handler, ability),
    );
  }

  private execPolicyHandler(handler: AppPolicyHandler, ability: AppAbility) {
    if (typeof handler === 'function') {
      return handler(ability);
    }
    return handler.handle(ability);
  }
}
