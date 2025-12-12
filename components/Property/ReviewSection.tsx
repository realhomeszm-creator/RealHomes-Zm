import React, { useState } from 'react';
import { Review } from '../../types';
import { Star, User } from 'lucide-react';
import { dbService } from '../../services/dbService';
import { useAuth } from '../../context/AuthContext';

interface Props {
  propertyId: string;
  reviews: Review[];
  onReviewAdded: (review: Review) => void;
}

export const ReviewSection: React.FC<Props> = ({ propertyId, reviews, onReviewAdded }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    
    const newReview: Review = {
      id: Date.now().toString(),
      propertyId,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      date: new Date().toISOString()
    };

    // Simulate delay
    setTimeout(() => {
        dbService.addReview(newReview);
        onReviewAdded(newReview);
        setComment('');
        setIsSubmitting(false);
    }, 500);
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : 'New';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mt-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold dark:text-white">Reviews & Ratings</h3>
        <div className="flex items-center bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded text-yellow-700 dark:text-yellow-300">
           <Star size={16} className="fill-current mr-1" />
           <span className="font-bold">{averageRating}</span>
           <span className="text-xs ml-1 opacity-75">({reviews.length})</span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {reviews.map(review => (
          <div key={review.id} className="border-b border-gray-100 dark:border-gray-700 last:border-0 pb-3">
             <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                   <div className="bg-gray-200 dark:bg-gray-600 rounded-full p-1">
                     <User size={14} className="text-gray-500 dark:text-gray-300" />
                   </div>
                   <span className="font-medium text-sm dark:text-white">{review.userName}</span>
                </div>
                <div className="flex text-yellow-400">
                   {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className={i < review.rating ? "fill-current" : "text-gray-300"} />
                   ))}
                </div>
             </div>
             <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{review.comment}</p>
             <span className="text-xs text-gray-400 mt-1 block">{new Date(review.date).toLocaleDateString()}</span>
          </div>
        ))}
        {reviews.length === 0 && <p className="text-gray-500 text-sm italic">No reviews yet. Be the first!</p>}
      </div>

      {user && user.role !== 'Guest' ? (
        <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
           <h4 className="text-sm font-bold mb-2 dark:text-white">Write a Review</h4>
           <div className="flex mb-2">
             {[1, 2, 3, 4, 5].map((star) => (
               <button type="button" key={star} onClick={() => setRating(star)} className="focus:outline-none">
                 <Star size={20} className={`${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
               </button>
             ))}
           </div>
           <textarea 
             value={comment}
             onChange={e => setComment(e.target.value)}
             placeholder="Share your experience..."
             className="w-full p-2 text-sm border border-gray-200 dark:border-gray-600 rounded bg-white dark:bg-gray-800 dark:text-white mb-2"
             rows={3}
             required
           />
           <button 
             type="submit" 
             disabled={isSubmitting}
             className="w-full bg-brand-600 text-white py-2 rounded font-medium text-sm hover:bg-brand-700 disabled:opacity-50"
           >
             {isSubmitting ? 'Posting...' : 'Post Review'}
           </button>
        </form>
      ) : (
        <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded text-sm text-gray-500">
          Please login to leave a review.
        </div>
      )}
    </div>
  );
};
