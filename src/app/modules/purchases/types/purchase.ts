export const categories = [
  {
    value: 0,
    label: 'Electronics',
  },
  {
    value: 1,
    label: 'Clothing',
  },
  {
    value: 2,
    label: 'Food',
  },
  {
    value: 3,
    label: 'Furniture',
  },
  {
    value: 4,
    label: 'Sports',
  },
] as const;

export type Category = (typeof categories)[number]['label'];

export type Purchase = {
  id?: number;
  name: string;
  category: Category;
  description: string;
  price: number;
  quantity: number;
  total: number;
};
