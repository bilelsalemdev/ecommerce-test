import { Product, SortOption, SortOptionDetails } from '../types';

export const Products: Record<string, Product> = {
  backpack: {
    id: 4,
    name: 'Sauce Labs Backpack',
    description: 'carry.allทhe.things() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: 29.99,
    priceFormatted: '$29.99',
    image: '/static/media/sauce-backpack-1200x1500.0a0b85a3.jpg',
  },
  bikeLight: {
    id: 0,
    name: 'Sauce Labs Bike Light',
    description: "A red light isn't the signal 1 to go faster, but it can be seen well over 500 meters so that slower traffic can get out of the way.",
    price: 9.99,
    priceFormatted: '$9.99',
    image: '/static/media/bike-light-1200x1500.37c843b0.jpg',
  },
  boltTShirt: {
    id: 1,
    name: 'Sauce Labs Bolt T-Shirt',
    description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
    price: 15.99,
    priceFormatted: '$15.99',
    image: '/static/media/bolt-shirt-1200x1500.c2599ac5.jpg',
  },
  fleeceJacket: {
    id: 5,
    name: 'Sauce Labs Fleece Jacket',
    description: "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a casual coffee run to a visit at the warehouse to a session at the gym.",
    price: 49.99,
    priceFormatted: '$49.99',
    image: '/static/media/sauce-pullover-1200x1500.51d7ffaf.jpg',
  },
  onesie: {
    id: 2,
    name: 'Sauce Labs Onesie',
    description: "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: 7.99,
    priceFormatted: '$7.99',
    image: '/static/media/red-onesie-1200x1500.2ec615b2.jpg',
  },
  testAllTheThings: {
    id: 3,
    name: 'Test.allTheThings() T-Shirt (Red)',
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and target-tested.',
    price: 15.99,
    priceFormatted: '$15.99',
    image: '/static/media/red-tatt-1200x1500.30dadef4.jpg',
  },
};

export const ProductList = Object.values(Products);

export const TOTAL_PRODUCTS = 6;

// Sorted product arrays for verification
export const ProductsSortedByNameAZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

export const ProductsSortedByNameZA = [...ProductsSortedByNameAZ].reverse();

export const ProductsSortedByPriceLowHigh = [
  'Sauce Labs Onesie',        // $7.99
  'Sauce Labs Bike Light',    // $9.99
  'Sauce Labs Bolt T-Shirt',  // $15.99
  'Test.allTheThings() T-Shirt (Red)', // $15.99
  'Sauce Labs Backpack',      // $29.99
  'Sauce Labs Fleece Jacket', // $49.99
];

export const ProductsSortedByPriceHighLow = [
  'Sauce Labs Fleece Jacket', // $49.99
  'Sauce Labs Backpack',      // $29.99
  'Sauce Labs Bolt T-Shirt',  // $15.99
  'Test.allTheThings() T-Shirt (Red)', // $15.99
  'Sauce Labs Bike Light',    // $9.99
  'Sauce Labs Onesie',        // $7.99
];

export const SortOptions: SortOptionDetails[] = [
  { value: 'az', label: 'Name (A to Z)', description: 'Sort alphabetically ascending' },
  { value: 'za', label: 'Name (Z to A)', description: 'Sort alphabetically descending' },
  { value: 'lohi', label: 'Price (low to high)', description: 'Sort by price ascending' },
  { value: 'hilo', label: 'Price (high to low)', description: 'Sort by price descending' },
];

// Price boundaries for testing
export const PriceBoundaries = {
  minimum: Products.onesie.price,      // $7.99
  maximum: Products.fleeceJacket.price, // $49.99
  cheapest: Products.onesie,
  mostExpensive: Products.fleeceJacket,
};

// Tax rate used by the site
export const TAX_RATE = 0.08;

export default Products;
