export const properties = [
  {
    id: 1, title: "Bright Single Room", type: "Hostel", occupancy: "1 person",
    price: 80000, period: "session", area: "KASU Hostel Zone, Kaduna",
    features: ["Furnished", "Shared kitchen", "Wardrobe"],
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
    description: "A neat student room with good natural light and convenient shared facilities."
  },
  {
    id: 2, title: "Double Occupancy Room", type: "Hostel", occupancy: "2 people",
    price: 120000, period: "session", area: "Near KASU, Kaduna",
    features: ["Furnished", "Shared bathroom", "Study space"],
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
    description: "A shared room option for students looking for a practical and affordable stay."
  },
  {
    id: 3, title: "Modern Self-Contained", type: "Self-contained", occupancy: "1 person",
    price: 200000, period: "session", area: "Croc City, Kaduna",
    features: ["Private toilet", "Kitchenette", "AC"],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    description: "A private space with its own bathroom and a compact kitchenette."
  },
  {
    id: 4, title: "Simple Mini Flat", type: "Mini flat", occupancy: "1–2 people",
    price: 350000, period: "session", area: "Kaduna",
    features: ["Bedroom", "Living room", "Private kitchen"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    description: "A compact apartment with a separate bedroom and living area."
  },
  {
    id: 5, title: "Shared Apartment Room", type: "Shared apartment", occupancy: "1 person",
    price: 150000, period: "session", area: "Kaduna",
    features: ["Private bedroom", "Shared kitchen", "Shared living room"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    description: "A private bedroom within a shared apartment."
  },
  {
    id: 6, title: "Studio Apartment", type: "Studio apartment", occupancy: "1–2 people",
    price: 250000, period: "session", area: "Kaduna",
    features: ["Open plan", "Kitchenette", "Private bathroom"],
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    description: "An open-plan living and sleeping space with private facilities."
  }
];

export const accommodationTypes = [
  "Hostel", "Self-contained", "Studio apartment", "Mini flat", "Shared apartment"
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);