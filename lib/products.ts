export type Shape = "bottle" | "tube" | "jar" | "dropper";
export type Product = {
  id: number; name: string; category: "Skincare" | "Hair" | "Wellness";
  price: number; note: string; shape: Shape; tint: string;
  image?: string; // e.g. "/products/face-wash.png" (file in /public/products)
};

export const products: Product[] = [
  { id: 1, name: "Gentle Face Wash", category: "Skincare", price: 349, note: "Soft foaming cleanser for daily use", shape: "tube", tint: "#e8c9a0" },
  { id: 2, name: "Vitamin C Serum", category: "Skincare", price: 799, note: "10% vitamin C for brighter-looking skin", shape: "dropper", tint: "#f2b45a" },
  { id: 3, name: "Hydra Moisturizer", category: "Skincare", price: 549, note: "Light gel cream, non-greasy", shape: "jar", tint: "#d9e3dc" },
  { id: 4, name: "Sunscreen SPF 50", category: "Skincare", price: 449, note: "No white cast, matte finish", shape: "tube", tint: "#f5d98b" },
  { id: 5, name: "Niacinamide Serum", category: "Skincare", price: 699, note: "5% niacinamide for even tone", shape: "dropper", tint: "#cfd8e8" },
  { id: 6, name: "Argan Hair Oil", category: "Hair", price: 499, note: "Smooths frizz, adds shine", shape: "bottle", tint: "#c98f4a" },
  { id: 7, name: "Daily Multivitamin", category: "Wellness", price: 599, note: "30 day supply, one a day", shape: "bottle", tint: "#e9a7a0" },
  { id: 8, name: "Biotin Gummies", category: "Wellness", price: 649, note: "For hair, skin and nails", shape: "jar", tint: "#b9d6b0" },
];
