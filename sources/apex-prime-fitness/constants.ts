import { Dumbbell, Users, Clock, Zap, HeartPulse, Trophy } from 'lucide-react';
import { Feature, NavItem, PricingPlan, Program, Testimonial, Trainer } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'Modern Equipment',
    description: 'Train with the latest Technogym and Rogue fitness gear designed for peak performance.',
    icon: Dumbbell,
  },
  {
    id: 2,
    title: 'Expert Trainers',
    description: 'Certified coaches who build personalized plans to help you smash your goals.',
    icon: Users,
  },
  {
    id: 3,
    title: '24/7 Access',
    description: 'Your fitness journey doesn’t sleep. Access our facilities any time, day or night.',
    icon: Clock,
  },
  {
    id: 4,
    title: 'HIIT Zones',
    description: 'Dedicated high-intensity interval training zones to maximize calorie burn.',
    icon: Zap,
  },
  {
    id: 5,
    title: 'Nutrition Guidance',
    description: 'Fuel your body right with custom meal plans from our in-house nutritionists.',
    icon: HeartPulse,
  },
  {
    id: 6,
    title: 'Elite Community',
    description: 'Join a motivating community of like-minded individuals pushing their limits.',
    icon: Trophy,
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 1,
    title: 'Strength Mastery',
    description: 'Build raw power and muscle mass with our periodized heavy lifting protocols.',
    image: 'https://picsum.photos/id/192/800/600', // Man lifting weights
    difficulty: 'Advanced',
  },
  {
    id: 2,
    title: 'Metabolic Shred',
    description: 'High-energy fat loss program combining cardio and resistance training.',
    image: 'https://picsum.photos/id/338/800/600', // Runner/Cardio
    difficulty: 'Intermediate',
  },
  {
    id: 3,
    title: 'Mobility & Flow',
    description: 'Restore movement patterns, increase flexibility, and prevent injuries.',
    image: 'https://picsum.photos/id/65/800/600', // Yoga/Girl
    difficulty: 'Beginner',
  },
  {
    id: 4,
    title: 'Cross-Conditioning',
    description: 'Functional fitness for real-world strength, agility, and endurance.',
    image: 'https://picsum.photos/id/400/800/600', // Something outdoorsy or active
    difficulty: 'Advanced',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 1,
    name: 'Alex Thorne',
    role: 'Head Strength Coach',
    bio: 'Former powerlifting champion with 10+ years of experience in elite performance coaching.',
    image: 'https://picsum.photos/id/338/400/400',
    socials: { instagram: '#' },
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'HIIT & Mobility Specialist',
    bio: 'Expert in functional movement and high-intensity interval training for fat loss.',
    image: 'https://picsum.photos/id/64/400/400',
    socials: { instagram: '#', twitter: '#' },
  },
  {
    id: 3,
    name: 'Marcus "The Rock" Dio',
    role: 'Performance Nutritionist',
    bio: 'Helping athletes optimize their diet for maximum recovery and energy output.',
    image: 'https://picsum.photos/id/91/400/400',
    socials: { instagram: '#' },
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: 'Starter',
    price: '$29',
    period: '/mo',
    features: ['Access to Gym Floor', 'Locker Room Access', 'Free Wi-Fi', '1 Intro Session'],
    isPopular: false,
  },
  {
    id: 2,
    name: 'Pro Athlete',
    price: '$59',
    period: '/mo',
    features: ['24/7 Access', 'All Group Classes', 'Sauna & Steam Room', 'Monthly PT Session', 'Nutrition Guide'],
    isPopular: true,
  },
  {
    id: 3,
    name: 'Elite',
    price: '$99',
    period: '/mo',
    features: ['All Pro Features', 'Unlimited PT Sessions', 'Private Locker', 'Towel Service', 'Supplements Discount'],
    isPopular: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Jessica M.',
    role: 'Member since 2021',
    content: "The atmosphere at Apex is unmatched. The equipment is top-tier and the trainers actually care about your progress. I've lost 20lbs in 3 months!",
    avatar: 'https://picsum.photos/id/1027/100/100',
    rating: 5,
  },
  {
    id: 2,
    name: 'David K.',
    role: 'CrossFit Enthusiast',
    content: "I've been to gyms all over the city, but nothing compares to the vibe here. It's clean, modern, and the community drives you to be better.",
    avatar: 'https://picsum.photos/id/1005/100/100',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena R.',
    role: 'Yoga Instructor',
    content: "The mobility classes are a game changer. It's not just about lifting heavy; it's about moving well. Highly recommend the holistic approach.",
    avatar: 'https://picsum.photos/id/1011/100/100',
    rating: 4,
  },
];
