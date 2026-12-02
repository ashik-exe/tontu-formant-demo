export type Category = 'সব' | 'জামদানি' | 'মসলিন' | 'নকশী ওড়না';
export type Product = { id: string; name: string; description: string; price: number; category: Category; time: string; count: string; size: string };
export const products: Product[] = [
  { id: 'panna', name: 'পান্না হাজার জামদানি', description: 'মসলিন সিল্ক · নীল ও সোনালি জরির বুটি', price: 24500, category: 'জামদানি', time: '১২০ দিন', count: '১৫০ কাউন্ট', size: '৫.৫ মিটার শাড়ি · ০.৮ মিটার ব্লাউজের কাপড়' },
  { id: 'tercha', name: 'তেরছা রাজকীয় শাড়ি', description: '২০০ কাউন্ট সুতা · লাল ও হাতিরদাঁতের সাদা', price: 32000, category: 'জামদানি', time: '১৬৪০ ঘণ্টা', count: '২০০ কাউন্ট', size: '৫.৫ মিটার শাড়ি · ০.৮ মিটার ব্লাউজের কাপড়' },
  { id: 'muslin', name: 'সোনালি ডুরে মসলিন', description: 'ঢাকাই তন্তু · জ্যামিতিক পাড়', price: 18800, category: 'মসলিন', time: '৬০ দিন', count: '২০০ কাউন্ট', size: '৫.৫ মিটার শাড়ি · ব্লাউজের কাপড় আলাদা' },
  { id: 'shawl', name: 'ময়ূরপঙ্খী নকশী ওড়না', description: 'হাতে কাটা খাদি-মসলিন', price: 7400, category: 'নকশী ওড়না', time: '৩০ দিন', count: '১০০ কাউন্ট', size: '২.৫ মিটার × ১ মিটার' },
];
export type Bag = Record<string, number>;
export const numeral = (value: number) => new Intl.NumberFormat('bn-BD').format(value);
export const money = (value: number) => `৳${numeral(value)}`;
export function changeQuantity(bag: Bag, id: string, delta: number): Bag {
  if (!products.some(product => product.id === id)) return bag;
  const next = { ...bag };
  const quantity = Math.max(0, (bag[id] ?? 0) + delta);
  if (quantity === 0) delete next[id]; else next[id] = quantity;
  return next;
}
export const bagCount = (bag: Bag) => Object.values(bag).reduce((total, quantity) => total + quantity, 0);
export const bagTotal = (bag: Bag) => products.reduce((total, product) => total + product.price * (bag[product.id] ?? 0), 0);
export const filterProducts = (category: Category) => products.filter(product => category === 'সব' || product.category === category);
