export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;       // retail price
  wholesalePrice: number;
  moq: number;         // minimum order quantity (units)
  unit: string;        // e.g. "kg", "case", "box"
  image: string;
  description: string;
  inStock: boolean;
};

export type Category = {
  id: string;
  name: string;
  image: string;
  slug: string;
};

export const categories: Category[] = [
  { id: "1", name: "Fresh Produce", slug: "fresh-produce", image: "/images/cat-produce.jpg" },
  { id: "2", name: "Dairy & Eggs", slug: "dairy-eggs", image: "/images/cat-dairy.jpg" },
  { id: "3", name: "Meat & Poultry", slug: "meat-poultry", image: "/images/cat-meat.jpg" },
  { id: "4", name: "Grains & Pulses", slug: "grains-pulses", image: "/images/cat-grains.jpg" },
  { id: "5", name: "Oils & Condiments", slug: "oils-condiments", image: "/images/cat-oils.jpg" },
  { id: "6", name: "Frozen Foods", slug: "frozen-foods", image: "/images/cat-frozen.jpg" },
];

export const products: Product[] = [
  {
    id: "1", slug: "organic-tomatoes", name: "Organic Tomatoes", category: "fresh-produce",
    price: 3.99, wholesalePrice: 2.20, moq: 20, unit: "kg",
    image: "/images/prod-tomatoes.jpg",
    description: "Fresh certified organic tomatoes sourced from local farms. Perfect for retail or food service.",
    inStock: true,
  },
  {
    id: "2", slug: "free-range-eggs", name: "Free Range Eggs", category: "dairy-eggs",
    price: 5.49, wholesalePrice: 3.80, moq: 30, unit: "dozen",
    image: "/images/prod-eggs.jpg",
    description: "Large free-range eggs, individually packed by the dozen. Consistent quality for any volume.",
    inStock: true,
  },
  {
    id: "3", slug: "chicken-breast", name: "Chicken Breast (Boneless)", category: "meat-poultry",
    price: 9.99, wholesalePrice: 6.50, moq: 10, unit: "kg",
    image: "/images/prod-chicken.jpg",
    description: "Premium boneless skinless chicken breast. Halal certified, individually quick-frozen.",
    inStock: true,
  },
  {
    id: "4", slug: "basmati-rice", name: "Basmati Rice", category: "grains-pulses",
    price: 12.99, wholesalePrice: 8.40, moq: 5, unit: "5kg bag",
    image: "/images/prod-rice.jpg",
    description: "Premium aged basmati rice with a long grain and aromatic profile.",
    inStock: true,
  },
  {
    id: "5", slug: "extra-virgin-olive-oil", name: "Extra Virgin Olive Oil", category: "oils-condiments",
    price: 14.99, wholesalePrice: 9.90, moq: 12, unit: "1L bottle",
    image: "/images/prod-olive-oil.jpg",
    description: "Cold-pressed EVOO with rich flavour. Ideal for restaurants and retail.",
    inStock: true,
  },
  {
    id: "6", slug: "frozen-peas", name: "Garden Peas (Frozen)", category: "frozen-foods",
    price: 2.49, wholesalePrice: 1.50, moq: 24, unit: "kg",
    image: "/images/prod-peas.jpg",
    description: "Sweet garden peas flash-frozen at peak freshness.",
    inStock: true,
  },
  {
    id: "7", slug: "whole-milk", name: "Whole Milk", category: "dairy-eggs",
    price: 1.89, wholesalePrice: 1.10, moq: 48, unit: "1L carton",
    image: "/images/prod-milk.jpg",
    description: "Full-fat pasteurised whole milk in recyclable cartons.",
    inStock: false,
  },
  {
    id: "8", slug: "red-lentils", name: "Red Lentils", category: "grains-pulses",
    price: 3.29, wholesalePrice: 2.00, moq: 10, unit: "kg",
    image: "/images/prod-lentils.jpg",
    description: "Split red lentils, high in protein, ideal for food manufacturing and retail.",
    inStock: true,
  },
];
