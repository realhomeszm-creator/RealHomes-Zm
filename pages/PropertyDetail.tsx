import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { Property, Review } from '../types';
import { ArrowLeft, Share2, Heart, Phone, MapPin, CheckCircle, Video, Car, Truck } from 'lucide-react';
import { MortgageCalculator } from '../components/Property/MortgageCalculator';
import { ReviewSection } from '../components/Property/ReviewSection';

export const PropertyDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showCallSheet, setShowCallSheet] = useState(false);

  useEffect(() => {
    if (id) {
      const allProps = dbService.getProperties();
      const found = allProps.find(p => p.id === id);
      if (found) {
        setProperty(found);
        setReviews(dbService.getReviews(found.id));
      }
    }
  }, [id]);

  if (!property) return <div className="p-8 text-center dark:text-white">Loading...</div>;

  const handleReviewAdded = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pb-24 relative">
      {/* Header Image & Nav */}
      <div className="relative h-72">
        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-gradient-to-b from-black/50 to-transparent">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white"><Share2 size={20} /></button>
            <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white"><Heart size={20} /></button>
          </div>
        </div>
      </div>

      <div className="px-5 py-6 -mt-6 bg-white dark:bg-gray-900 rounded-t-3xl relative z-10">
        {/* Title & Price */}
        <div className="mb-4">
           <div className="flex justify-between items-start">
             <span className="bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
               {property.type}
             </span>
             <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">
               {property.currency} {property.price.toLocaleString()}
             </span>
           </div>
           <h1 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white leading-tight">{property.title}</h1>
           <div className="flex items-center text-gray-500 mt-2">
             <MapPin size={16} className="mr-1" />
             {property.location.area}, {property.location.city}
           </div>
        </div>

        {/* Action Buttons: Virtual Tour */}
        {property.virtualTourUrl && (
          <a href={property.virtualTourUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition mb-6">
            <Video size={20} />
            Start Virtual 360° Tour
          </a>
        )}

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2 dark:text-white">Description</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
            {property.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
             <p className="text-xs text-gray-500 uppercase">Bedrooms</p>
             <p className="font-bold dark:text-white">{property.features.bedrooms}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
             <p className="text-xs text-gray-500 uppercase">Bathrooms</p>
             <p className="font-bold dark:text-white">{property.features.bathrooms}</p>
          </div>
          {property.features.isFurnished && (
             <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg flex items-center gap-2 col-span-2">
               <CheckCircle size={16} className="text-brand-500"/>
               <span className="font-bold dark:text-white text-sm">Fully Furnished</span>
             </div>
          )}
        </div>

        {/* Logistics */}
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-3 dark:text-white">Logistics & Move</h3>
          <div className="grid grid-cols-2 gap-3">
             <a href="https://yango.com" target="_blank" rel="noreferrer" className="flex flex-col items-center p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800">
               <Car size={24} className="text-red-500 mb-1" />
               <span className="text-xs font-bold dark:text-gray-300">Ride (Yango)</span>
             </a>
             <a href="#" className="flex flex-col items-center p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800">
               <Truck size={24} className="text-blue-500 mb-1" />
               <span className="text-xs font-bold dark:text-gray-300">Movers (Ulendo)</span>
             </a>
          </div>
        </div>

        {/* New: Mortgage Calculator */}
        {property.listingType === 'Sale' && <MortgageCalculator price={property.price} />}

        {/* New: Reviews */}
        <ReviewSection propertyId={property.id} reviews={reviews} onReviewAdded={handleReviewAdded} />

      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center gap-4 z-40 pb-6">
        <div className="flex items-center gap-3">
           <img src={property.agent.photoUrl} className="w-12 h-12 rounded-full object-cover border-2 border-brand-500" alt="Agent" />
           <div>
             <p className="text-xs text-gray-500">Listing Agent</p>
             <p className="font-bold text-sm dark:text-white">{property.agent.name}</p>
           </div>
        </div>
        <button 
          onClick={() => setShowCallSheet(true)}
          className="flex-1 bg-brand-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-brand-700 flex items-center justify-center gap-2"
        >
          <Phone size={20} /> Call Agent
        </button>
      </div>

      {/* Call Action Sheet Modal */}
      {showCallSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowCallSheet(false)}>
           <div className="bg-white dark:bg-gray-900 w-full rounded-t-2xl p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
             <h3 className="text-xl font-bold mb-4 dark:text-white">Select Network</h3>
             <div className="space-y-3">
               {property.agent.networks.airtel && (
                 <a href={`tel:${property.agent.networks.airtel}`} className="flex items-center p-4 bg-red-100 dark:bg-red-900/30 rounded-xl">
                   <div className="w-3 h-3 rounded-full bg-airtel mr-3"></div>
                   <span className="flex-1 font-bold text-gray-900 dark:text-white">Airtel</span>
                   <span className="text-gray-600 dark:text-gray-300">{property.agent.networks.airtel}</span>
                 </a>
               )}
               {property.agent.networks.mtn && (
                 <a href={`tel:${property.agent.networks.mtn}`} className="flex items-center p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
                   <div className="w-3 h-3 rounded-full bg-mtn mr-3"></div>
                   <span className="flex-1 font-bold text-gray-900 dark:text-white">MTN</span>
                   <span className="text-gray-600 dark:text-gray-300">{property.agent.networks.mtn}</span>
                 </a>
               )}
               {property.agent.networks.zamtel && (
                 <a href={`tel:${property.agent.networks.zamtel}`} className="flex items-center p-4 bg-green-100 dark:bg-green-900/30 rounded-xl">
                   <div className="w-3 h-3 rounded-full bg-zamtel mr-3"></div>
                   <span className="flex-1 font-bold text-gray-900 dark:text-white">Zamtel</span>
                   <span className="text-gray-600 dark:text-gray-300">{property.agent.networks.zamtel}</span>
                 </a>
               )}
             </div>
             <button onClick={() => setShowCallSheet(false)} className="w-full mt-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl font-bold text-gray-700 dark:text-gray-300">Cancel</button>
           </div>
        </div>
      )}
    </div>
  );
};
