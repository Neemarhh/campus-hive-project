
import hostelExterior from "../assets/images/hostel-exterior.png";
import dreamvilleExterior from "../assets/images/dreamville-exterior.png";
import silverOakExterior from "../assets/images/silver-oak-exterior.png";
import royalCrestExterior from "../assets/images/royal-crest-hostel-exterior.png";

export const properties = [
  {
    id: 1,
    title: "Royal Crest Hostel",
    type: "Hostel",
    occupancy: "1 person",
    price: 80000,
    period: "session",
    area: "KASU Hostel Zone, Kaduna",
    features: ["Furnished", "Shared kitchen", "Wardrobe"],
    image: royalCrestExterior,
    description:
      "A neat student room with good natural light and convenient shared facilities."
  },
  {
  id: 2,
  title: "Silver Oak Hostel",
  type: "Hostel",
  occupancy: "2 people",
  price: 180000,
  period: "session",
  area: "Near KASU, Kaduna",
  features: ["Furnished", "Shared bathroom", "Study space"],
  image: silverOakExterior,
  description:
    "A comfortable student hostel with different room occupancy options.",

  
roomTypes: [
  {
    id: 1,
    name: "Double Occupancy",
    capacity: 2,
    totalRooms: 3,
    occupiedSpaces: 5,
    roomPrice: 180000,
    pricePerPerson: 90000,
    period: "session",

    rooms: [
      { id: "D1", name: "Room D1", occupiedSpaces: 1 },
      { id: "D2", name: "Room D2", occupiedSpaces: 2 },
      { id: "D3", name: "Room D3", occupiedSpaces: 2 }
    ]
  },
  {
    id: 2,
    name: "Triple Occupancy",
    capacity: 3,
    totalRooms: 2,
    occupiedSpaces: 4,
    roomPrice: 180000,
    pricePerPerson: 60000,
    period: "session",

    rooms: [
      { id: "T1", name: "Room T1", occupiedSpaces: 2 },
      { id: "T2", name: "Room T2", occupiedSpaces: 2 }
    ]
  }
]
},
  {
    id: 3,
    title: "Dreamville Residence",
    type: "Self-contained",
    occupancy: "1 person",
    price: 200000,
    period: "session",
    area: "Croc City, Kaduna",
    features: ["Private toilet", "Kitchenette", "AC"],
    image: dreamvilleExterior,
    description:
      "A private space with its own bathroom and a compact kitchenette."
  },
  {
    id: 4,
    title: "Simple Mini Flat",
    type: "Mini flat",
    occupancy: "1–2 people",
    price: 350000,
    period: "session",
    area: "Kaduna",
    features: ["Bedroom", "Living room", "Private kitchen"],
    image: hostelExterior,
    description:
      "A compact apartment with a separate bedroom and living area."
  },
  {
    id: 5,
    title: "Shared Apartment Room",
    type: "Shared apartment",
    occupancy: "1 person",
    price: 150000,
    period: "session",
    area: "Kaduna",
    features: ["Private bedroom", "Shared kitchen", "Shared living room"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    description:
      "A private bedroom within a shared apartment."
  }
];

export const accommodationTypes = [
  "Hostel",
  "Self-contained",
  "Mini flat",
  "Shared apartment",
  "Full apartment"
];

export const formatPrice = (amount) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
};
