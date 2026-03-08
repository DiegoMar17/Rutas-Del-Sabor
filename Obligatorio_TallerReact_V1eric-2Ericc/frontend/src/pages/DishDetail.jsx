import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar.jsx';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { dishesAPI } from '@/lib/api.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { MapPin, DollarSign, Star, User, ArrowLeft, Utensils } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const DishDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDish();
  }, [id]);

  const fetchDish = async () => {
    try {
      const response = await dishesAPI.getById(id);
      setDish(response.data);
    } catch (error) {
      toast.error('Error al cargar el plato');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Debes seleccionar una calificación');
      return;
    }

    setSubmitting(true);
    try {
      await dishesAPI.createReview(id, {
        rating,
        comment: comment || undefined,
      });
      toast.success('Reseña enviada exitosamente');
      setRating(0);
      setComment('');
      fetchDish();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al enviar la reseña');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const categoryTranslation = {
    entrada: 'Entrada',
    principal: 'Principal',
    postre: 'Postre',
    bebida: 'Bebida',
    otro: 'Otro',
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

  if (!dish) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">No se encontró el plato</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-8 shadow-xl max-w-2xl">
                <img
                  src={dish.photos?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                  data-testid="dish-image"
                />
              </div>

              {/* Info */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="font-playfair text-4xl font-bold text-foreground mb-2 italic" data-testid="dish-name">
                      {dish.name}
                    </h1>
                    <p className="text-lg text-secondary font-medium">
                      {categoryTranslation[dish.category?.toLowerCase()] || dish.category}
                    </p>
                  </div>
                  <div className="text-right">
                    {dish.rating && (
                      <>
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="w-6 h-6 fill-accent text-accent" />
                          <span className="font-bold text-2xl" data-testid="dish-rating">
                            {dish.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {dish.reviewsCount || 0} reseñas
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-4 text-foreground">
                  {dish.price && (
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-primary" />
                      <span className="text-xl font-semibold">${dish.price}</span>
                    </div>
                  )}
                  {dish.localName && (
                    <div className="flex items-center gap-3">
                      <Utensils className="w-5 h-5 text-primary" />
                      <button
                        onClick={() => navigate(`/local/${dish.localId}`)}
                        className="text-primary hover:underline font-medium"
                        data-testid="local-link"
                      >
                        {dish.localName}
                      </button>
                    </div>
                  )}
                  {dish.city && (
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>{dish.city}</span>
                    </div>
                  )}
                  {dish.createdBy && (
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      <button
                        onClick={() => navigate(`/usuario/${dish.createdBy}`)}
                        className="text-primary hover:underline"
                        data-testid="creator-link"
                      >
                        Publicado por {dish.creatorName || `Usuario ${dish.createdBy}`}
                      </button>
                    </div>
                  )}
                </div>

                {dish.description && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-semibold text-lg mb-2">Descripción</h3>
                    <p className="text-muted-foreground leading-relaxed">{dish.description}</p>
                  </div>
                )}
              </div>

              {/* Reviews Section */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
                <h2 className="font-playfair text-3xl font-bold mb-6 italic">Reseñas</h2>
                
                {dish.reviews && dish.reviews.length > 0 ? (
                  <div className="space-y-6">
                    {dish.reviews.map((review, index) => (
                      <div key={index} className="border-b border-border last:border-0 pb-6 last:pb-0" data-testid={`review-${index}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= review.rating
                                    ? 'fill-accent text-accent'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            por {review.userName || 'Usuario'}
                          </span>
                        </div>
                        {review.comment && (
                          <p className="text-foreground">{review.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Aún no hay reseñas</p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Review Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              {isAuthenticated ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-border"
                >
                  <h3 className="font-playfair text-2xl font-bold mb-4 italic">Deja tu reseña</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-4" data-testid="review-form">
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Calificación *</Label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            className="transition-transform hover:scale-110"
                            data-testid={`star-${star}`}
                          >
                            <Star
                              className={`w-8 h-8 ${
                                star <= (hoveredRating || rating)
                                  ? 'fill-accent text-accent'
                                  : 'text-gray-300'
                              } transition-colors`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="comment" className="text-sm font-medium mb-2 block">
                        Comentario (opcional)
                      </Label>
                      <Textarea
                        id="comment"
                        placeholder="Comparte tu experiencia..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="rounded-xl min-h-[120px]"
                        data-testid="review-comment-input"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg"
                      disabled={submitting}
                      data-testid="submit-review-button"
                    >
                      {submitting ? 'Enviando...' : 'Enviar Reseña'}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-border text-center"
                >
                  <p className="text-muted-foreground mb-4">Inicia sesión para dejar una reseña</p>
                  <Button
                    onClick={() => navigate('/login')}
                    className="w-full rounded-full bg-primary hover:bg-primary/90"
                    data-testid="login-prompt-button"
                  >
                    Iniciar Sesión
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;