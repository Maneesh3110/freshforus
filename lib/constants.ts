export const BRAND = {
  green: "#1e5c2e",
  greenMid: "#2d7a3d",
  greenLight: "#e8f5eb",
  gold: "#b07d2a",
  goldLight: "#fdf6e3",
  orange: "#c4622d",
  orangeLight: "#fdf0ea",
  grayDark: "#3a3a3a",
  grayMid: "#666666",
  grayLight: "#f4f4f4",
  white: "#FFFFFF",
  divider: "#c8e6c9",
} as const;

export const MARKET_NAV = [
  { label: "Home", href: "/market" },
  { label: "Shop", href: "/market/shop" },
  { label: "Our Farmers", href: "/market/farmers" },
  { label: "How It Works", href: "/market/how-it-works" },
  { label: "About", href: "/market/about" },
  { label: "Community Impact", href: "/market/impact" },
  { label: "FAQ", href: "/market/faq" },
  { label: "Contact", href: "/market/contact" },
] as const;

export const COMMUNITY_NAV = [
  { label: "Home", href: "/communities" },
  { label: "Our Mission", href: "/communities/mission" },
  { label: "Donate", href: "/communities/donate" },
  { label: "Healthy Eating", href: "/communities/healthy-eating" },
  { label: "Youth Programs", href: "/communities/youth-programs" },
  { label: "Fresh Meals", href: "/communities/meals" },
  { label: "Senior Care Packs", href: "/communities/senior-packs" },
  { label: "Partners", href: "/communities/partners" },
  { label: "Volunteer", href: "/communities/volunteer" },
  { label: "News & Events", href: "/communities/news" },
  { label: "Contact", href: "/communities/contact" },
] as const;

export const SAMPLE_PRODUCTS = [
  { id: 1, name: "Organic Strawberries", price: 4.99, marketPrice: 7.49, farm: "Sunrise Berry Farm", category: "fruits", image: "🍓", description: "Hand-picked, sun-ripened organic strawberries from Sunrise Berry Farm." },
  { id: 2, name: "Fresh Kale Bunch", price: 2.49, marketPrice: 3.99, farm: "Green Valley Organics", category: "vegetables", image: "🥬", description: "Crisp, nutrient-rich kale grown without pesticides." },
  { id: 3, name: "Heirloom Tomatoes", price: 3.99, marketPrice: 5.99, farm: "Heritage Acres", category: "vegetables", image: "🍅", description: "Colorful heirloom varieties bursting with old-fashioned tomato flavor." },
  { id: 4, name: "Local Honey (16oz)", price: 8.99, marketPrice: 12.99, farm: "Meadow Bee Apiary", category: "artisan", image: "🍯", description: "Raw, unfiltered wildflower honey from local hives." },
  { id: 5, name: "Fresh Basil Bundle", price: 1.99, marketPrice: 3.49, farm: "Herb Haven", category: "herbs", image: "🌿", description: "Fragrant Italian basil, perfect for pesto or Caprese salad." },
  { id: 6, name: "Seasonal Apple Mix (3lb)", price: 5.49, marketPrice: 7.99, farm: "Hilltop Orchards", category: "fruits", image: "🍎", description: "A mix of the season's best apple varieties from Hilltop Orchards." },
  { id: 7, name: "Rainbow Carrots", price: 2.99, marketPrice: 4.49, farm: "Green Valley Organics", category: "vegetables", image: "🥕", description: "Purple, orange, and yellow carrots — beautiful and delicious." },
  { id: 8, name: "Artisan Sourdough Loaf", price: 6.49, marketPrice: 8.99, farm: "Stone Mill Bakery", category: "artisan", image: "🍞", description: "Slow-fermented sourdough with a perfect crust, baked fresh daily." },
  { id: 9, name: "Fresh Mint Bundle", price: 1.79, marketPrice: 2.99, farm: "Herb Haven", category: "herbs", image: "🌱", description: "Aromatic mint, ideal for teas, cocktails, and garnishes." },
  { id: 10, name: "Sweet Corn (6 ears)", price: 3.99, marketPrice: 5.99, farm: "Heritage Acres", category: "vegetables", image: "🌽", description: "Peak-season sweet corn, picked this morning." },
  { id: 11, name: "Blueberries (pint)", price: 4.49, marketPrice: 6.99, farm: "Sunrise Berry Farm", category: "fruits", image: "🫐", description: "Plump, sweet blueberries perfect for snacking or baking." },
  { id: 12, name: "Handmade Goat Cheese", price: 7.99, marketPrice: 10.99, farm: "Pastoral Creamery", category: "artisan", image: "🧀", description: "Creamy, tangy chèvre from pasture-raised goats." },
] as const;

export const SAMPLE_FARMERS = [
  { id: 1, name: "Maria & José Rivera", farm: "Sunrise Berry Farm", location: "Riverside County", specialty: "Organic berries & stone fruits", image: "👩‍🌾", story: "The Riveras have been farming for three generations. What started as a small strawberry patch has grown into a thriving organic berry operation. They believe that food grown with love tastes better — and their customers agree." },
  { id: 2, name: "David Chen", farm: "Green Valley Organics", location: "San Marcos Valley", specialty: "Leafy greens & root vegetables", image: "👨‍🌾", story: "David left a tech career to pursue his passion for sustainable agriculture. His no-till methods and cover cropping practices produce some of the most nutrient-dense greens in the region." },
  { id: 3, name: "The Whitfield Family", farm: "Heritage Acres", location: "Fallbrook Hills", specialty: "Heirloom tomatoes & seasonal produce", image: "👨‍👩‍👧‍👦", story: "Heritage Acres has been in the Whitfield family since 1952. They specialize in rare heirloom varieties you won't find in any supermarket, preserving agricultural biodiversity one seed at a time." },
  { id: 4, name: "Sandra Okafor", farm: "Herb Haven", location: "Escondido", specialty: "Fresh herbs & edible flowers", image: "🌺", story: "Sandra's herb garden started on her apartment balcony. Today, Herb Haven supplies dozens of varieties of fresh herbs and edible flowers, all grown using organic methods and harvested the morning of delivery." },
  { id: 5, name: "Tom & Linda Bergström", farm: "Hilltop Orchards", location: "Julian Mountains", specialty: "Apples, pears & seasonal fruits", image: "🍏", story: "At 3,200 feet elevation, Hilltop Orchards benefits from cool nights and warm days that produce incredibly sweet fruit. Tom and Linda hand-pick every piece and never use wax coatings." },
  { id: 6, name: "Marcus & Elaine Foster", farm: "Meadow Bee Apiary", location: "Temecula", specialty: "Raw honey & beeswax products", image: "🐝", story: "The Fosters are passionate about pollinators. Their raw, unfiltered honey comes from hives placed among wildflower meadows. A portion of every sale funds their pollinator education program." },
] as const;
