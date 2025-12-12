export type PropertyType = 'House' | 'Apartment' | 'Bedspace' | 'Land' | 'Office';
export type ListingType = 'Rent' | 'Sale';
export type Currency = 'ZMW' | 'USD';

export interface AgentContact {
  name: string;
  photoUrl: string;
  networks: {
    airtel?: string;
    mtn?: string;
    zamtel?: string;
  };
}

export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: Currency;
  type: PropertyType;
  listingType: ListingType;
  location: {
    area: string;
    city: string;
    lat: number;
    lng: number;
    landmark?: string;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    areaSqM?: number;
    isStudentFriendly?: boolean;
    universityNear?: string;
    hasParking: boolean;
    isFurnished: boolean;
  };
  images: string[];
  virtualTourUrl?: string;
  agent: AgentContact;
  userId: string; // Owner
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'ListingFee' | 'Promotion';
  amount: number;
  currency: Currency;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
  method: 'Airtel' | 'MTN' | 'Zamtel' | 'FNB';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'User' | 'Agent' | 'Guest';
  avatar?: string;
}
