export interface Category {
  id: string;
  filterValue: string;
  title: string;
  slug: string;
  desc: string;
  itemCount: string;
  imgUrl: string;
  badge?: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "smartphones",
    filterValue: "Smartphones",
    title: "Smartphones",
    slug: "smartphones",
    desc: "Apple, Samsung, Vivo, OnePlus & More",
    itemCount: "45 Models",
    imgUrl: "/products/apple-iphone-18-pro-max-v2.png",
    badge: "0% EMI"
  },
  {
    id: "earbuds",
    filterValue: "Earbuds",
    title: "Earbuds & Audio",
    slug: "earbuds",
    desc: "AirPods Pro, Galaxy Buds, Sony ANC",
    itemCount: "5 Models",
    imgUrl: "/products/apple-airpods-pro-2.png",
    badge: "Sealed Stock"
  },
  {
    id: "smartwatches",
    filterValue: "Smartwatches",
    title: "Smartwatches",
    slug: "smartwatches",
    desc: "Apple Watch Ultra, Galaxy Watch",
    itemCount: "3 Models",
    imgUrl: "/products/apple-watch-ultra-2.jpg",
    badge: "Original"
  },
  {
    id: "tablets",
    filterValue: "Tablets",
    title: "Tablets & iPads",
    slug: "tablets",
    desc: "iPad Pro M4, iPad Air, Galaxy Tab",
    itemCount: "4 Models",
    imgUrl: "/products/apple-ipad-pro-11-m4.jpg",
    badge: "In Store"
  },
  {
    id: "accessories",
    filterValue: "Accessories",
    title: "Accessories",
    slug: "accessories",
    desc: "Original Adapters, MagSafe, Power Banks",
    itemCount: "4 Essentials",
    imgUrl: "/products/belkin-3-in-1-magsafe-charger.jpg",
    badge: "Genuine"
  }
];

export const BRANDS = [
  { name: "Apple", count: "17 Items", short: "AP" },
  { name: "Samsung", count: "16 Items", short: "SM" },
  { name: "Vivo", count: "4 Models", short: "VV" },
  { name: "OnePlus", count: "5 Models", short: "1+" },
  { name: "Nothing", count: "5 Models", short: "NT" },
  { name: "Xiaomi", count: "4 Models", short: "MI" },
  { name: "Realme", count: "4 Models", short: "RM" },
  { name: "Oppo", count: "3 Models", short: "OP" }
];
