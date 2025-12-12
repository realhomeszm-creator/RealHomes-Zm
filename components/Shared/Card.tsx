import React from 'react';
import { Property } from '../../types';
import { MapPin, Bed, Bath, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CardProps {
  property: Property;
  compact?: boolean;
}

export const PropertyCard: React.FC<CardProps> = ({ property, compact }) => {
  return (
    <Link to={`/property/${property.id}`} className={`block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow ${compact ? 'min-w-[200px] w-[200px]' : 'w-full'}`}>
      <div className={`relative ${compact ? 'h-32' : 'h-48'}`}>
        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
        <div className="absolute top-2 left-2 bg-brand-500 text-white text-xs px-2 py-1 rounded-full font-bold">
          {property.listingType}
        </div>
        {property.features.isStudentFriendly && (
           <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold">
             Student
           </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <h3 className={`font-semibold text-gray-900 dark:text-white truncate ${compact ? 'text-sm' : 'text-base'}`}>{property.title}</h3>
        </div>
        <p className="text-brand-600 dark:text-brand-400 font-bold text-sm">
          {property.currency} {property.price.toLocaleString()}
          <span className="text-gray-400 text-xs font-normal">/mo</span>
        </p>
        <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs mt-2 space-x-2">
          <span className="flex items-center"><MapPin size={12} className="mr-1"/> {property.location.area}</span>
        </div>
        {!compact && (
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex space-x-3 text-gray-500 text-xs">
              <span className="flex items-center"><Bed size={14} className="mr-1"/> {property.features.bedrooms}</span>
              <span className="flex items-center"><Bath size={14} className="mr-1"/> {property.features.bathrooms}</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
};
