import { useEffect } from 'react';
import { useAuthStore } from './stores/authStore';
import Login from './components/Login';
import PrivateLayout from './components/PrivateLayout';

function App() {
  const { isAuthenticated, token } = useAuthStore();

  // Verificar si hay un token guardado al cargar la aplicación
  useEffect(() => {
    // El store de Zustand con persist ya maneja la carga automática
    // Solo necesitamos asegurarnos de que el estado esté sincronizado
  }, []);

  return (
    <div className="App">
      {isAuthenticated && token ? (
        <PrivateLayout />
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
