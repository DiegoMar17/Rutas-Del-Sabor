import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar.jsx';
import { EstablishmentCard } from '@/components/EstablishmentCard.jsx';
import { DishCard } from '@/components/DishCard.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { localsAPI, dishesAPI } from '@/lib/api.js';
import { Search, Filter, X, ChefHat, UtensilsCrossed } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const Home = () => {
  const [activeTab, setActiveTab] = useState('establecimientos');
  const [establishments, setEstablishments] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filtros para establecimientos
  const [localFilters, setLocalFilters] = useState({
    q: '',
    type: '',
    priceRange: '',
    rating: '',
    city: '',
    zone: '',
  });

  // Filtros para platos
  const [dishFilters, setDishFilters] = useState({
    q: '',
    category: '',
    dateFrom: '',
    dateTo: '',
    city: '',
    zone: '',
    localId: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (activeTab === 'establecimientos') {
      fetchEstablishments();
    } else {
      fetchDishes();
    }
  }, [activeTab]);

  const fetchEstablishments = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(localFilters).filter(([_, v]) => v !== '')
      );
      const response = await localsAPI.getAll(params);
      setEstablishments(response.data.items || response.data || []);
    } catch (error) {
      toast.error('Error al cargar establecimientos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDishes = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(dishFilters).filter(([_, v]) => v !== '')
      );
      const response = await dishesAPI.getAll(params);
      setDishes(response.data.items || response.data || []);
    } catch (error) {
      toast.error('Error al cargar platos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLocalFilterChange = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleDishFilterChange = (key, value) => {
    setDishFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    if (activeTab === 'establecimientos') {
      fetchEstablishments();
    } else {
      fetchDishes();
    }
  };

  const clearFilters = () => {
    if (activeTab === 'establecimientos') {
      setLocalFilters({ q: '', type: '', priceRange: '', rating: '', city: '', zone: '' });
    } else {
      setDishFilters({ q: '', category: '', dateFrom: '', dateTo: '', city: '', zone: '', localId: '' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 italic" data-testid="hero-title">
              Descubre Sabores Increíbles
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              Explora los mejores restaurantes, cafeterías y platos de tu ciudad
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-between items-center mb-8">
              <TabsList className="bg-white border border-border rounded-full p-1" data-testid="tabs-list">
                <TabsTrigger
                  value="establecimientos"
                  className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-testid="tab-establishments"
                >
                  <ChefHat className="w-4 h-4 mr-2" />
                  Establecimientos
                </TabsTrigger>
                <TabsTrigger
                  value="platos"
                  className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-testid="tab-dishes"
                >
                  <UtensilsCrossed className="w-4 h-4 mr-2" />
                  Platos
                </TabsTrigger>
              </TabsList>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="rounded-full border-2"
                data-testid="toggle-filters-button"
              >
                <Filter className="w-4 h-4 mr-2" />
                {showFilters ? 'Ocultar' : 'Filtros'}
              </Button>
            </div>

            {/* Filters Section */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-2xl p-6 mb-8 border border-border shadow-sm"
                data-testid="filters-section"
              >
                <TabsContent value="establecimientos" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Búsqueda</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder="Buscar establecimientos..."
                          value={localFilters.q}
                          onChange={(e) => handleLocalFilterChange('q', e.target.value)}
                          className="pl-10 rounded-xl"
                          data-testid="filter-local-search"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Tipo</label>
                      <Select value={localFilters.type} onValueChange={(v) => handleLocalFilterChange('type', v)}>
                        <SelectTrigger className="rounded-xl" data-testid="filter-local-type">
                          <SelectValue placeholder="Todos" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value=" ">Todos</SelectItem>
                          <SelectItem value="restaurante">Restaurante</SelectItem>
                          <SelectItem value="cafeteria">Cafetería</SelectItem>
                          <SelectItem value="bar">Bar</SelectItem>
                          <SelectItem value="food truck">Food Truck</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Rango de Precio</label>
                      <Select value={localFilters.priceRange} onValueChange={(v) => handleLocalFilterChange('priceRange', v)}>
                        <SelectTrigger className="rounded-xl" data-testid="filter-local-price">
                          <SelectValue placeholder="Todos" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value=" ">Todos</SelectItem>
                          <SelectItem value="economico">Económico ($)</SelectItem>
                          <SelectItem value="medio">Medio ($$)</SelectItem>
                          <SelectItem value="alto">Alto ($$$)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Ciudad</label>
                      <Input
                        placeholder="Ej: Montevideo"
                        value={localFilters.city}
                        onChange={(e) => handleLocalFilterChange('city', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-local-city"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Zona</label>
                      <Input
                        placeholder="Ej: Centro"
                        value={localFilters.zone}
                        onChange={(e) => handleLocalFilterChange('zone', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-local-zone"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Calificación Mínima</label>
                      <Select value={localFilters.rating} onValueChange={(v) => handleLocalFilterChange('rating', v)}>
                        <SelectTrigger className="rounded-xl" data-testid="filter-local-rating">
                          <SelectValue placeholder="Todas" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value=" ">Todas</SelectItem>
                          <SelectItem value="5">5 estrellas</SelectItem>
                          <SelectItem value="4">4+ estrellas</SelectItem>
                          <SelectItem value="3">3+ estrellas</SelectItem>
                          <SelectItem value="2">2+ estrellas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="platos" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Búsqueda</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder="Buscar platos..."
                          value={dishFilters.q}
                          onChange={(e) => handleDishFilterChange('q', e.target.value)}
                          className="pl-10 rounded-xl"
                          data-testid="filter-dish-search"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Categoría</label>
                      <Select value={dishFilters.category} onValueChange={(v) => handleDishFilterChange('category', v)}>
                        <SelectTrigger className="rounded-xl" data-testid="filter-dish-category">
                          <SelectValue placeholder="Todas" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value=" ">Todas</SelectItem>
                          <SelectItem value="entrada">Entrada</SelectItem>
                          <SelectItem value="principal">Principal</SelectItem>
                          <SelectItem value="postre">Postre</SelectItem>
                          <SelectItem value="bebida">Bebida</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Ciudad</label>
                      <Input
                        placeholder="Ej: Montevideo"
                        value={dishFilters.city}
                        onChange={(e) => handleDishFilterChange('city', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-dish-city"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Zona</label>
                      <Input
                        placeholder="Ej: Centro"
                        value={dishFilters.zone}
                        onChange={(e) => handleDishFilterChange('zone', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-dish-zone"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Fecha Desde</label>
                      <Input
                        type="date"
                        value={dishFilters.dateFrom}
                        onChange={(e) => handleDishFilterChange('dateFrom', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-dish-date-from"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Fecha Hasta</label>
                      <Input
                        type="date"
                        value={dishFilters.dateTo}
                        onChange={(e) => handleDishFilterChange('dateTo', e.target.value)}
                        className="rounded-xl"
                        data-testid="filter-dish-date-to"
                      />
                    </div>
                  </div>
                </TabsContent>

                <div className="flex gap-3 justify-end">
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="rounded-full"
                    data-testid="clear-filters-button"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Limpiar
                  </Button>
                  <Button
                    onClick={applyFilters}
                    className="rounded-full bg-primary hover:bg-primary/90"
                    data-testid="apply-filters-button"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Aplicar Filtros
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Content */}
            <TabsContent value="establecimientos" className="mt-0">
              {loading ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">Cargando establecimientos...</p>
                </div>
              ) : establishments.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground" data-testid="no-establishments-message">No se encontraron establecimientos</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="establishments-grid">
                  {establishments.map((local) => (
                    <EstablishmentCard key={local.id} local={local} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="platos" className="mt-0">
              {loading ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">Cargando platos...</p>
                </div>
              ) : dishes.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground" data-testid="no-dishes-message">No se encontraron platos</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="dishes-grid">
                  {dishes.map((dish) => (
                    <DishCard key={dish.id} dish={dish} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Home;