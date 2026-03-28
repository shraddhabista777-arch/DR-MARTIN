export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Boots' | 'Shoes' | 'Sandals';
  image: string;
  hoverImage: string;
  description: string;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  rating: number;
  reviews: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1460-smooth',
    name: '1460 Smooth Leather Lace Up Boots',
    price: 170,
    category: 'Boots',
    image: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/1460_BLACK_SMOOTH_01.jpg?w=800&q=80',
    hoverImage: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/1460_BLACK_SMOOTH_02.jpg?w=800&q=80',
    description: 'The 1460 is the original Dr. Martens boot. Its boot DNA looks like this: 8 eyes, classic Dr. Martens Smooth leather, grooved sides, a heel-loop, yellow stitching, and a comfortable, air-cushioned sole.',
    sizes: ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12', 'UK 13'],
    colors: ['Black', 'Cherry Red'],
    isBestSeller: true,
    stock: 5,
    rating: 4.8,
    reviews: 1250
  },
  {
    id: 'jadon-platform',
    name: 'Jadon Smooth Leather Platform Boots',
    price: 200,
    category: 'Boots',
    image: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/JADON_BLACK_SMOOTH_01.jpg?w=800&q=80',
    hoverImage: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/JADON_BLACK_SMOOTH_02.jpg?w=800&q=80',
    description: 'A fierce evolution of our 8-eye boot, the Jadon retains all its original details — grooved edges, yellow stitching and a heel-loop — and adds a chunky, empowering platform sole.',
    sizes: ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9'],
    colors: ['Black', 'White'],
    isNew: true,
    stock: 12,
    rating: 4.9,
    reviews: 840
  },
  {
    id: '1461-smooth',
    name: '1461 Smooth Leather Shoes',
    price: 130,
    category: 'Shoes',
    image: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/1461_BLACK_SMOOTH_01.jpg?w=800&q=80',
    hoverImage: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/1461_BLACK_SMOOTH_02.jpg?w=800&q=80',
    description: 'Second off the production line and one year after the 1460, the 1461 is a 3-eye shoe championed for its versatility.',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12'],
    colors: ['Black', 'Burgundy'],
    isBestSeller: true,
    stock: 8,
    rating: 4.7,
    reviews: 920
  },
  {
    id: 'voss-sandals',
    name: 'Voss Hydro Leather Sandals',
    price: 100,
    category: 'Sandals',
    image: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/VOSS_BLACK_HYDRO_01.jpg?w=800&q=80',
    hoverImage: 'https://images.ctfassets.net/7q8v0x9v6076/5q8q8q8q8q8q8q8q8q8q8q/8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d8d/VOSS_BLACK_HYDRO_02.jpg?w=800&q=80',
    description: 'The Voss is a lightweight, everyday sandal built with two adjustable straps, a slight wedge for additional height and a super-lightweight Ziggy sole.',
    sizes: ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    colors: ['Black', 'White'],
    isNew: true,
    stock: 3,
    rating: 4.6,
    reviews: 450
  }
];

// Using placeholder images since real Dr. Martens CDN URLs might be restricted or change
export const MOCK_PRODUCTS: Product[] = PRODUCTS.map(p => ({
  ...p,
  image: `https://picsum.photos/seed/${p.id}/800/1000`,
  hoverImage: `https://picsum.photos/seed/${p.id}-alt/800/1000`,
}));
