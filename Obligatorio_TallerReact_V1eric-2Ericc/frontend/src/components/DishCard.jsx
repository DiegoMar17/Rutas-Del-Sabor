import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, DollarSign, Star, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';

export const DishCard = ({ dish }) => {
  const navigate = useNavigate();

  const categoryTranslation = {
    entrada: 'Entrada',
    principal: 'Principal',
    postre: 'Postre',
    bebida: 'Bebida',
    otro: 'Otro',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm border border-border p-4 hover:border-primary/50 transition-all cursor-pointer"
      onClick={() => navigate(`/plato/${dish.id}`)}
      data-testid={`dish-card-${dish.id}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-muted mb-3">
        <img
          src={dish.photos?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {dish.rating && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="font-medium text-xs">{dish.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-playfair text-lg font-bold text-foreground" data-testid={`dish-name-${dish.id}`}>
            {dish.name}
          </h3>
          {dish.price && (
            <span className="text-primary font-semibold">${dish.price}</span>
          )}
        </div>

        <p className="text-sm text-secondary font-medium mb-2">
          {categoryTranslation[dish.category?.toLowerCase()] || dish.category}
        </p>

        {dish.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {dish.description}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {dish.localName && (
            <>
              <Utensils className="w-3 h-3" />
              <span className="truncate">{dish.localName}</span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};