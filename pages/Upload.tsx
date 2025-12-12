import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { generatePropertyDescription } from '../services/geminiService';
import { Property, PropertyType } from '../types';
import { ChevronLeft, Camera, Sparkles, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Upload: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loadingAI, setLoadingAI] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Property>>({
    type: 'House',
    listingType: 'Rent',
    currency: 'ZMW',
    features: { bedrooms: 1, bathrooms: 1, hasParking: false, isFurnished: false, isStudentFriendly: false },
    images: [],
    location: { area: '', city: 'Lusaka', lat: 0, lng: 0 }
  });

  const updateForm = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const updateFeatures = (key: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      features: { ...prev.features!, [key]: value }
    }));
  };

  const handleGenerateDescription = async () => {
    setLoadingAI(true);
    const desc = await generatePropertyDescription(
      formData.type!,
      formData.location!.area || 'Lusaka',
      [
        `${formData.features!.bedrooms} Bed`, 
        `${formData.features!.bathrooms} Bath`,
        formData.features!.isStudentFriendly ? 'Student Friendly' : 'Residential'
      ],
      !!formData.features!.isStudentFriendly
    );
    updateForm('description', desc);
    setLoadingAI(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, upload to cloud. Here, create local URL.
      const url = URL.createObjectURL(e.target.files[0]);
      setFormData(prev => ({ ...prev, images: [...(prev.images || []), url] }));
    }
  };

  const handleSubmit = () => {
    if (!user) return;
    
    const newProperty: Property = {
      ...formData as Property,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      agent: {
        name: user.name,
        photoUrl: user.avatar || 'https://picsum.photos/100',
        networks: { airtel: '0970000000' } // Default mock
      }
    };

    dbService.addProperty(newProperty);
    // Add transaction record logic here (omitted for brevity)
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 pb-20">
      <div className="flex items-center mb-6">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm">
           <ChevronLeft size={20} className="dark:text-white"/>
        </button>
        <h1 className="ml-4 text-xl font-bold dark:text-white">List Property (Step {step}/5)</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        {step === 1 && (
          <div className="space-y-4">
             <h2 className="text-lg font-bold dark:text-white">Basic Info</h2>
             <div>
               <label className="block text-sm text-gray-500 mb-2">Listing Type</label>
               <div className="flex gap-4">
                 {['Rent', 'Sale'].map(t => (
                   <button 
                     key={t}
                     onClick={() => updateForm('listingType', t)}
                     className={`flex-1 py-3 rounded-xl border font-bold ${formData.listingType === t ? 'bg-brand-500 text-white border-brand-500' : 'border-gray-200 dark:border-gray-700 dark:text-white'}`}
                   >
                     {t}
                   </button>
                 ))}
               </div>
             </div>
             <div>
               <label className="block text-sm text-gray-500 mb-2">Property Type</label>
               <select 
                 className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent dark:text-white"
                 value={formData.type}
                 onChange={(e) => updateForm('type', e.target.value)}
               >
                 <option value="House">House</option>
                 <option value="Apartment">Apartment</option>
                 <option value="Bedspace">Bedspace (Student)</option>
               </select>
             </div>
             {formData.type === 'Bedspace' && (
               <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                 <input 
                    type="checkbox" 
                    checked={formData.features?.isStudentFriendly}
                    onChange={(e) => updateFeatures('isStudentFriendly', e.target.checked)}
                    className="w-5 h-5 text-brand-600 rounded"
                 />
                 <span className="text-sm font-medium dark:text-white">Student Friendly Listing</span>
               </div>
             )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold dark:text-white">Details & Price</h2>
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-xs text-gray-500">Bedrooms</label>
                  <input type="number" className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white" 
                    value={formData.features?.bedrooms} onChange={e => updateFeatures('bedrooms', Number(e.target.value))} />
               </div>
               <div>
                  <label className="text-xs text-gray-500">Bathrooms</label>
                  <input type="number" className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white" 
                    value={formData.features?.bathrooms} onChange={e => updateFeatures('bathrooms', Number(e.target.value))} />
               </div>
            </div>
            <div>
               <label className="text-xs text-gray-500">Price ({formData.currency})</label>
               <input type="number" className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white" 
                 value={formData.price || ''} onChange={e => updateForm('price', Number(e.target.value))} placeholder="0.00" />
            </div>
            {formData.listingType === 'Sale' && (
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl flex gap-3">
                 <AlertTriangle className="text-yellow-600 flex-shrink-0" size={20} />
                 <p className="text-xs text-yellow-700 dark:text-yellow-300">
                   Compliance Warning: Ensure you have a valid Title Deed available for verification upon request.
                 </p>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
           <div className="space-y-4">
             <h2 className="text-lg font-bold dark:text-white">Location</h2>
             <input type="text" placeholder="Area (e.g., Roma)" className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
               value={formData.location?.area} onChange={e => setFormData(p => ({...p, location: {...p.location!, area: e.target.value}}))} />
             <input type="text" placeholder="City" className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
               value={formData.location?.city} onChange={e => setFormData(p => ({...p, location: {...p.location!, city: e.target.value}}))} />
             
             <div className="h-32 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-400">
                Map Selector would go here
             </div>
           </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
             <h2 className="text-lg font-bold dark:text-white">Media</h2>
             <div className="flex gap-2 overflow-x-auto pb-2">
               {formData.images?.map((img, i) => (
                 <img key={i} src={img} className="w-20 h-20 rounded-lg object-cover" alt="upload" />
               ))}
               <label className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center cursor-pointer border-dashed border-2 border-gray-300 dark:border-gray-600">
                 <Camera size={24} className="text-gray-400" />
                 <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
               </label>
             </div>

             <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
               <label className="block text-sm font-bold dark:text-white mb-2">Virtual Tour (360°)</label>
               <input 
                 type="url" 
                 placeholder="https://matterport.com/..." 
                 className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white text-sm"
                 value={formData.virtualTourUrl || ''}
                 onChange={e => updateForm('virtualTourUrl', e.target.value)}
               />
               <p className="text-xs text-gray-500 mt-1">Paste a link to your Matterport or YouTube 360 video.</p>
             </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold dark:text-white">Description (AI Powered)</h2>
            <textarea 
              className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white h-32"
              value={formData.description || ''}
              onChange={e => updateForm('description', e.target.value)}
              placeholder="Enter details..."
            />
            <button 
              onClick={handleGenerateDescription}
              disabled={loadingAI}
              className="flex items-center gap-2 text-brand-600 font-bold text-sm disabled:opacity-50"
            >
              <Sparkles size={16} />
              {loadingAI ? 'Generating...' : 'Auto-Generate with Gemini AI'}
            </button>
          </div>
        )}

        <div className="mt-8 flex gap-4">
          {step < 5 ? (
            <button onClick={() => setStep(step + 1)} className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl hover:bg-brand-700">Next</button>
          ) : (
            <button onClick={handleSubmit} className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl hover:bg-brand-700">Publish Listing</button>
          )}
        </div>
      </div>
    </div>
  );
};
