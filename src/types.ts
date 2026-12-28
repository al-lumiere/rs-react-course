export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export type CartItem = {
  id: number;
  quantity: number;
  title: string;
};

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';
