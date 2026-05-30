// Property Theka — sample property data (mirrors PROPERTIES in iOS kit)
export interface Property {
  id: string;
  title: string;
  area: string;
  city: string;
  price: number;
  unit: 'Cr' | 'L';
  bhk: number;
  sqft: number;
  floor: string;
  photo: string;
  tags: string[];
  features: string[];
}

export const PROPERTIES: Property[] = [
  {
    id: 'PTH-29481',
    title: 'The Marlow Penthouse',
    area: 'Bandra West',
    city: 'Mumbai',
    price: 2.4,
    unit: 'Cr',
    bhk: 3,
    sqft: 1840,
    floor: '14th',
    photo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    tags: ['hot', 'premium'],
    features: ['Sea view', 'Pool', 'Pet friendly', 'Furnished', 'Gym'],
  },
  {
    id: 'PTH-11032',
    title: 'Juhu Skydeck Villa',
    area: 'Juhu',
    city: 'Mumbai',
    price: 4.1,
    unit: 'Cr',
    bhk: 4,
    sqft: 3200,
    floor: 'G+1',
    photo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    tags: ['new', 'premium'],
    features: ['Pool', 'Skydeck', 'Concierge', 'Private elevator', 'Smart home'],
  },
  {
    id: 'PTH-87234',
    title: 'Versova Studio',
    area: 'Versova',
    city: 'Mumbai',
    price: 78,
    unit: 'L',
    bhk: 1,
    sqft: 490,
    floor: '3rd',
    photo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tags: ['new'],
    features: ['Beach access', 'Pet friendly'],
  },
  {
    id: 'PTH-34521',
    title: 'Powai Glass Flat',
    area: 'Powai',
    city: 'Mumbai',
    price: 1.65,
    unit: 'Cr',
    bhk: 2,
    sqft: 1120,
    floor: '9th',
    photo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    tags: ['hot'],
    features: ['Glass facade', 'Gym', 'Pool'],
  },
  {
    id: 'PTH-56781',
    title: 'Dadar Heritage Home',
    area: 'Dadar West',
    city: 'Mumbai',
    price: 2.1,
    unit: 'Cr',
    bhk: 3,
    sqft: 1540,
    floor: '2nd',
    photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    tags: [],
    features: ['Garden', 'Vastu compliant', 'Pet friendly'],
  },
  {
    id: 'PTH-90124',
    title: 'Lower Parel Loft',
    area: 'Lower Parel',
    city: 'Mumbai',
    price: 3.2,
    unit: 'Cr',
    bhk: 3,
    sqft: 2100,
    floor: '18th',
    photo: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    tags: ['premium'],
    features: ['Park view', 'Gym', 'Concierge', 'Smart home'],
  },
];
