# Tours API - Backend

API REST desarrollada con NestJS para gestión de tours turísticos.

## Tecnologías Utilizadas

- **NestJS** - Framework de Node.js
- **TypeORM** - ORM para base de datos
- **PostgreSQL** - Base de datos
- **JWT** - Autenticación
- **CASL** - Autorización
- **bcrypt** - Hash de contraseñas
- **class-validator** - Validaciones

## Características

### Autenticación y Autorización
- Registro y login de usuarios
- JWT tokens
- Roles: admin, editor
- Permisos basados en CASL

### Entidades
- **User**: Usuarios del sistema
- **Role**: Roles de usuario
- **Tour**: Tours turísticos

### Endpoints

#### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

#### Tours (Protegidos)
- `GET /api/tours` - Listar tours (requiere: read Tour)
- `GET /api/tours/:id` - Obtener tour (requiere: read Tour)
- `POST /api/tours` - Crear tour (requiere: create Tour)
- `PATCH /api/tours/:id` - Actualizar tour (requiere: update Tour)
- `DELETE /api/tours/:id` - Eliminar tour (requiere: delete Tour)

## Configuración

### Variables de Entorno
El archivo `.env` ya está configurado con:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=tours_api

JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=24h

PORT=3001
NODE_ENV=development
```

### Base de Datos
1. Instala PostgreSQL
2. Crea una base de datos llamada `tours_api`
3. Actualiza las credenciales en `.env` si es necesario

## Instalación y Ejecución

```bash
# Las dependencias ya están instaladas
# Para instalar de nuevo:
npm install

# Ejecutar en modo desarrollo
npm run start:dev

# Ejecutar en modo producción
npm run build
npm run start:prod
```

## Usuario Administrador por Defecto

La aplicación crea automáticamente un usuario administrador:
- **Email**: admin@tours.com
- **Contraseña**: admin123

## Roles y Permisos

### Admin
- Puede gestionar todo (manage all)

### Editor
- Puede crear, leer y actualizar tours
- Puede eliminar tours

### Usuario Normal
- Solo puede leer tours

## Arquitectura

### Estructura de Directorios
```
src/
├── auth/           # Autenticación y autorización
│   ├── dto/        # DTOs de auth
│   ├── guards/     # Guards personalizados
│   ├── strategies/ # Estrategias JWT
│   └── casl/       # Factory de CASL
├── users/          # Gestión de usuarios
│   └── dto/        # DTOs de usuarios
├── tours/          # CRUD de tours
│   └── dto/        # DTOs de tours
├── entities/       # Entidades de TypeORM
├── database/       # Seeder de datos iniciales
└── main.ts         # Punto de entrada
```

### Patrones Implementados
- **Dependency Injection** - Inyección de dependencias de NestJS
- **Repository Pattern** - Para acceso a datos
- **DTO Pattern** - Para transferencia de datos
- **Guard Pattern** - Para protección de rutas
- **Factory Pattern** - Para CASL abilities

## Próximos Pasos

Ahora puedes:
1. Configurar PostgreSQL
2. Ejecutar `npm run start:dev`
3. Probar los endpoints con Postman
4. Continuar con el frontend React
