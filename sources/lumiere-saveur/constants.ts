import { Chef, MenuItem, NavLink, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Chefs', href: '#chefs' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reviews', href: '#reviews' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Infused Risotto',
    description: 'Arborio rice, black winter truffles, aged parmesan, and a whisper of gold leaf.',
    price: '$45',
    image: 'https://picsum.photos/id/1080/600/400',
    isSpecial: true,
  },
  {
    id: '2',
    name: 'Pan-Seared Scallops',
    description: 'Diver scallops, cauliflower purée, crispy pancetta, and herb oil.',
    price: '$38',
    image: 'https://picsum.photos/id/429/600/400',
  },
  {
    id: '3',
    name: 'Wagyu Beef Tartare',
    description: 'Hand-cut A5 Wagyu, capers, shallots, quail egg yolk, and toasted brioche.',
    price: '$52',
    image: 'https://picsum.photos/id/1060/600/400',
  },
  {
    id: '4',
    name: 'Lobster Thermidor',
    description: 'Whole Maine lobster, cognac cream sauce, gruyère cheese gratin.',
    price: '$85',
    image: 'https://picsum.photos/id/292/600/400',
    isSpecial: true,
  },
  {
    id: '5',
    name: 'Duck Confit',
    description: 'Slow-cooked duck leg, braised red cabbage, cherry glaze.',
    price: '$42',
    image: 'https://picsum.photos/id/835/600/400',
  },
  {
    id: '6',
    name: 'Dark Chocolate Ganache',
    description: '70% Valrhona chocolate, raspberry coulis, sea salt, edible flowers.',
    price: '$18',
    image: 'https://picsum.photos/id/106/600/400',
  },
];

export const CHEFS: Chef[] = [
  {
    id: '1',
    name: 'Antoine Devereaux',
    role: 'Executive Chef',
    bio: 'With 20 years of experience in Michelin-starred kitchens across Paris and Tokyo, Antoine brings precision and soul to every plate.',
    image: 'https://picsum.photos/id/64/400/500',
  },
  {
    id: '2',
    name: 'Elena Rossi',
    role: 'Head Pastry Chef',
    bio: 'Elena turns sugar and flour into edible art. Her creations are as visually stunning as they are delicious.',
    image: 'https://picsum.photos/id/342/400/500',
  },
  {
    id: '3',
    name: 'Kenji Sato',
    role: 'Sous Chef',
    bio: 'A master of fusion cuisine, Kenji blends traditional techniques with modern flavors.',
    image: 'https://picsum.photos/id/91/400/500',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sophia Williams',
    rating: 5,
    text: 'An absolute masterpiece of a dinner. The ambiance is unmatched and the truffle risotto changed my life.',
    image: 'https://picsum.photos/id/65/100/100',
  },
  {
    id: '2',
    name: 'James Mitchell',
    rating: 5,
    text: 'Service was impeccable from start to finish. Highly recommend the Wagyu beef.',
    image: 'https://picsum.photos/id/996/100/100',
  },
  {
    id: '3',
    name: 'Olivia Chen',
    rating: 4,
    text: 'Beautiful interior and lovely staff. The dessert was the highlight of the evening.',
    image: 'https://picsum.photos/id/338/100/100',
  },
];

export const GALLERY_IMAGES = [
  'https://picsum.photos/id/431/800/600',
  'https://picsum.photos/id/225/800/800',
  'https://picsum.photos/id/113/800/600',
  'https://picsum.photos/id/292/800/600',
  'https://picsum.photos/id/425/800/800',
  'https://picsum.photos/id/30/800/600',
];