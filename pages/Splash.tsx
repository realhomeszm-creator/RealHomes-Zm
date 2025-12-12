import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../components/Layout/Logo';

export const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full bg-white dark:bg-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-brand-100 dark:bg-brand-900 rounded-full blur-3xl opacity-50"></div>
       <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-brand-200 dark:bg-brand-800 rounded-full blur-3xl opacity-50"></div>
       
       <div className="z-10 animate-bounce">
         <Logo className="scale-150" />
       </div>
       <p className="mt-8 text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse">
         Finding your Zambian home...
       </p>
    </div>
  );
};
