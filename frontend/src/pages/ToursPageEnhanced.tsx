import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, Search, MapPin, Calendar, DollarSign } from 'lucide-react';
import { Tour, CreateTourDto, UpdateTourDto } from '../types';
import { toursService } from '../services/toursService';
import TourModalEnhanced from '../components/TourModalEnhanced';
import { useAuthStore } from '../stores/authStore';

const ToursPage: React.FC = () => {
  const { user } = useAuthStore();
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('view');

  // Definir permisos según el rol
  const userRole = user?.roles?.[0]?.name;
  const canEdit = userRole === 'admin' || userRole === 'editor';
  const canDelete = userRole === 'admin';
  const canCreate = userRole === 'admin' || userRole === 'editor';

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      setIsLoading(true);
      const data = await toursService.getAll();
      setTours(data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar los tours');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTour = async (tourData: CreateTourDto) => {
    await toursService.create(tourData);
    await loadTours();
  };

  const handleUpdateTour = async (tourData: UpdateTourDto) => {
    if (!selectedTour) return;
    await toursService.update(selectedTour.id, tourData);
    await loadTours();
  };

  const handleDeleteTour = async (tourId: number) => {
    await toursService.delete(tourId);
    await loadTours();
  };

  const openCreateModal = () => {
    setSelectedTour(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const openEditModal = (tour: Tour) => {
    setSelectedTour(tour);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const openViewModal = (tour: Tour) => {
    setSelectedTour(tour);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
  };

  const filteredTours = tours.filter(tour =>
    tour.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tour.destino.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tour.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-GT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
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
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nuevo Tour</span>
          </button>
        )}
      </div>

      {/* Barra de búsqueda */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Buscar tours..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Lista de tours */}
      {filteredTours.length === 0 ? (
        <div className="text-center py-12">
          <MapPin className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            {searchTerm ? 'No se encontraron tours' : 'No hay tours disponibles'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Intenta con otros términos de búsqueda.' : 'Comienza creando tu primer tour.'}
          </p>
          {canCreate && !searchTerm && (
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
          {filteredTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white overflow-hidden shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {tour.nombre}
                  </h3>
                  <div className="flex space-x-1 ml-2">
                    <button
                      onClick={() => openViewModal(tour)}
                      className="p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-indigo-50"
                      title="Ver detalles"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    
                    {canEdit && (
                      <button
                        onClick={() => openEditModal(tour)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50"
                        title="Editar tour"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                    
                    {canDelete && (
                      <button
                        onClick={() => {
                          setSelectedTour(tour);
                          setModalMode('view');
                          setIsModalOpen(true);
                        }}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-full hover:bg-red-50"
                        title="Eliminar tour"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="truncate">{tour.destino}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{formatDate(tour.fecha_inicio)}</span>
                  </div>

                  <div className="flex items-center text-lg font-semibold text-indigo-600">
                    <DollarSign className="h-5 w-5 mr-1" />
                    <span>{formatCurrency(tour.precio)}</span>
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-3 mt-3">
                    {tour.descripcion}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => openViewModal(tour)}
                    className="w-full text-center text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Ver más detalles →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal mejorado */}
      <TourModalEnhanced
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={modalMode === 'create' ? handleCreateTour : handleUpdateTour}
        onDelete={handleDeleteTour}
        tour={selectedTour}
        mode={modalMode}
      />
    </div>
  );
};

export default ToursPage;
