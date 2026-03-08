import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar.jsx';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EstablishmentCard } from '@/components/EstablishmentCard.jsx';
import { DishCard } from '@/components/DishCard.jsx';
import { usersAPI } from '@/lib/api.js';
import { User, ArrowLeft, ChefHat, UtensilsCrossed } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    try {
      const response = await usersAPI.getById(id);
      setUserData(response.data);
    } catch (error) {
      toast.error('Error al cargar el perfil del usuario');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">No se encontró el usuario</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8"
        >
          <div className="flex items-center gap-6">
            <div className="bg-primary/10 rounded-full p-6">
              <User className="w-12 h-12 text-primary" />
            </div>
            <div>
              <h1 className="font-playfair text-4xl font-bold text-foreground mb-2 italic" data-testid="user-name">
                {userData.user?.name || userData.user?.username || 'Usuario'}
              </h1>
              <p className="text-muted-foreground">
                @{userData.user?.username}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Establecimientos</p>
              <p className="text-2xl font-bold text-foreground" data-testid="user-locals-count">
                {userData.locals?.length || 0}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Platos</p>
              <p className="text-2xl font-bold text-foreground" data-testid="user-dishes-count">
                {userData.dishes?.length || 0}
              </p>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="establecimientos" className="w-full">
          <TabsList className="bg-white border border-border rounded-full p-1 mb-8" data-testid="user-tabs">
            <TabsTrigger
              value="establecimientos"
              className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-testid="tab-user-establishments"
            >
              <ChefHat className="w-4 h-4 mr-2" />
              Establecimientos ({userData.locals?.length || 0})
            </TabsTrigger>
            <TabsTrigger
              value="platos"
              className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-testid="tab-user-dishes"
            >
              <UtensilsCrossed className="w-4 h-4 mr-2" />
              Platos ({userData.dishes?.length || 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="establecimientos">
            {userData.locals && userData.locals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="user-establishments-grid">
                {userData.locals.map((local) => (
                  <EstablishmentCard key={local.id} local={local} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground" data-testid="no-user-establishments">Este usuario no ha creado establecimientos</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="platos">
            {userData.dishes && userData.dishes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="user-dishes-grid">
                {userData.dishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground" data-testid="no-user-dishes">Este usuario no ha creado platos</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UserProfile;