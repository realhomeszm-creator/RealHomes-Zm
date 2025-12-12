import React from 'react';
import { Home } from 'lucide-react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="bg-brand-500 p-2 rounded-lg text-white">
      <Home size={24} />
    </div>
    <div className="flex flex-col">
      <span className="font-bold text-xl leading-none text-brand-900 dark:text-brand-100">RealHomes</span>
      <span className="text-xs font-medium text-brand-600 dark:text-brand-400 tracking-wider">ZAMBIA</span>
    </div>
  </div>
);
