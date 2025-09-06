import React, { useState, useEffect } from 'react';
import { X, Trash2, Edit, Eye } from 'lucide-react';
import { Tour } from '../types';
import { useAuthStore } from '../stores/authStore';

interface TourModalEnhancedProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (tourData: any) => Promise<void>;
  onDelete?: (tourId: number) => Promise<void>;
  tour?: Tour | null;
  mode: 'create' | 'edit' | 'view';
}

const TourModalEnhanced: React.FC<TourModalEnhancedProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  onDelete,
  tour, 
  mode 
}) => {
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    nombre: '',
    destino: '',
    descripcion: '',
    precio: 0,
    fecha_inicio: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Definir permisos según el rol
  const userRole = user?.roles?.[0]?.name;
  const canEdit = userRole === 'admin' || userRole === 'editor';
  const canDelete = userRole === 'admin';

  useEffect(() => {
    if (tour) {
      setFormData({
        nombre: tour.nombre,
        destino: tour.destino,
        descripcion: tour.descripcion,
        precio: tour.precio,
        fecha_inicio: tour.fecha_inicio.split('T')[0],
      });
    } else {
      setFormData({
        nombre: '',
        destino: '',
        descripcion: '',
        precio: 0,
        fecha_inicio: '',
      });
    }
  }, [tour]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'view') return;
    
    setIsLoading(true);
    setError(null);

    try {
      if (onSave) {
        await onSave(formData);
        onClose();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el tour');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!tour || !onDelete) return;
    
    setIsLoading(true);
    setError(null);

    try {
      await onDelete(tour.id);
      setShowDeleteConfirm(false);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar el tour');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'precio' ? parseFloat(value) || 0 : value,
    });
  };

  if (!isOpen) return null;

  const isReadOnly = mode === 'view' || !canEdit;
  const showDeleteButton = (mode === 'edit' || mode === 'view') && canDelete && tour;

  const getTitle = () => {
    switch (mode) {
      case 'create':
        return 'Crear Nuevo Tour';
      case 'edit':
        return 'Editar Tour';
      case 'view':
        return 'Detalles del Tour';
      default:
        return 'Tour';
    }
  };

  const getIcon = () => {
    switch (mode) {
      case 'create':
        return <Edit className="h-5 w-5" />;
      case 'edit':
        return <Edit className="h-5 w-5" />;
      case 'view':
        return <Eye className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              {getIcon()}
              <h2 className="text-xl font-semibold text-gray-900">{getTitle()}</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                Nombre del Tour
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                required
                value={formData.nombre}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border px-3 py-2 ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : ''
                }`}
              />
            </div>

            <div>
              <label htmlFor="destino" className="block text-sm font-medium text-gray-700">
                Destino
              </label>
              <input
                type="text"
                id="destino"
                name="destino"
                required
                value={formData.destino}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border px-3 py-2 ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : ''
                }`}
              />
            </div>

            <div>
              <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700">
                Descripción
              </label>
              <textarea
                id="descripcion"
                name="descripcion"
                required
                rows={3}
                value={formData.descripcion}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border px-3 py-2 ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : ''
                }`}
              />
            </div>

            <div>
              <label htmlFor="precio" className="block text-sm font-medium text-gray-700">
                Precio ($)
              </label>
              <input
                type="number"
                id="precio"
                name="precio"
                required
                min="0"
                step="0.01"
                value={formData.precio}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border px-3 py-2 ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : ''
                }`}
              />
            </div>

            <div>
              <label htmlFor="fecha_inicio" className="block text-sm font-medium text-gray-700">
                Fecha de Inicio
              </label>
              <input
                type="date"
                id="fecha_inicio"
                name="fecha_inicio"
                required
                value={formData.fecha_inicio}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border px-3 py-2 ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : ''
                }`}
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div className="flex justify-between pt-4">
              <div>
                {showDeleteButton && (
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Eliminar</span>
                  </button>
                )}
              </div>

              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  {mode === 'view' ? 'Cerrar' : 'Cancelar'}
                </button>
                
                {!isReadOnly && (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                  >
                    {isLoading ? 'Guardando...' : mode === 'create' ? 'Crear' : 'Guardar'}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Modal de confirmación de eliminación */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-60">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm mx-4">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
              <Trash2 className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 text-center mb-2">
              Confirmar Eliminación
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              ¿Estás seguro de que quieres eliminar este tour? Esta acción no se puede deshacer.
            </p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isLoading}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 disabled:opacity-50"
              >
                {isLoading ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TourModalEnhanced;
