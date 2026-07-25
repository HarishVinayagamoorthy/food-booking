import { FoodItem } from "@/types";

import masalaDosaImg from '@/assets/images/food/masala_dosa.png';
import chickenBiryaniImg from '@/assets/images/food/chicken_biryani.png';
import chicken65Img from '@/assets/images/food/chicken_65.png';
import kothuParottaImg from '@/assets/images/food/kothu_parotta.png';
import paneerButterMasalaImg from '@/assets/images/food/paneer_butter_masala.png';
import filterCoffeeImg from '@/assets/images/food/filter_coffee.png';
import gheeRoastDosaImg from '@/assets/images/food/ghee_roast_dosa.png';
import muttonBiryaniImg from '@/assets/images/food/mutton_biryani.png';
import paneerTikkaImg from '@/assets/images/food/paneer_tikka.png';
import gulabJamunImg from '@/assets/images/food/gulab_jamun.png';
import idliSambarImg from '@/assets/images/food/idli_sambar.png';
import chickenChettinadImg from '@/assets/images/food/chicken_chettinad.png';
import malabarParottaImg from '@/assets/images/food/malabar_parotta.png';
import masalaChaiImg from '@/assets/images/food/masala-chai.jpg';
import gobi65Img from '@/assets/images/food/gobi-65.jpg';
import pongalImg from '@/assets/images/food/pongal2.jpg';
import garlicNaanImg from '@/assets/images/food/garlic-naan.jpg';
import payasamImg from '@/assets/images/food/payasam.png';
import freshLimeSodaImg from '@/assets/images/food/fresh-lime-soda.jpg';
import vegetableBiryaniImg from '@/assets/images/food/vegetable-biryani.jpg';


export const mockFoodItems: FoodItem[] = [
  {
    id: "f1",
    name: "Classic Masala Dosa",
    slug: "classic-masala-dosa",
    description: "Crispy golden crepe served with spiced potato filling, sambar, and three types of chutney.",
    longDescription: "Our signature Masala Dosa is made from a fermented batter of rice and lentils, cooked to a perfect golden crispness. Inside, it's generously filled with our special spiced potato masala. Served hot with our rich, aromatic sambar, coconut chutney, tomato-garlic chutney, and mint chutney. A true Chennai breakfast classic.",
    category: "Breakfast",
    price: 120,
    image: masalaDosaImg,
    images: [masalaDosaImg],
    imageAlt: "Crispy golden Masala Dosa served on a banana leaf",
    rating: 4.8,
    reviewCount: 342,
    preparationTime: 15,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Rice", "Lentils", "Potatoes", "Onions", "Spices", "Ghee"],
    allergens: ["Dairy (if ghee is chosen)"],
    variants: [
      { id: "v1", name: "Regular", price: 120 },
      { id: "v2", name: "Family Pack (3 Dosas)", price: 320 }
    ],
    addOns: [
      { id: "a1", name: "Extra Sambar", price: 20 },
      { id: "a2", name: "Extra Potato Masala", price: 30 }
    ]
  },
  {
    id: "f2",
    name: "Chennai Chicken Biryani",
    slug: "chennai-chicken-biryani",
    description: "Aromatic basmati rice layered with tender, marinated chicken pieces and authentic Chennai spices.",
    longDescription: "Prepared using the traditional Dum method, our Chennai Chicken Biryani features long-grain basmati rice cooked with succulent pieces of chicken marinated in yogurt and a secret blend of ground spices. Each grain is infused with flavor. Served with raita and brinjal gravy (kathirikai).",
    category: "Biryani",
    price: 280,
    image: chickenBiryaniImg,
    images: [chickenBiryaniImg],
    imageAlt: "Aromatic Chennai style chicken biryani with boiled egg",
    rating: 4.9,
    reviewCount: 521,
    preparationTime: 25,
    isVeg: false,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Basmati Rice", "Chicken", "Yogurt", "Onions", "Tomatoes", "Spices"],
    allergens: ["Dairy"],
    variants: [
      { id: "v3", name: "Regular", price: 280 },
      { id: "v4", name: "Large (Serves 2)", price: 520 },
      { id: "v5", name: "Family Pack", price: 950 }
    ],
    addOns: [
      { id: "a3", name: "Boiled Egg", price: 20 },
      { id: "a4", name: "Extra Chicken Piece", price: 60 },
      { id: "a5", name: "Extra Raita", price: 15 }
    ]
  },
  {
    id: "f3",
    name: "Chicken 65",
    slug: "chicken-65",
    description: "Deep-fried, spicy chicken pieces infused with curry leaves and red chilies.",
    longDescription: "The legendary starter originating from Chennai. Bite-sized pieces of chicken are marinated in a fiery blend of red chilies, ginger, garlic, and spices, then deep-fried to a perfect crunch while remaining juicy inside. Garnished with crispy curry leaves and slit green chilies.",
    category: "Starters",
    price: 220,
    image: chicken65Img,
    images: [chicken65Img],
    imageAlt: "Spicy red Chicken 65 pieces garnished with lemon",
    rating: 4.7,
    reviewCount: 289,
    preparationTime: 15,
    isVeg: false,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Chicken", "Chili Powder", "Curry Leaves", "Ginger", "Garlic"],
    allergens: [],
    variants: [
      { id: "v6", name: "Regular", price: 220 },
      { id: "v7", name: "Large", price: 400 }
    ]
  },
  {
    id: "f4",
    name: "Mutton Kothu Parotta",
    slug: "mutton-kothu-parotta",
    description: "Shredded flaky parotta stir-fried with minced mutton, egg, and spicy salna.",
    longDescription: "A popular street food elevated to restaurant quality. Flaky, multi-layered parottas are shredded and vigorously stir-fried on a hot griddle with tender minced mutton, eggs, onions, and our signature spicy salna. An absolute comfort food.",
    category: "Main Course",
    price: 320,
    image: kothuParottaImg,
    images: [kothuParottaImg],
    imageAlt: "Mutton Kothu Parotta served with onion raita",
    rating: 4.8,
    reviewCount: 198,
    preparationTime: 20,
    isVeg: false,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Parotta", "Mutton", "Eggs", "Onions", "Spices", "Salna"],
    allergens: ["Wheat", "Egg"],
    variants: [
      { id: "v8", name: "Regular", price: 320 }
    ],
    addOns: [
      { id: "a6", name: "Extra Salna", price: 0 }
    ]
  },
  {
    id: "f5",
    name: "Paneer Butter Masala",
    slug: "paneer-butter-masala",
    description: "Soft paneer cubes simmered in a rich, creamy, and mildly sweet tomato-based gravy.",
    longDescription: "A vegetarian favorite featuring fresh, soft paneer cubes cooked in a luxurious gravy made from pureed tomatoes, cashew nuts, butter, and cream. Subtly spiced and incredibly rich, it pairs perfectly with naan or jeera rice.",
    category: "Main Course",
    price: 260,
    image: paneerButterMasalaImg,
    images: [paneerButterMasalaImg],
    imageAlt: "Rich and creamy Paneer Butter Masala in a copper bowl",
    rating: 4.6,
    reviewCount: 412,
    preparationTime: 20,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Paneer", "Tomatoes", "Butter", "Cream", "Cashews", "Spices"],
    allergens: ["Dairy", "Nuts"],
    variants: [
      { id: "v9", name: "Regular", price: 260 }
    ],
    addOns: [
      { id: "a7", name: "Extra Paneer", price: 50 },
      { id: "a8", name: "Extra Butter", price: 20 }
    ]
  },
  {
    id: "f6",
    name: "South Indian Filter Coffee",
    slug: "south-indian-filter-coffee",
    description: "Strong, authentic filter coffee brewed with freshly ground beans and chicory, frothed with milk.",
    longDescription: "The quintessential Chennai experience. Our filter coffee is made using a traditional brass filter, blending premium coffee beans with a hint of chicory for that signature robust flavor. Mixed with hot, frothy milk and served in a classic dabara tumbler.",
    category: "Beverages",
    price: 60,
    image: filterCoffeeImg,
    images: [filterCoffeeImg],
    imageAlt: "Traditional South Indian Filter Coffee in a brass tumbler",
    rating: 4.9,
    reviewCount: 856,
    preparationTime: 10,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Coffee Decoction", "Milk", "Sugar"],
    allergens: ["Dairy"],
    variants: [
      { id: "v10", name: "Regular", price: 60 },
      { id: "v11", name: "Strong", price: 70 }
    ],
    addOns: [
      { id: "a9", name: "Jaggery instead of Sugar", price: 10 }
    ]
  },
  {
    id: "f7",
    name: "Ghee Roast Dosa",
    slug: "ghee-roast-dosa",
    description: "Paper-thin, ultra-crispy dosa roasted generously with pure ghee.",
    longDescription: "A masterpiece of crispiness. This paper-thin dosa is roasted on a hot tawa with a generous smearing of pure, aromatic ghee until it turns a beautiful golden brown. Served cone-shaped with sambar and assorted chutneys.",
    category: "Breakfast",
    price: 140,
    image: gheeRoastDosaImg,
    images: [gheeRoastDosaImg],
    imageAlt: "Crispy cone shaped Ghee Roast Dosa",
    rating: 4.7,
    reviewCount: 245,
    preparationTime: 15,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Rice", "Lentils", "Ghee"],
    allergens: ["Dairy"],
    variants: [
      { id: "v12", name: "Regular", price: 140 }
    ]
  },
  {
    id: "f8",
    name: "Mutton Biryani",
    slug: "mutton-biryani",
    description: "Rich and flavorful biryani cooked with tender pieces of mutton and fragrant spices.",
    longDescription: "A regal dish prepared for celebrations. Tender pieces of mutton are slow-cooked with basmati rice, saffron, and a rich blend of spices. The meat melts in your mouth, and the rice is incredibly flavorful.",
    category: "Biryani",
    price: 360,
    image: muttonBiryaniImg,
    images: [muttonBiryaniImg],
    imageAlt: "Rich Mutton Biryani served with raita",
    rating: 4.8,
    reviewCount: 310,
    preparationTime: 30,
    isVeg: false,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Basmati Rice", "Mutton", "Yogurt", "Spices", "Onions", "Ghee"],
    allergens: ["Dairy"],
    variants: [
      { id: "v13", name: "Regular", price: 360 },
      { id: "v14", name: "Family Pack", price: 1200 }
    ]
  },
  {
    id: "f9",
    name: "Paneer Tikka",
    slug: "paneer-tikka",
    description: "Chunks of paneer marinated in spices and grilled in a tandoor.",
    longDescription: "Fresh paneer cubes are marinated in a spiced yogurt mixture and skewered with bell peppers and onions, then roasted in a traditional clay oven for that perfect smoky flavor.",
    category: "Starters",
    price: 240,
    image: paneerTikkaImg,
    images: [paneerTikkaImg],
    imageAlt: "Smoky grilled Paneer Tikka on skewers",
    rating: 4.5,
    reviewCount: 180,
    preparationTime: 20,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Paneer", "Yogurt", "Spices", "Bell Peppers", "Onions"],
    allergens: ["Dairy"],
    variants: [
      { id: "v15", name: "Regular", price: 240 }
    ]
  },
  {
    id: "f10",
    name: "Gulab Jamun",
    slug: "gulab-jamun",
    description: "Soft, deep-fried milk dumplings soaked in a rose-flavored sugar syrup.",
    longDescription: "The classic Indian dessert. Our Gulab Jamuns are made from freshly prepared khoya, fried to a deep golden brown, and soaked in a warm, fragrant syrup flavored with cardamom and rose water.",
    category: "Desserts",
    price: 90,
    image: gulabJamunImg,
    images: [gulabJamunImg],
    imageAlt: "Two Gulab Jamuns in sweet syrup",
    rating: 4.8,
    reviewCount: 420,
    preparationTime: 5,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Khoya", "Sugar", "Rose Water", "Cardamom", "Ghee"],
    allergens: ["Dairy", "Wheat"],
    variants: [
      { id: "v16", name: "2 Pieces", price: 90 },
      { id: "v17", name: "4 Pieces", price: 170 }
    ]
  },
  {
    id: "f11",
    name: "Idli Sambar",
    slug: "idli-sambar",
    description: "Soft, fluffy steamed rice cakes served with hot lentil sambar and chutneys.",
    longDescription: "A wholesome and healthy breakfast. Our idlis are incredibly soft and fluffy, made from a perfectly fermented batter. Dunk them in our flavorful, hot sambar for the ultimate comfort meal.",
    category: "Breakfast",
    price: 80,
    image: idliSambarImg,
    images: [idliSambarImg],
    imageAlt: "Soft fluffy Idlis with bowl of sambar",
    rating: 4.5,
    reviewCount: 310,
    preparationTime: 10,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Rice", "Lentils", "Sambar", "Chutney"],
    allergens: [],
    variants: [
      { id: "v18", name: "2 Pieces", price: 80 },
      { id: "v19", name: "4 Pieces", price: 150 }
    ]
  },
  {
    id: "f12",
    name: "Chicken Chettinad",
    slug: "chicken-chettinad",
    description: "A classic spicy curry from the Chettinad region, made with roasted spices and coconut.",
    longDescription: "Famed for its robust and complex flavors, this chicken curry features a freshly roasted and ground spice blend including star anise, fennel seeds, and kalpasi, cooked with tender chicken and coconut.",
    category: "Main Course",
    price: 290,
    image: chickenChettinadImg,
    images: [chickenChettinadImg],
    imageAlt: "Spicy Chicken Chettinad curry",
    rating: 4.7,
    reviewCount: 215,
    preparationTime: 25,
    isVeg: false,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Chicken", "Coconut", "Chettinad Spices", "Onions", "Tomatoes"],
    allergens: [],
    variants: [
      { id: "v20", name: "Regular", price: 290 }
    ]
  },
  {
    id: "f13",
    name: "Malabar Parotta",
    slug: "malabar-parotta",
    description: "Flaky, layered, and incredibly soft flatbread.",
    longDescription: "Our Malabar Parottas are handcrafted to perfection, creating beautifully crisp outer layers and soft, pull-apart inner layers. The perfect accompaniment to any spicy gravy.",
    category: "Breads",
    price: 45,
    image: malabarParottaImg,
    images: [malabarParottaImg],
    imageAlt: "Flaky stacked Malabar Parottas",
    rating: 4.9,
    reviewCount: 650,
    preparationTime: 15,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Refined Flour", "Oil", "Salt", "Water"],
    allergens: ["Wheat"],
    variants: [
      { id: "v21", name: "1 Piece", price: 45 },
      { id: "v22", name: "Set of 2", price: 85 }
    ]
  },
  {
    id: "f14",
    name: "Masala Chai",
    slug: "masala-chai",
    description: "Hot, sweet, and spiced Indian tea brewed with milk.",
    longDescription: "A comforting cup of strong tea, brewed with fresh milk, sugar, and an aromatic blend of cardamom, ginger, cloves, and cinnamon.",
    category: "Beverages",
    price: 40,
    image: masalaChaiImg,
    images: [masalaChaiImg],
    imageAlt: "Hot Masala Chai in a clay cup",
    rating: 4.6,
    reviewCount: 290,
    preparationTime: 10,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Tea Leaves", "Milk", "Sugar", "Spices"],
    allergens: ["Dairy"],
    variants: [
      { id: "v23", name: "Regular", price: 40 }
    ]
  },
  {
    id: "f15",
    name: "Gobi 65",
    slug: "gobi-65",
    description: "Crispy fried cauliflower florets tossed in a spicy and tangy sauce.",
    longDescription: "A vegetarian alternative to the famous Chicken 65. Fresh cauliflower florets are coated in a spiced batter, deep-fried until perfectly crunchy, and finished with curry leaves and green chilies.",
    category: "Starters",
    price: 180,
    image: gobi65Img,
    images: [gobi65Img],
    imageAlt: "Crispy fried Gobi 65",
    rating: 4.4,
    reviewCount: 150,
    preparationTime: 20,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Cauliflower", "Spices", "Curry Leaves"],
    allergens: ["Wheat (in batter)"],
    variants: [
      { id: "v24", name: "Regular", price: 180 }
    ]
  },
  {
    id: "f16",
    name: "Pongal",
    slug: "pongal",
    description: "A savory porridge made with rice and lentils, tempered with black pepper, cumin, and cashew nuts.",
    longDescription: "A comforting classic Chennai breakfast. Rice and moong dal are cooked to a creamy consistency, richly flavored with pure ghee, whole black peppercorns, cumin seeds, ginger, and roasted cashew nuts.",
    category: "Breakfast",
    price: 110,
    image: pongalImg,
    images: [pongalImg],
    imageAlt: "Savory Ven Pongal with cashew nuts",
    rating: 4.6,
    reviewCount: 210,
    preparationTime: 15,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Rice", "Moong Dal", "Ghee", "Cashews", "Black Pepper", "Cumin"],
    allergens: ["Dairy", "Nuts"],
    variants: [
      { id: "v25", name: "Regular", price: 110 }
    ],
    addOns: [
      { id: "a10", name: "Extra Cashews", price: 30 }
    ]
  },
  {
    id: "f17",
    name: "Garlic Naan",
    slug: "garlic-naan",
    description: "Soft, fluffy flatbread topped with minced garlic and cilantro, baked in a tandoor.",
    longDescription: "Our tandoor-baked naan is brushed with butter and generously topped with fresh minced garlic and cilantro, making it the perfect bread to scoop up rich curries.",
    category: "Breads",
    price: 70,
    image: garlicNaanImg,
    images: [garlicNaanImg],
    imageAlt: "Buttered Garlic Naan",
    rating: 4.8,
    reviewCount: 380,
    preparationTime: 15,
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    isAvailable: true,
    ingredients: ["Refined Flour", "Garlic", "Cilantro", "Butter"],
    allergens: ["Wheat", "Dairy"],
    variants: [
      { id: "v26", name: "1 Piece", price: 70 }
    ]
  },
  {
    id: "f18",
    name: "Payasam",
    slug: "payasam",
    description: "A traditional South Indian sweet pudding made with milk, jaggery, and vermicelli.",
    longDescription: "A festive dessert made rich and creamy. Roasted vermicelli is simmered in thickened milk and sweetened with jaggery, finished with a generous garnish of ghee-roasted cashews and raisins.",
    category: "Desserts",
    price: 100,
    image: payasamImg,
    images: [payasamImg],
    imageAlt: "Creamy Payasam in a brass bowl",
    rating: 4.5,
    reviewCount: 160,
    preparationTime: 10,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Vermicelli", "Milk", "Jaggery", "Cashews", "Raisins", "Ghee"],
    allergens: ["Dairy", "Nuts", "Wheat"],
    variants: [
      { id: "v27", name: "Regular", price: 100 }
    ]
  },
  {
    id: "f19",
    name: "Fresh Lime Soda",
    slug: "fresh-lime-soda",
    description: "Refreshing fizzy drink made with freshly squeezed lemon juice, available sweet or salted.",
    longDescription: "The ultimate thirst quencher. Chilled soda mixed with freshly squeezed lime juice. Choose between sweet, salted, or mixed for the perfect balance of flavors.",
    category: "Beverages",
    price: 80,
    image: freshLimeSodaImg,
    images: [freshLimeSodaImg],
    imageAlt: "Tall glass of Fresh Lime Soda with ice",
    rating: 4.3,
    reviewCount: 120,
    preparationTime: 5,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Lime Juice", "Soda", "Sugar/Salt", "Ice"],
    allergens: [],
    variants: [
      { id: "v28", name: "Sweet", price: 80 },
      { id: "v29", name: "Salted", price: 80 },
      { id: "v30", name: "Sweet & Salt", price: 80 }
    ]
  },
  {
    id: "f20",
    name: "Vegetable Biryani",
    slug: "vegetable-biryani",
    description: "A fragrant mix of basmati rice, mixed vegetables, and traditional spices.",
    longDescription: "A delightful vegetarian option packed with flavor. Long-grain basmati rice is layered with a medley of fresh vegetables, including carrots, beans, and peas, cooked perfectly in aromatic spices.",
    category: "Biryani",
    price: 220,
    image: vegetableBiryaniImg,
    images: [vegetableBiryaniImg],
    imageAlt: "Colorful Vegetable Biryani",
    rating: 4.4,
    reviewCount: 230,
    preparationTime: 25,
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    isAvailable: true,
    ingredients: ["Basmati Rice", "Mixed Vegetables", "Spices", "Yogurt", "Ghee"],
    allergens: ["Dairy"],
    variants: [
      { id: "v31", name: "Regular", price: 220 },
      { id: "v32", name: "Large", price: 400 }
    ],
    addOns: [
      { id: "a11", name: "Extra Raita", price: 15 }
    ]
  }
];
