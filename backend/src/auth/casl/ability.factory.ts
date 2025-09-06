import { Ability, AbilityBuilder, AbilityClass, ExtractSubjectType, InferSubjects } from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { User, Tour, Role } from '../../entities';

type Subjects = InferSubjects<typeof User | typeof Tour | typeof Role> | 'all';

export type AppAbility = Ability<[string, Subjects]>;

@Injectable()
export class AbilityFactory {
  createForUser(user: User) {
    const { can, cannot, build } = new AbilityBuilder<Ability<[string, Subjects]>>(
      Ability as AbilityClass<AppAbility>,
    );

    // Obtener todos los roles del usuario
    const userRoles = user.roles?.map(role => role.name) || [];

    // Permisos para ADMIN
    if (userRoles.includes('admin')) {
      can('manage', 'all'); // Administrador puede hacer todo
    }
    // Permisos para EDITOR
    else if (userRoles.includes('editor')) {
      can('read', Tour);
      can('create', Tour);
      can('update', Tour);
      can('delete', Tour);
      
      can('read', User); // Solo lectura de usuarios
      cannot('create', User);
      cannot('update', User);
      cannot('delete', User);
    }
    // Permisos para USER (solo lectura)
    else if (userRoles.includes('user')) {
      can('read', Tour); // Solo ver tours
      
      cannot('create', Tour);
      cannot('update', Tour);
      cannot('delete', Tour);
      
      cannot('read', User);
      cannot('create', User);
      cannot('update', User);
      cannot('delete', User);
    }
    else {
      can('read', Tour); // Por defecto solo lectura de tours
    }

    // Todos los usuarios pueden leer y actualizar su propio perfil
    can('read', User, { id: user.id });
    can('update', User, { id: user.id });

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}
