import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar.jsx';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { localsAPI } from '@/lib/api.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { MapPin, Clock, DollarSign, Star, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const LocalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [local, setLocal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchLocal();
  }, [id]);

  const fetchLocal = async () => {
    try {
      const response = await localsAPI.getById(id);
      setLocal(response.data);
    } catch (error) {
      toast.error('Error al cargar el establecimiento');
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
      await localsAPI.createReview(id, {
        rating,
        comment: comment || undefined,
      });
      toast.success('Reseña enviada exitosamente');
      setRating(0);
      setComment('');
      fetchLocal();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al enviar la reseña');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const priceRangeMap = {
    economico: '$',
    medio: '$$',
    alto: '$$$',
  };

  const typeTranslation = {
    restaurante: 'Restaurante',
    cafeteria: 'Cafetería',
    bar: 'Bar',
    'food truck': 'Food Truck',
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

  if (!local) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">No se encontró el establecimiento</p>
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
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 shadow-xl">
                <img
                  src={local.photos?.[0] || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'}
                  alt={local.name}
                  className="w-full h-full object-cover"
                  data-testid="local-image"
                />
              </div>

              {/* Info */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="font-playfair text-4xl font-bold text-foreground mb-2 italic" data-testid="local-name">
                      {local.name}
                    </h1>
                    <p className="text-lg text-secondary font-medium">
                      {typeTranslation[local.type?.toLowerCase()] || local.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-6 h-6 fill-accent text-accent" />
                      <span className="font-bold text-2xl" data-testid="local-rating">
                        {local.rating?.toFixed(1) || 'N/A'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {local.reviewsCount || 0} reseñas
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-foreground">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{local.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{local.city}, {local.zone}</span>
                  </div>
                  {local.hours && (
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <span>{local.hours}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-primary" />
                    <span>{priceRangeMap[local.priceRange] || local.priceRange}</span>
                  </div>
                  {local.createdBy && (
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      <button
                        onClick={() => navigate(`/usuario/${local.createdBy}`)}
                        className="text-primary hover:underline"
                        data-testid="creator-link"
                      >
                        Publicado por {local.creatorName || `Usuario ${local.createdBy}`}
                      </button>
                    </div>
                  )}
                </div>

                {local.description && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">{local.description}</p>
                  </div>
                )}
              </div>

              {/* Reviews Section */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
                <h2 className="font-playfair text-3xl font-bold mb-6 italic">Reseñas</h2>
                
                {local.reviews && local.reviews.length > 0 ? (
                  <div className="space-y-6">
                    {local.reviews.map((review, index) => (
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

export default LocalDetail;