export const products = [
  {
    _id: "1",
    name: "Classic Black T-Shirt",
    description: "Premium cotton black t-shirt for everyday wear.",
    category: "tshirts",
    subcategory: "crew",
    price: 799,
    discountPrice: 599,
    images: [
      {
        url: "https://i.pinimg.com/1200x/0d/22/23/0d22235596ee80f47bb6d5d7b3146f7a.jpg",
        public_id: "demo1",
        alt: "black tshirt",
      },
    ],
    variants: [
      { color: "Black", colorHex: "#000000", size: "M", stock: 10 },
      { color: "Black", colorHex: "#000000", size: "L", stock: 8 },
    ],
    tags: ["cotton", "casual"],
    brand: "Drip Store",
    material: "Cotton",
    isFeatured: true,
    averageRating: 4.5,
    numReviews: 12,
  },

  {
    _id: "2",
    name: "White Oversized T-Shirt",
    description: "Trendy oversized white t-shirt.",
    category: "tshirts",
    subcategory: "oversized",
    price: 999,
    discountPrice: 799,
    images: [
      {
        url: "https://i.pinimg.com/1200x/27/b5/a1/27b5a1602087a7113d58118e357bdc54.jpg",
        public_id: "demo2",
        alt: "white tshirt",
      },
    ],
    variants: [
      { color: "White", colorHex: "#ffffff", size: "L", stock: 15 },
      { color: "White", colorHex: "#ffffff", size: "XL", stock: 5 },
    ],
    tags: ["oversized", "streetwear"],
    averageRating: 4.2,
    numReviews: 8,
  },

  {
    _id: "3",
    name: "Blue Denim Jeans",
    description: "Slim fit blue denim jeans.",
    category: "pants",
    subcategory: "jeans",
    price: 1999,
    discountPrice: 1599,
    images: [
      {
        url: "https://i.pinimg.com/736x/e6/1b/31/e61b31478c28b1c71a9a0496b0ca38e9.jpg",
        public_id: "demo3",
        alt: "jeans",
      },
    ],
    variants: [
      { color: "Blue", colorHex: "#1e3a8a", size: "M", stock: 7 },
      { color: "Blue", colorHex: "#1e3a8a", size: "L", stock: 6 },
    ],
    tags: ["denim"],
    averageRating: 4.7,
    numReviews: 20,
  },

  {
    _id: "4",
    name: "Cargo Pants",
    description: "Comfortable cargo pants with multiple pockets.",
    category: "pants",
    subcategory: "cargo",
    price: 1799,
    discountPrice: 1499,
    images: [
      {
        url: "https://i.pinimg.com/736x/bc/39/f4/bc39f4f06b9d73a70f8178ff922f9357.jpg",
        public_id: "demo4",
        alt: "cargo pants",
      },
    ],
    variants: [
      { color: "Olive", colorHex: "#556b2f", size: "M", stock: 10 },
      { color: "Olive", colorHex: "#556b2f", size: "L", stock: 9 },
    ],
    tags: ["streetwear"],
    averageRating: 4.3,
    numReviews: 15,
  },

  {
    _id: "5",
    name: "Baseball Cap",
    description: "Stylish cap for casual outfits.",
    category: "accessories",
    subcategory: "caps",
    price: 499,
    discountPrice: 399,
    images: [
      {
        url: "https://i.pinimg.com/1200x/ca/db/bf/cadbbf657f3b285aa039d282bd8eacb7.jpg",
        public_id: "demo5",
        alt: "cap",
      },
    ],
    variants: [
      { color: "Black", colorHex: "#000000", size: "Free Size", stock: 20 },
    ],
    tags: ["cap"],
    averageRating: 4.0,
    numReviews: 6,
  },
];