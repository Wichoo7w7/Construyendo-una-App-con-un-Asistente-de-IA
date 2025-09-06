-- Script de inicialización para crear usuarios con restricciones
-- Se ejecuta automáticamente cuando se crea el contenedor

-- Usuario tours_admin ya existe (del docker-compose.yml)
-- Crear usuarios adicionales con diferentes niveles de acceso

-- 1. Usuario de solo lectura (read-only)
CREATE USER tours_readonly WITH PASSWORD 'readonly_2025';
GRANT CONNECT ON DATABASE tours_api TO tours_readonly;
GRANT USAGE ON SCHEMA public TO tours_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO tours_readonly;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO tours_readonly;

-- 2. Usuario de aplicación con permisos limitados
CREATE USER tours_app WITH PASSWORD 'app_secure_2025';
GRANT CONNECT ON DATABASE tours_api TO tours_app;
GRANT USAGE ON SCHEMA public TO tours_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO tours_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO tours_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tours_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO tours_app;

-- 3. Otorgar permisos completos al usuario admin
GRANT ALL PRIVILEGES ON DATABASE tours_api TO tours_admin;
GRANT ALL PRIVILEGES ON SCHEMA public TO tours_admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO tours_admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO tours_admin;
