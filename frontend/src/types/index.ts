export interface User {
  id: number;
  nombre: string;
  email: string;
  roles: Role[];
  created_at: string;
  updated_at: string;
}

export interface Role {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Tour {
  id: number;
  nombre: string;
  destino: string;
  descripcion: string;
  precio: number;
  fecha_inicio: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTourDto {
  nombre: string;
  destino: string;
  descripcion: string;
  precio: number;
  fecha_inicio: string;
}

export interface UpdateTourDto {
  nombre?: string;
  destino?: string;
  descripcion?: string;
  precio?: number;
  fecha_inicio?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  nombre: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface Permission {
  action: string;
  subject: string;
}
