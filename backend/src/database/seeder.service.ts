import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role } from '../entities';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
  ) {}

  async onModuleInit() {
    console.log('🌱 Ejecutando seeder...');
    await this.seedRoles();
    await this.seedUsers();
    console.log('✅ Seeder completado');
  }

  private async seedRoles() {
    const roles = [
      { name: 'admin', description: 'Administrador con todos los permisos' },
      { name: 'editor', description: 'Editor que puede gestionar tours' },
      { name: 'user', description: 'Usuario básico solo lectura' }
    ];
    
    for (const roleData of roles) {
      const existingRole = await this.rolesRepository.findOne({
        where: { name: roleData.name },
      });
      
      if (!existingRole) {
        const role = this.rolesRepository.create(roleData);
        await this.rolesRepository.save(role);
        console.log(`Rol '${roleData.name}' creado`);
      }
    }
  }

  private async seedUsers() {
    const users = [
      {
        nombre: 'Super Administrador',
        email: 'admin@tours.com',
        password: 'admin123',
        roles: ['admin']
      },
      {
        nombre: 'Editor de Tours',
        email: 'editor@tours.com',
        password: 'editor123',
        roles: ['editor']
      },
      {
        nombre: 'Usuario Básico',
        email: 'user@tours.com',
        password: 'user123',
        roles: ['user']
      }
    ];

    for (const userData of users) {
      const existingUser = await this.usersRepository.findOne({
        where: { email: userData.email },
        relations: ['roles'],
      });

      if (!existingUser) {
        const userRoles = await this.rolesRepository.find({
          where: userData.roles.map(roleName => ({ name: roleName }))
        });

        const user = this.usersRepository.create({
          nombre: userData.nombre,
          email: userData.email,
          password: userData.password,
          roles: userRoles,
        });

        await this.usersRepository.save(user);
        console.log(`Usuario creado: ${userData.email} / ${userData.password} [${userData.roles.join(', ')}]`);
      }
    }
  }
}
