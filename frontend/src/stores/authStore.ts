import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthResponse, LoginDto, RegisterDto, Permission } from '../types';
import { authService } from '../services/authApi';

interface AuthState {
  user: User | null;
  token: string | null;
  permissions: Permission[];
  isAuthenticated: boolean;
  login: (credentials: LoginDto) => Promise<void>;
  register: (userData: RegisterDto) => Promise<void>;
  logout: () => void;
  hasPermission: (action: string, subject: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      permissions: [],
      isAuthenticated: false,

      login: async (credentials: LoginDto) => {
        try {
          const response = await authService.login(credentials.email, credentials.password);
          const { access_token, user } = response;
          
          // Generar permisos basados en roles
          const permissions = generatePermissions(user);
          
          set({
            user,
            token: access_token,
            permissions,
            isAuthenticated: true,
          });
        } catch (error) {
          console.error('Error en login:', error);
          throw error;
        }
      },

      register: async (userData: RegisterDto) => {
        try {
          await authService.register(userData);
        } catch (error) {
          console.error('Error en registro:', error);
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          permissions: [],
          isAuthenticated: false,
        });
      },

      hasPermission: (action: string, subject: string) => {
        const { permissions, user } = get();
        
        // Los administradores pueden hacer todo
        if (user?.roles?.some(role => role.name === 'admin')) {
          return true;
        }
        
        return permissions.some(
          permission => permission.action === action && permission.subject === subject
        );
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Función para generar permisos basados en roles
function generatePermissions(user: User): Permission[] {
  const permissions: Permission[] = [];
  
  if (!user.roles) return permissions;
  
  user.roles.forEach(role => {
    switch (role.name) {
      case 'admin':
        permissions.push(
          { action: 'manage', subject: 'all' },
          { action: 'create', subject: 'Tour' },
          { action: 'read', subject: 'Tour' },
          { action: 'update', subject: 'Tour' },
          { action: 'delete', subject: 'Tour' },
          { action: 'manage', subject: 'User' }
        );
        break;
      case 'editor':
        permissions.push(
          { action: 'create', subject: 'Tour' },
          { action: 'read', subject: 'Tour' },
          { action: 'update', subject: 'Tour' },
          { action: 'delete', subject: 'Tour' }
        );
        break;
      default:
        permissions.push(
          { action: 'read', subject: 'Tour' }
        );
        break;
    }
  });
  
  return permissions;
}
