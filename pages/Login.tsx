import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/Layout/Logo';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const { login, guestLogin } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) {
      login(email);
      navigate('/home');
    }
  };

  const handleGuest = () => {
    guestLogin();
    navigate('/home');
  };

  return (
    <div className="h-screen bg-white dark:bg-gray-900 px-6 flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="flex justify-center mb-4">
           <Logo className="scale-125" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome Back</h1>
        <p className="text-gray-500 dark:text-gray-400">Sign in to access your account</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
          <input 
            type="email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
            placeholder="you@example.com"
          />
        </div>
        <button type="submit" className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl hover:bg-brand-700 transition">
          Sign In
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between">
        <div className="h-px bg-gray-200 dark:bg-gray-700 w-full"></div>
        <span className="px-4 text-gray-400 text-sm">OR</span>
        <div className="h-px bg-gray-200 dark:bg-gray-700 w-full"></div>
      </div>

      <button onClick={handleGuest} className="mt-6 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition">
        Continue as Guest
      </button>
    </div>
  );
};
