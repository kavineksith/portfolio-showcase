export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  isSpecial?: boolean;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  image: string;
}

export interface NavLink {
  name: string;
  href: string;
}