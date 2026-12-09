import React from 'react';

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
}

export interface Amenity {
  icon: React.ElementType;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  image: string;
}

export interface Experience {
  title: string;
  description: string;
  image: string;
}

export interface DiningItem {
    name: string;
    description: string;
    image: string;
}