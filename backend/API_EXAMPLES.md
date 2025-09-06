# Ejemplos de API Requests - Tours API

## Configuración
Base URL: `http://localhost:3001/api`

## 1. Autenticación

### Registrar Usuario
```bash
POST /auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@test.com",
  "password": "123456"
}
```

### Login - Usuario Admin
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "admin@tours.com",
  "password": "admin123"
}
```

### Login - Usuario Normal
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "juan@test.com",
  "password": "123456"
}
```

## 2. Tours (Requieren Autenticación)

### Obtener todos los tours
```bash
GET /tours
Authorization: Bearer {token}
```

### Crear un tour (Solo admin/editor)
```bash
POST /tours
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Tour Antigua Guatemala",
  "destino": "Antigua Guatemala",
  "descripcion": "Un recorrido por la histórica ciudad colonial de Antigua Guatemala",
  "precio": 150.00,
  "fecha_inicio": "2024-12-15"
}
```

### Obtener un tour específico
```bash
GET /tours/1
Authorization: Bearer {token}
```

### Actualizar un tour (Solo admin/editor)
```bash
PATCH /tours/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Tour Antigua Guatemala - Actualizado",
  "precio": 175.00
}
```

### Eliminar un tour (Solo admin/editor)
```bash
DELETE /tours/1
Authorization: Bearer {token}
```

## 3. Flujo de Prueba Recomendado

1. **Hacer login como admin**:
   - POST `/auth/login` con credenciales admin
   - Guardar el token recibido

2. **Crear algunos tours**:
   - POST `/tours` con diferentes datos
   - Verificar que se crean correctamente

3. **Probar permisos**:
   - Hacer login como usuario normal
   - Intentar crear un tour (debería fallar)
   - Intentar obtener tours (debería funcionar)

4. **Probar CRUD completo**:
   - Obtener todos los tours
   - Obtener un tour específico
   - Actualizar un tour
   - Eliminar un tour

## Respuestas Esperadas

### Login Exitoso
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nombre": "Administrador",
    "email": "admin@tours.com",
    "roles": [
      {
        "id": 1,
        "name": "admin"
      }
    ]
  }
}
```

### Tour Creado
```json
{
  "id": 1,
  "nombre": "Tour Antigua Guatemala",
  "destino": "Antigua Guatemala",
  "descripcion": "Un recorrido por la histórica ciudad colonial de Antigua Guatemala",
  "precio": "150.00",
  "fecha_inicio": "2024-12-15",
  "created_at": "2024-09-06T...",
  "updated_at": "2024-09-06T..."
}
```

### Error de Permisos
```json
{
  "statusCode": 403,
  "message": "Forbidden resource",
  "error": "Forbidden"
}
```
