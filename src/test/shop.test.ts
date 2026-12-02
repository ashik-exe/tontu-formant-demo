import { describe, expect, it } from 'vitest';
import { bagCount, bagTotal, changeQuantity, filterProducts, money, products } from '@/lib/shop';
describe('Tontu collection and bag', () => {
  it.each([['panna', 24500], ['tercha', 32000], ['muslin', 18800], ['shawl', 7400]])('prices %s correctly', (id, price) => {
    expect(products.find(product => product.id === id)?.price).toBe(price);
  });
  it('adds quantities to the count and live total', () => {
    const bag = changeQuantity(changeQuantity({}, 'panna', 1), 'panna', 1);
    expect(bagCount(bag)).toBe(2);
    expect(bagTotal(bag)).toBe(49000);
  });
  it('removes the last item without negative quantities', () => {
    const bag = changeQuantity({ shawl: 1 }, 'shawl', -1);
    expect(bag).toEqual({});
    expect(changeQuantity(bag, 'shawl', -1)).toEqual({});
  });
  it('filters each category', () => {
    expect(filterProducts('সব')).toHaveLength(4);
    expect(filterProducts('জামদানি').map(product => product.id)).toEqual(['panna', 'tercha']);
    expect(filterProducts('মসলিন').map(product => product.id)).toEqual(['muslin']);
    expect(filterProducts('নকশী ওড়না').map(product => product.id)).toEqual(['shawl']);
  });
  it('formats prices in Bengali numerals', () => expect(money(24500)).toBe('৳২৪,৫০০'));
});
