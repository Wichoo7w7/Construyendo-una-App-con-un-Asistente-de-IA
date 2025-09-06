# Tours App - Frontend

Aplicación React con TypeScript para gestión de tours turísticos.

## Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de construcción rápida
- **Tailwind CSS** - Framework de CSS utility-first
- **Zustand** - Gestión de estado global
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos

## Características

### Autenticación
- Login con email y contraseña
- Estado persistente en localStorage
- Interceptores de Axios para tokens JWT
- Logout automático en errores 401

### Gestión de Estado
- Zustand para estado global
- Store de autenticación con persistencia
- Manejo de permisos basado en roles

### Interfaz de Usuario
- Design system con Tailwind CSS
- Componentes reutilizables
- Layout responsivo
- Modal para crear/editar tours
- Sidebar con navegación basada en permisos

### Permisos y Roles
- **Admin**: Acceso completo a todo
- **Editor**: CRUD de tours
- **Usuario**: Solo lectura de tours

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.tsx      # Barra superior con usuario
│   ├── Sidebar.tsx     # Navegación lateral
│   ├── Login.tsx       # Formulario de login
│   ├── TourModal.tsx   # Modal para tours
│   └── PrivateLayout.tsx # Layout principal
├── pages/              # Páginas principales
│   ├── Dashboard.tsx   # Dashboard con estadísticas
│   └── ToursPage.tsx   # CRUD de tours
├── stores/             # Estado global
│   └── authStore.ts    # Store de autenticación
├── services/           # Servicios API
│   ├── api.ts          # Configuración de Axios
│   └── toursService.ts # Servicio de tours
├── types/              # Tipos TypeScript
│   └── index.ts        # Interfaces y tipos
├── App.tsx             # Componente principal
└── main.tsx            # Punto de entrada
```

## Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

## Configuración

### Variables de Entorno
La aplicación se conecta automáticamente a:
- **Backend API**: `http://localhost:3001/api`

### Usuario de Prueba
- **Email**: admin@tours.com
- **Contraseña**: admin123

## Funcionalidades Implementadas

### ✅ Autenticación
- [x] Formulario de login
- [x] Persistencia de sesión
- [x] Logout con limpieza de estado
- [x] Manejo de errores de autenticación

### ✅ Layout y Navegación
- [x] Header con información del usuario
- [x] Sidebar con navegación basada en permisos
- [x] Layout responsivo

### ✅ CRUD de Tours
- [x] Lista de tours con tarjetas
- [x] Modal para crear tours
- [x] Modal para editar tours
- [x] Eliminar tours con confirmación
- [x] Validaciones de formulario
- [x] Estados de carga y error

### ✅ Permisos y Seguridad
- [x] Visibilidad condicional de botones
- [x] Navegación basada en roles
- [x] Interceptores de API
- [x] Manejo de errores 401/403

### ✅ Dashboard
- [x] Estadísticas básicas
- [x] Actividades recientes
- [x] Cards informativos

## Próximos Pasos

1. **Instalar dependencias**:
   ```bash
   cd frontend
   npm install
   ```

2. **Ejecutar la aplicación**:
   ```bash
   npm run dev
   ```

3. **Acceder a la aplicación**:
   - URL: http://localhost:3000
   - Login con: admin@tours.com / admin123

## Integración con Backend

La aplicación está configurada para funcionar con el backend NestJS:
- **Base URL**: `http://localhost:3001/api`
- **Endpoints utilizados**:
  - `POST /auth/login` - Autenticación
  - `GET /tours` - Listar tours
  - `POST /tours` - Crear tour
  - `PATCH /tours/:id` - Actualizar tour
  - `DELETE /tours/:id` - Eliminar tour

## Características Técnicas

### Gestión de Estado
- Zustand con middleware de persistencia
- Estado tipado con TypeScript
- Acciones síncronas y asíncronas

### Interceptores HTTP
- Adición automática de tokens JWT
- Manejo de errores de autenticación
- Redirección automática al login

### Componentes
- Componentes funcionales con hooks
- Props tipadas con TypeScript
- Estilos con Tailwind CSS

¡La aplicación está lista para usar! 🚀
