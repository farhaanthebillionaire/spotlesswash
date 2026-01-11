export const roles = [
  {
    id: 1,
    title: "I'm a Customer",
    description: "Wash & Dry with ease.",
    buttonText: "Browse Services",
    gradient: "linear-gradient(135deg, #4FA4FF 0%, #24BFFC 100%)",
    shadow: "0px 10px 20px rgba(79, 164, 255, 0.3)"
  },
  {
    id: 2,
    title: "I'm a Vendor",
    description: "Grow your laundry business.",
    buttonText: "Start Selling",
    gradient: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
    shadow: "0px 10px 20px rgba(255, 165, 0, 0.3)"
  },
  {
    id: 3,
    title: "I'm an Admin",
    description: "Manage platform operations.",
    buttonText: "Admin Panel",
    gradient: "linear-gradient(135deg, #D442F5 0%, #F542A1 100%)",
    shadow: "0px 10px 20px rgba(245, 66, 161, 0.3)"
  }
];

export const features = [
  {
    id: 1,
    icon: "🔍",
    title: "Compare Prices",
    description: "Find the best rates near you."
  },
  {
    id: 2,
    icon: "🔒",
    title: "Secure Payments",
    description: "100% safe transactions."
  },
  {
    id: 3,
    icon: "⚡",
    title: "Quick Service",
    description: "Fast turnaround times."
  }
];

export const vendors = [
  {
    id: 1,
    name: "SparkleClean Laundry",
    location: "Bhubaneswar, Kharavel Nagar",
    rating: 4.8,
    distance: "1.5 km",
    services: "8 services",
    type: "Pickup & Delivery",
    priceStart: 14,
    status: "approved",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=400&h=300&fit=crop",
    badges: ["Free Pickup & Delivery"],
    promoted: true,
    menu: [
      { id: 101, name: "Wash & Fold (KG)", price: 50, unit: "kg", category: "Wash & Fold" },
      { id: 102, name: "Wash & Iron (KG)", price: 80, unit: "kg", category: "Wash & Fold" },
      { id: 103, name: "Steam Iron", price: 15, unit: "pc", category: "Ironing" },
      { id: 104, name: "Dry Clean (Shirt)", price: 120, unit: "pc", category: "Dry Clean" },
      { id: 105, name: "Dry Clean (Pant)", price: 130, unit: "pc", category: "Dry Clean" },
      { id: 106, name: "Dry Clean (Saree)", price: 250, unit: "pc", category: "Dry Clean" },
    ]
  },
  {
    id: 2,
    name: "FreshWash Express",
    location: "Bhubaneswar, Saheed Nagar",
    rating: 4.6,
    distance: "1.2 km",
    services: "6 services",
    type: "Pickup & Delivery",
    priceStart: 15,
    status: "approved",
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=300&fit=crop",
    badges: ["Express Service"],
    promoted: false,
    menu: [
      { id: 201, name: "Wash & Fold (KG)", price: 45, unit: "kg", category: "Wash & Fold" },
      { id: 202, name: "Wash & Iron (KG)", price: 75, unit: "kg", category: "Wash & Fold" },
      { id: 203, name: "Steam Iron", price: 12, unit: "pc", category: "Ironing" },
      { id: 204, name: "Dry Clean (Shirt)", price: 110, unit: "pc", category: "Dry Clean" },
    ]
  },
  {
    id: 3,
    name: "QuickDry Laundry Service",
    location: "Bhubaneswar, Jayadev Vihar",
    rating: 4.9,
    distance: "2.8 km",
    services: "6 services",
    type: "Pickup & Delivery",
    priceStart: 20,
    status: "approved",
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=100&auto=format&fit=crop",
    badges: [],
    promoted: false,
    menu: [
      { id: 301, name: "Wash & Fold (KG)", price: 60, unit: "kg", category: "Wash & Fold" },
      { id: 302, name: "Premium Laundry", price: 90, unit: "kg", category: "Wash & Fold" },
    ]
  },
  {
    id: 4,
    name: "BlueSky Cleaners",
    location: "Bhubaneswar, Patia",
    rating: 4.5,
    distance: "3.5 km",
    services: "6 services",
    type: "Pickup & Delivery",
    priceStart: 18,
    status: "approved",
    image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=100&auto=format&fit=crop",
    badges: ["Best Rated"],
    promoted: false,
    menu: [
      { id: 401, name: "Dry Clean (Blazer)", price: 250, unit: "pc", category: "Dry Clean" },
      { id: 402, name: "Shoe Cleaning", price: 300, unit: "pair", category: "Others" },
    ]
  },
  // Pending Mock Data for Admin
  {
    id: 5,
    name: "New Age Wash",
    location: "Khandagiri • Applied 2h ago",
    rating: "New",
    distance: "-",
    services: "4 services",
    type: "Self Service",
    priceStart: 10,
    status: "pending",
    image: "https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?q=80&w=100&auto=format&fit=crop",
    badges: [],
    promoted: false
  },
  {
    id: 6,
    name: "Fast & Fresh",
    location: "Jayadev Vihar • Applied 5h ago",
    rating: "New",
    distance: "-",
    services: "5 services",
    type: "Pickup & Delivery",
    priceStart: 12,
    status: "pending",
    image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?q=80&w=100&auto=format&fit=crop",
    badges: [],
    promoted: false
  },
  {
    id: 7,
    name: "Bubble Wrap",
    location: "Rasulgarh • Applied 1d ago",
    rating: "New",
    distance: "-",
    services: "3 services",
    type: "Pickup & Delivery",
    priceStart: 16,
    status: "pending",
    image: "https://images.unsplash.com/photo-1630329273801-8f629dba0a72?q=80&w=100&auto=format&fit=crop",
    badges: [],
    promoted: false
  }
];

// Deprecate shops for backward compatibility or refactor usage
export const shops = vendors.filter(v => v.status === "approved");
