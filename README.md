# 🏝️ Tours Management System

Sistema completo de gestión de tours con **autenticación JWT**, **autorización basada en roles** y **CRUD completo** desarrollado con NestJS y React.

## 🚀 Demo en Vivo

- **Repository**: [GitHub](https://github.com/Wichoo7w7/Construyendo-una-App-con-un-Asistente-de-IA)
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:3001/api`

## 📋 Características Principales

### ✨ Sistema de Roles Implementado
- **🔴 Admin**: Acceso completo (CRUD tours + gestión usuarios)
- **🔵 Editor**: Crear y editar tours (sin eliminar)
- **🟢 User**: Solo lectura (visualizar tours)

### 🔐 Usuarios de Prueba
```
👨‍💼 Admin:  admin@tours.com  / admin123
👨‍💻 Editor: editor@tours.com / editor123  
👤 User:   user@tours.com   / user123
```

### 🛠️ Funcionalidades
- ✅ **CRUD Completo** de tours con permisos por rol
- ✅ **Autenticación JWT** segura
- ✅ **Autorización granular** con CASL
- ✅ **Búsqueda avanzada** con filtros
- ✅ **UI moderna** y responsiva
- ✅ **Base de datos PostgreSQL** con Docker
- ✅ **Seeder automático** con datos de prueba

## 🏗️ Arquitectura del Sistema

```
📁 Proyecto/
├── 🔧 backend/          # API REST NestJS
│   ├── src/
│   │   ├── auth/        # Autenticación JWT + CASL
│   │   ├── tours/       # CRUD Tours
│   │   ├── users/       # Gestión usuarios
│   │   └── entities/    # Modelos de datos
│   └── database.sqlite  # BD desarrollo
├── 🎨 frontend/         # React + TypeScript
│   ├── src/
│   │   ├── components/  # Componentes reutilizables
│   │   ├── pages/       # Páginas principales
│   │   ├── services/    # API calls
│   │   └── stores/      # Estado global (Zustand)
├── 🐳 docker-compose.yml # PostgreSQL containerizado
└── 📚 init-scripts/    # Scripts de inicialización BD
```

## 🛠️ Tecnologías Utilizadas

### Backend
- **NestJS** - Framework Node.js empresarial
- **TypeORM** - ORM para TypeScript/JavaScript
- **PostgreSQL** - Base de datos relacional
- **JWT** - Autenticación segura
- **CASL** - Autorización granular
- **bcrypt** - Hash de contraseñas

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool moderno
- **Tailwind CSS** - Framework de estilos
- **Zustand** - Gestión de estado ligera
- **Lucide React** - Iconos modernos

### DevOps
- **Docker** - Containerización
- **PostgreSQL** - Base de datos en contenedor
- **Git** - Control de versiones

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- Docker Desktop
- Git

### 1️⃣ Clonar el Repositorio
```bash
git clone https://github.com/Wichoo7w7/Construyendo-una-App-con-un-Asistente-de-IA.git
cd Construyendo-una-App-con-un-Asistente-de-IA
```

### 2️⃣ Configurar Base de Datos (Docker)
```bash
# Iniciar PostgreSQL en Docker
docker-compose up -d

# Verificar que esté funcionando
docker ps
```

### 3️⃣ Configurar Backend
```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar migraciones y seeder
npm run start:dev
```

### 4️⃣ Configurar Frontend
```bash
cd ../frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### 5️⃣ Acceder a la Aplicación
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Base de datos**: PostgreSQL en puerto 5432

## 🔧 Variables de Entorno

### Backend (.env)
```env
# Base de datos
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=tours_app
DATABASE_PASSWORD=tours_secure_2025
DATABASE_NAME=tours_api

# JWT
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRES_IN=24h

# Aplicación
PORT=3001
NODE_ENV=development
```

## 📱 Uso del Sistema

### 🔐 Autenticación
1. Accede a http://localhost:3000
2. Usa cualquiera de los usuarios de prueba:
   - **Admin**: `admin@tours.com` / `admin123`
   - **Editor**: `editor@tours.com` / `editor123`
   - **User**: `user@tours.com` / `user123`

### 🏝️ Gestión de Tours

#### Como Admin:
- ✅ Crear nuevos tours
- ✅ Editar tours existentes
- ✅ Eliminar tours
- ✅ Ver todos los tours
- ✅ Gestionar usuarios

#### Como Editor:
- ✅ Crear nuevos tours
- ✅ Editar tours existentes
- ✅ Ver todos los tours
- ❌ No puede eliminar tours
- ❌ No puede gestionar usuarios

#### Como User:
- ✅ Ver todos los tours
- ❌ No puede crear/editar/eliminar
- ❌ No puede gestionar usuarios

## 🔍 API Endpoints

### Autenticación
```
POST /api/auth/login      # Iniciar sesión
POST /api/auth/register   # Registrar usuario
```

### Tours
```
GET    /api/tours         # Listar tours (Todos)
GET    /api/tours/:id     # Ver tour específico (Todos)
POST   /api/tours         # Crear tour (Admin/Editor)
PATCH  /api/tours/:id     # Actualizar tour (Admin/Editor)
DELETE /api/tours/:id     # Eliminar tour (Solo Admin)
```

### Usuarios
```
GET    /api/users         # Listar usuarios (Solo Admin)
GET    /api/users/:id     # Ver usuario específico (Solo Admin)
POST   /api/users         # Crear usuario (Solo Admin)
PATCH  /api/users/:id     # Actualizar usuario (Solo Admin)
DELETE /api/users/:id     # Eliminar usuario (Solo Admin)
```

## 🧪 Testing

### Backend
```bash
cd backend

# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Coverage
npm run test:cov
```

### Frontend
```bash
cd frontend

# Tests con Jest
npm run test

# Tests con coverage
npm run test:coverage
```

## 📦 Estructura de la Base de Datos

### Entidades Principales

#### Users
```sql
- id (PK)
- nombre
- email (unique)
- password (hashed)
- created_at
- updated_at
```

#### Roles
```sql
- id (PK)
- name (admin/editor/user)
- created_at
- updated_at
```

#### Tours
```sql
- id (PK)
- nombre
- destino
- descripcion
- precio
- fecha_inicio
- created_at
- updated_at
```

#### User_Roles (Relación Many-to-Many)
```sql
- user_id (FK)
- role_id (FK)
```

## 🔒 Seguridad Implementada

- ✅ **Autenticación JWT** con expiración
- ✅ **Hash de contraseñas** con bcrypt
- ✅ **Autorización granular** con CASL
- ✅ **Validación de datos** en todos los endpoints
- ✅ **Guards de protección** en rutas sensibles
- ✅ **Cors configurado** correctamente
- ✅ **Variables de entorno** para datos sensibles

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Desarrollado con ❤️ por [Wichoo7w7](https://github.com/Wichoo7w7)**

---

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la [documentación completa](./FUNCIONALIDADES_COMPLETADAS.md)
2. Abre un [issue](https://github.com/Wichoo7w7/Construyendo-una-App-con-un-Asistente-de-IA/issues)
3. Contacta al desarrollador

---

⭐ **¡Dale una estrella al proyecto si te fue útil!** ⭐
