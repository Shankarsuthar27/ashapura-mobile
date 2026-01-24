export type MobileSpecs = {
  ram: string;
  storage: string;
  network: string; // e.g., "5G"
};

export type AccessorySpecs = {
  compatibility: string; // e.g., "Type-C, Android"
};

export type Product = {
  id: string;
  category: "mobile" | "accessory" ;
  name: string;
  image: string;
  stockLabel: "In Stock" | "Limited";
  tags: string[];
  brand?: string; // mobile
  type?: "TV" | "AC" | "Cooler" | "Inverter" | "Fridge" | "Washing Machine"; // accessory
  specs: MobileSpecs | AccessorySpecs;
};

export const products: Product[] = [

  {
    id: "m1",
    category: "mobile",
    brand: "Samsung",
    name: "Samsung Galaxy A15 5G",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["5G", "AMOLED"],
    specs: { ram: "6GB", storage: "128GB", network: "5G" },
  },
  {
    id: "m2",
    category: "mobile",
    brand: "Redmi",
    name: "Redmi Note Series (Sample)",
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Value", "Fast charging"],
    specs: { ram: "8GB", storage: "128GB", network: "5G" },
  },
  {
    id: "m3",
    category: "mobile",
    brand: "Realme",
    name: "Realme Narzo (Sample)",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Gaming", "5G"],
    specs: { ram: "6GB", storage: "128GB", network: "5G" },
  },
  {
    id: "m4",
    category: "mobile",
    brand: "Vivo",
    name: "Vivo Y Series (Sample)",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Camera", "Battery"],
    specs: { ram: "8GB", storage: "128GB", network: "4G" },
  },
  {
    id: "m5",
    category: "mobile",
    brand: "Oppo",
    name: "Oppo A Series (Sample)",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Camera", "Slim"],
    specs: { ram: "6GB", storage: "128GB", network: "4G" },
  },
  {
    id: "m6",
    category: "mobile",
    brand: "Apple",
    name: "iPhone (Sample)",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["iOS", "Premium"],
    specs: { ram: "—", storage: "128GB", network: "5G" },
  },
  {
    id: "m7",
    category: "mobile",
    brand: "Samsung",
    name: "Samsung Galaxy M Series (Sample)",
    image: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Battery", "5G"],
    specs: { ram: "8GB", storage: "256GB", network: "5G" },
  },
  {
    id: "m8",
    category: "mobile",
    brand: "Realme",
    name: "Realme C Series (Sample)",
    image: "https://images.unsplash.com/photo-1525598912003-663126343e1f?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Budget", "Big screen"],
    specs: { ram: "4GB", storage: "64GB", network: "4G" },
  },

  // ---- Accessories (8) ----
  {
    id: "a1",
    category: "accessory",
    type: "TV",
    name: "Wired Earphones (3.5mm)",
    image: "https://images.unsplash.com/photo-1518441902117-f0a31b6f8fa5?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Clear sound", "Mic"],
    specs: { compatibility: "3.5mm, Android/iPhone (with adapter)" },
  },
  {
    id: "a2",
    category: "accessory",
    type: "AC",
    name: "AC",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330b04?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Fast charge", "Safe"],
    specs: { compatibility: "Type-C devices" },
  },
  {
    id: "a3",
    category: "accessory",
    type: "Cooler",
    name: "Cooler",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Durable", "Fast data"],
    specs: { compatibility: "Android, Type-C" },
  },
  {
    id: "a4",
    category: "accessory",
    type: "Inverter",
    name: "Inverter",
    image: "https://images.unsplash.com/photo-1526401485004-2fda9f1c7643?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Protection", "Slim"],
    specs: { compatibility: "Multiple models (ask availability)" },
  },
  {
    id: "a5",
    category: "accessory",
    type: "Fridge",
    name: "Fridge",
    image: "https://images.unsplash.com/photo-1585338431525-2e6dfb53a3e0?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["Travel", "Dual output"],
    specs: { compatibility: "USB-A/Type-C devices" },
  },
  {
    id: "a6",
    category: "accessory",
    type: "TV",
    name: "TV",
    image: "https://images.unsplash.com/photo-1518443895914-5d57e4c21d4d?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Bluetooth", "Bass"],
    specs: { compatibility: "Android/iOS (Bluetooth)" },
  },
  {
    id: "a7",
    category: "accessory",
    type: "AC",
    name: "AC",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330b04?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "In Stock",
    tags: ["2 ports", "Reliable"],
    specs: { compatibility: "USB devices" },
  },
  {
    id: "a8",
    category: "accessory",
    type: "Cooler",
    name: "Cooler",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["iPhone", "Fast charge"],
    specs: { compatibility: "iPhone/iPad (Lightning)" },
  },

  {
 id: "a9",
    category: "accessory",
    type: "Washing Machine",
    name: "Washing Machine",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["iPhone", "Fast charge"],
    specs: { compatibility: "iPhone/iPad (Lightning)" },
  },
 
  {
 id: "a10",
    category: "accessory",
    type: "Washing Machine",
    name: "Washing Machine",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["iPhone", "Fast charge"],
    specs: { compatibility: "iPhone/iPad (Lightning)" },
  },

 
  {
 id: "a11",
    category: "accessory",
    type: "Inverter",
    name: "Inverter",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["iPhone", "Fast charge"],
    specs: { compatibility: "iPhone/iPad (Lightning)" },
  },
 
  {
 id: "a12",
    category: "accessory",
    type: "Fridge",
    name: "Voltas Fridge",
    image: "https://images.unsplash.com/photo-1609592285214-5b2e4b1a7c18?w=1200&q=80&auto=format&fit=crop",
    stockLabel: "Limited",
    tags: ["Voltas", "Fast charge"],
    specs: { compatibility: "" },
  },

];
