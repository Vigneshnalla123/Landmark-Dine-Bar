export type MenuCourse = 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';
export type MenuCuisine = 'Indian Cuisine' | 'Chinese Cuisine' | 'Continental & Bar';
export type DietaryType = 'Vegetarian' | 'Non-Vegetarian';

export type MenuFilterCategory =
  | 'All'
  | 'Starters'
  | 'Main Course'
  | 'Indian Cuisine'
  | 'Chinese Cuisine'
  | 'Vegetarian'
  | 'Non-Vegetarian'
  | 'Desserts'
  | 'Beverages';

export interface MenuDish {
  id: string;
  name: string;
  description: string;
  course: MenuCourse;
  cuisine: MenuCuisine;
  dietary: DietaryType;
  price: number | null; // Null when price is confirmed on-site / not publicly listed
  priceVerified: boolean;
  imageUrl?: string;
  featured?: boolean;
  available: boolean;
}

export type EnquiryStatus = 'pending_confirmation' | 'confirmed_by_staff' | 'declined';

export interface ReservationEnquiry {
  id: string;
  referenceCode: string;
  customerName: string;
  phone: string;
  email?: string;
  date: string;
  preferredTime: string;
  guests: number;
  specialRequests?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Interior & Seating' | 'Dining Experience' | 'Culinary' | 'Bar & Beverages';
  aspectClass: string;
}
