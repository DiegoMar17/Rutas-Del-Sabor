import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { localsAPI, dishesAPI } from '@/lib/api.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { ArrowLeft, ChefHat, UtensilsCrossed } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const CreateForm = () => {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('local');
  const [loading, setLoading] = useState(false);

  // Local form
  const [localForm, setLocalForm] = useState({
    name: '',
    type: '',
    priceRange: '',
    city: '',
    zone: '',
    address: '',
    hours: '',
    photos: '',
    description: '',
  });

  // Dish form
  const [dishForm, setDishForm] = useState({
    name: '',
    category: '',
    localId: '',
    city: '',
    price: '',
    description: '',
    photos: '',
  });

  React.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast.error('Debes iniciar sesión para crear contenido');
      navigate('/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  const handleLocalSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...localForm,
        photos: localForm.photos ? [localForm.photos] : [],
      };
      await localsAPI.create(data);
      toast.success('Establecimiento creado exitosamente');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al crear el establecimiento');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDishSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...dishForm,
        localId: dishForm.localId ? parseInt(dishForm.localId) : undefined,
        price: dishForm.price ? parseFloat(dishForm.price) : undefined,
        photos: dishForm.photos ? [dishForm.photos] : [],
      };
      await dishesAPI.create(data);
      toast.success('Plato creado exitosamente');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al crear el plato');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 rounded-full"
          data-testid="back-button"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-border"
        >
          <h1 className="font-playfair text-4xl font-bold mb-2 italic" data-testid="create-title">
            Crear Nuevo Contenido
          </h1>
          <p className="text-muted-foreground mb-8">
            Comparte un establecimiento o plato con la comunidad
          </p>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8" data-testid="create-tabs">
              <TabsTrigger value="local" className="rounded-full" data-testid="tab-create-local">
                <ChefHat className="w-4 h-4 mr-2" />
                Establecimiento
              </TabsTrigger>
              <TabsTrigger value="plato" className="rounded-full" data-testid="tab-create-dish">
                <UtensilsCrossed className="w-4 h-4 mr-2" />
                Plato
              </TabsTrigger>
            </TabsList>

            {/* Local Form */}
            <TabsContent value="local">
              <form onSubmit={handleLocalSubmit} className="space-y-6" data-testid="local-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="local-name" className="text-sm font-medium mb-2 block">
                      Nombre *
                    </Label>
                    <Input
                      id="local-name"
                      placeholder="Ej: Café Central"
                      value={localForm.name}
                      onChange={(e) => setLocalForm({ ...localForm, name: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="local-name-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="local-type" className="text-sm font-medium mb-2 block">
                      Tipo *
                    </Label>
                    <Select
                      value={localForm.type}
                      onValueChange={(v) => setLocalForm({ ...localForm, type: v })}
                      required
                    >
                      <SelectTrigger className="rounded-xl" data-testid="local-type-select">
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurante">Restaurante</SelectItem>
                        <SelectItem value="cafeteria">Cafetería</SelectItem>
                        <SelectItem value="bar">Bar</SelectItem>
                        <SelectItem value="food truck">Food Truck</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="local-price" className="text-sm font-medium mb-2 block">
                      Rango de Precio *
                    </Label>
                    <Select
                      value={localForm.priceRange}
                      onValueChange={(v) => setLocalForm({ ...localForm, priceRange: v })}
                      required
                    >
                      <SelectTrigger className="rounded-xl" data-testid="local-price-select">
                        <SelectValue placeholder="Selecciona el rango" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="economico">Económico ($)</SelectItem>
                        <SelectItem value="medio">Medio ($$)</SelectItem>
                        <SelectItem value="alto">Alto ($$$)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="local-city" className="text-sm font-medium mb-2 block">
                      Ciudad *
                    </Label>
                    <Input
                      id="local-city"
                      placeholder="Ej: Montevideo"
                      value={localForm.city}
                      onChange={(e) => setLocalForm({ ...localForm, city: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="local-city-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="local-zone" className="text-sm font-medium mb-2 block">
                      Zona *
                    </Label>
                    <Input
                      id="local-zone"
                      placeholder="Ej: Centro"
                      value={localForm.zone}
                      onChange={(e) => setLocalForm({ ...localForm, zone: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="local-zone-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="local-address" className="text-sm font-medium mb-2 block">
                      Dirección *
                    </Label>
                    <Input
                      id="local-address"
                      placeholder="Ej: Av. 18 de Julio 1234"
                      value={localForm.address}
                      onChange={(e) => setLocalForm({ ...localForm, address: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="local-address-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="local-hours" className="text-sm font-medium mb-2 block">
                      Horario
                    </Label>
                    <Input
                      id="local-hours"
                      placeholder="Ej: 08:00 - 20:00"
                      value={localForm.hours}
                      onChange={(e) => setLocalForm({ ...localForm, hours: e.target.value })}
                      className="rounded-xl"
                      data-testid="local-hours-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="local-photos" className="text-sm font-medium mb-2 block">
                      URL de Foto
                    </Label>
                    <Input
                      id="local-photos"
                      type="url"
                      placeholder="https://ejemplo.com/foto.jpg"
                      value={localForm.photos}
                      onChange={(e) => setLocalForm({ ...localForm, photos: e.target.value })}
                      className="rounded-xl"
                      data-testid="local-photos-input"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="local-description" className="text-sm font-medium mb-2 block">
                    Descripción
                  </Label>
                  <Textarea
                    id="local-description"
                    placeholder="Describe el establecimiento..."
                    value={localForm.description}
                    onChange={(e) => setLocalForm({ ...localForm, description: e.target.value })}
                    className="rounded-xl min-h-[120px]"
                    data-testid="local-description-input"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                  disabled={loading}
                  data-testid="submit-local-button"
                >
                  {loading ? 'Creando...' : 'Crear Establecimiento'}
                </Button>
              </form>
            </TabsContent>

            {/* Dish Form */}
            <TabsContent value="plato">
              <form onSubmit={handleDishSubmit} className="space-y-6" data-testid="dish-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="dish-name" className="text-sm font-medium mb-2 block">
                      Nombre *
                    </Label>
                    <Input
                      id="dish-name"
                      placeholder="Ej: Bife ancho"
                      value={dishForm.name}
                      onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="dish-name-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dish-category" className="text-sm font-medium mb-2 block">
                      Categoría *
                    </Label>
                    <Select
                      value={dishForm.category}
                      onValueChange={(v) => setDishForm({ ...dishForm, category: v })}
                      required
                    >
                      <SelectTrigger className="rounded-xl" data-testid="dish-category-select">
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entrada">Entrada</SelectItem>
                        <SelectItem value="principal">Principal</SelectItem>
                        <SelectItem value="postre">Postre</SelectItem>
                        <SelectItem value="bebida">Bebida</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="dish-localId" className="text-sm font-medium mb-2 block">
                      ID del Establecimiento
                    </Label>
                    <Input
                      id="dish-localId"
                      type="number"
                      placeholder="Ej: 2"
                      value={dishForm.localId}
                      onChange={(e) => setDishForm({ ...dishForm, localId: e.target.value })}
                      className="rounded-xl"
                      data-testid="dish-localId-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dish-city" className="text-sm font-medium mb-2 block">
                      Ciudad *
                    </Label>
                    <Input
                      id="dish-city"
                      placeholder="Ej: Montevideo"
                      value={dishForm.city}
                      onChange={(e) => setDishForm({ ...dishForm, city: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="dish-city-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dish-price" className="text-sm font-medium mb-2 block">
                      Precio
                    </Label>
                    <Input
                      id="dish-price"
                      type="number"
                      step="0.01"
                      placeholder="Ej: 890"
                      value={dishForm.price}
                      onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                      className="rounded-xl"
                      data-testid="dish-price-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dish-photos" className="text-sm font-medium mb-2 block">
                      URL de Foto
                    </Label>
                    <Input
                      id="dish-photos"
                      type="url"
                      placeholder="https://ejemplo.com/foto.jpg"
                      value={dishForm.photos}
                      onChange={(e) => setDishForm({ ...dishForm, photos: e.target.value })}
                      className="rounded-xl"
                      data-testid="dish-photos-input"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dish-description" className="text-sm font-medium mb-2 block">
                    Descripción *
                  </Label>
                  <Textarea
                    id="dish-description"
                    placeholder="Describe el plato..."
                    value={dishForm.description}
                    onChange={(e) => setDishForm({ ...dishForm, description: e.target.value })}
                    className="rounded-xl min-h-[120px]"
                    required
                    data-testid="dish-description-input"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                  disabled={loading}
                  data-testid="submit-dish-button"
                >
                  {loading ? 'Creando...' : 'Crear Plato'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateForm;
