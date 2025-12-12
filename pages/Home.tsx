import React, { useEffect, useState } from 'react';
import { dbService } from '../services/dbService';
import { Property } from '../types';
import { PropertyCard } from '../components/Shared/Card';
import { MapPin, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    setProperties(dbService.getProperties());
  }, []);

  const featured = properties.slice(0, 5);
  const students = properties.filter(p => p.features.isStudentFriendly);

  return (
    <div className="pb-24 pt-4 px-4 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Discover</h1>
          <div className="flex items-center text-gray-500 text-sm">
             <MapPin size={14} className="mr-1" />
             <span>Lusaka, Zambia</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <img src="https://picsum.photos/100" alt="User" />
        </div>
      </div>

      {/* Featured Horizontal Scroll */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Featured Properties</h2>
        <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar">
          {featured.map(prop => (
            <div key={prop.id} className="min-w-[280px]">
              <PropertyCard property={prop} />
            </div>
          ))}
        </div>
      </div>

      {/* Student Housing Grid */}
      <div className="mb-20">
        <div className="flex justify-between items-end mb-4">
           <h2 className="text-lg font-bold text-gray-900 dark:text-white">Student Housing</h2>
           <Link to="/search" className="text-brand-600 text-sm font-medium">See All</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {students.map(prop => (
             <PropertyCard key={prop.id} property={prop} compact />
          ))}
          {students.length === 0 && <p className="col-span-2 text-gray-500 text-center py-4">No student listings found.</p>}
        </div>
      </div>

      <Link to="/upload" className="fixed bottom-20 right-4 bg-brand-600 text-white p-4 rounded-full shadow-lg hover:bg-brand-700 transition transform hover:scale-105 z-40">
        <Plus size={24} />
      </Link>
    </div>
  );
};
