export const dayPass = { short: 80, tall: 169 };
export const siblingDiscountPercent = 10;
export const groupPasses = [
  { children: 5, price: 699 },
  { children: 10, price: 1299 }
];
export const memberships = [
  { name: 'Explore', duration: '1 month', short: 399, tall: 499 },
  { name: 'Adventure', duration: '3 months', short: 599, tall: 999 },
  { name: 'Wild', duration: '12 months', short: 1599, tall: 1599 },
  { name: 'VIP Jungle', duration: '12 months', short: 1999, tall: 1999 }
];
export const skyRider = {
  minHeight: 107,
  single: 20,
  double: 35,
  memberSingle: 15,
  memberDouble: 25,
  combined: 199
};
const number = new Intl.NumberFormat('en-AE');
const fractionalPrice = new Intl.NumberFormat('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const aed = value => 'AED ' + (Number.isInteger(value) ? number : fractionalPrice).format(value);
