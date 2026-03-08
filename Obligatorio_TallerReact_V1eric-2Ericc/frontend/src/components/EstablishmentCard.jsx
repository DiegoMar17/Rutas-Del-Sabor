import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const EstablishmentCard = ({ local }) => {
  const navigate = useNavigate();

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

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/50 cursor-pointer"
      onClick={() => navigate(`/local/${local.id}`)}
      data-testid={`establishment-card-${local.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={local.photos?.[0] || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'}
          alt={local.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="font-medium text-sm">{local.rating?.toFixed(1) || 'N/A'}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-playfair text-xl font-bold text-foreground group-hover:text-primary transition-colors" data-testid={`establishment-name-${local.id}`}>
            {local.name}
          </h3>
          <span className="text-primary font-semibold text-lg">
            {priceRangeMap[local.priceRange] || local.priceRange}
          </span>
        </div>

        <p className="text-sm text-secondary font-medium mb-3">
          {typeTranslation[local.type?.toLowerCase()] || local.type}
        </p>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{local.city}, {local.zone}</span>
          </div>
          {local.hours && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{local.hours}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};