import { Property, Review, Transaction, User } from '../types';

const STORAGE_KEYS = {
  PROPERTIES: 'rh_properties',
  TRANSACTIONS: 'rh_transactions',
  REVIEWS: 'rh_reviews',
  USER: 'rh_user',
};

const INITIAL_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Modern 3-Bed House in Roma',
    description: 'Beautiful family home located in the quiet suburb of Roma. Close to Foxdale Court.',
    price: 15000,
    currency: 'ZMW',
    type: 'House',
    listingType: 'Rent',
    location: { area: 'Roma', city: 'Lusaka', lat: -15.3768, lng: 28.3180, landmark: 'Foxdale Court' },
    features: { bedrooms: 3, bathrooms: 2, hasParking: true, isFurnished: false },
    images: ['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2'],
    agent: { name: 'Chanda Mulenga', photoUrl: 'https://picsum.photos/100/100?random=10', networks: { airtel: '0977000000', mtn: '0966000000' } },
    userId: 'agent1',
    createdAt: new Date().toISOString(),
    virtualTourUrl: 'https://example.com/tour/1'
  },
  {
    id: '2',
    title: 'Student Bedspace Near UNZA',
    description: 'Shared room just 5 mins walk from UNZA Great East Road campus. Secure and affordable.',
    price: 1500,
    currency: 'ZMW',
    type: 'Bedspace',
    listingType: 'Rent',
    location: { area: 'Handsworth', city: 'Lusaka', lat: -15.3922, lng: 28.3315, landmark: 'UNZA' },
    features: { bedrooms: 1, bathrooms: 1, isStudentFriendly: true, universityNear: 'UNZA', hasParking: false, isFurnished: true },
    images: ['https://picsum.photos/800/600?random=3'],
    agent: { name: 'Bwalya Banda', photoUrl: 'https://picsum.photos/100/100?random=11', networks: { zamtel: '0955000000' } },
    userId: 'agent2',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Luxury Apartment in Kitwe',
    description: 'High-end apartment in Riverside, Kitwe. Perfect for expatriates.',
    price: 1200,
    currency: 'USD',
    type: 'Apartment',
    listingType: 'Rent',
    location: { area: 'Riverside', city: 'Kitwe', lat: -12.8024, lng: 28.2132 },
    features: { bedrooms: 2, bathrooms: 2, hasParking: true, isFurnished: true },
    images: ['https://picsum.photos/800/600?random=4'],
    agent: { name: 'Precious Phiri', photoUrl: 'https://picsum.photos/100/100?random=12', networks: { airtel: '0977111111', mtn: '0966111111' } },
    userId: 'agent3',
    createdAt: new Date().toISOString(),
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    propertyId: '1',
    userId: 'u2',
    userName: 'John Doe',
    rating: 5,
    comment: 'Excellent property, very clean and the agent was helpful.',
    date: new Date().toISOString()
  }
];

export const dbService = {
  getProperties: (): Property[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(INITIAL_PROPERTIES));
      return INITIAL_PROPERTIES;
    }
    return JSON.parse(stored);
  },

  addProperty: (property: Property) => {
    const properties = dbService.getProperties();
    properties.unshift(property);
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
  },

  getTransactions: (): Transaction[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return stored ? JSON.parse(stored) : [];
  },

  addTransaction: (transaction: Transaction) => {
    const transactions = dbService.getTransactions();
    transactions.unshift(transaction);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },

  getReviews: (propertyId: string): Review[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    const allReviews: Review[] = stored ? JSON.parse(stored) : INITIAL_REVIEWS;
    return allReviews.filter(r => r.propertyId === propertyId);
  },

  addReview: (review: Review) => {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    const allReviews: Review[] = stored ? JSON.parse(stored) : INITIAL_REVIEWS;
    allReviews.unshift(review);
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(allReviews));
  }
};
