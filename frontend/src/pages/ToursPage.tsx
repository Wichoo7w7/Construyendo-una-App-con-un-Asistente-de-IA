import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { toursService } from '../services/toursService';
import { Tour, CreateTourDto, UpdateTourDto } from '../types';
import TourModal from '../components/TourModal';
import { Plus, Edit, Trash2, MapPin, Calendar, DollarSign } from 'lucide-react';

const ToursPage: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  
  const { hasPermission } = useAuthStore();

  const canCreate = hasPermission('create', 'Tour');
  const canUpdate = hasPermission('update', 'Tour');
  const canDelete = hasPermission('delete', 'Tour');

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      setLoading(true);
      const data = await toursService.getAll();
      setTours(data);
    } catch (err: any) {
      setError('Error al cargar los tours');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTour = async (tourData: CreateTourDto) => {
    const newTour = await toursService.create(tourData);
    setTours([...tours, newTour]);
  };

  const handleUpdateTour = async (tourData: UpdateTourDto) => {
    if (!editingTour) return;
    const updatedTour = await toursService.update(editingTour.id, tourData);
    setTours(tours.map(tour => 
      tour.id === editingTour.id ? updatedTour : tour
    ));
  };

  const handleSave = async (tourData: CreateTourDto | UpdateTourDto) => {
    if (editingTour) {
      await handleUpdateTour(tourData as UpdateTourDto);
    } else {
      await handleCreateTour(tourData as CreateTourDto);
    }
  };

  const handleDeleteTour = async (id: number) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este tour?')) return;
    
    try {
      await toursService.delete(id);
      setTours(tours.filter(tour => tour.id !== id));
    } catch (err: any) {
      alert('Error al eliminar el tour');
    }
  };

  const openCreateModal = () => {
    setEditingTour(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tour: Tour) => {
    setEditingTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTour(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ',
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-GT');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Tours</h1>
        {canCreate && (
          <button
            onClick={openCreateModal}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Crear Tour
          </button>
        )}
      </div>

      {tours.length === 0 ? (
        <div className="text-center py-12">
          <MapPin className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No hay tours</h3>
          <p className="mt-1 text-sm text-gray-500">
            Comienza creando tu primer tour.
          </p>
          {canCreate && (
            <div className="mt-6">
              <button
                onClick={openCreateModal}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Crear Tour
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white overflow-hidden shadow rounded-lg border border-gray-200"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 truncate">
                    {tour.nombre}
                  </h3>
                  <div className="flex space-x-2">
                    {canUpdate && (
                      <button
                        onClick={() => openEditModal(tour)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => handleDeleteTour(tour.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {tour.destino}
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    {formatDate(tour.fecha_inicio)}
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    {formatPrice(tour.precio)}
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-3">
                    {tour.descripcion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <TourModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        tour={editingTour}
        title={editingTour ? 'Editar Tour' : 'Crear Nuevo Tour'}
      />
    </div>
  );
};

export default ToursPage;
