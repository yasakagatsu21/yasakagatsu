// Tipe untuk item menu
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  description: string;
}

// Tipe untuk item di keranjang (extends MenuItem dengan quantity)
export interface CartItem extends MenuItem {
  quantity: number;
}

// Tipe untuk testimoni
export interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  rating: number;
}

// Tipe untuk props komponen
export interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export interface MenuGridProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

export interface TestimonialsProps {
  testimonials: Testimonial[];
}

export interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export interface HeroProps {
  onOrderNow: () => void;
}

export interface CartSidebarProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
}
