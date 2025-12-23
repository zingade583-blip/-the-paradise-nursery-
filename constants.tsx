
import { Plant } from './types';

export const PLANTS: Plant[] = [
  // Air Purifying
  {
    id: 1,
    name: "Snake Plant",
    category: "Air Purifying",
    description: "Produces oxygen at night, improving air quality for better sleep.",
    price: 15,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Spider Plant",
    category: "Air Purifying",
    description: "Filters toxins like formaldehyde and xylene from the air.",
    price: 12,
    image: "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Air Purifying",
    description: "Known for its beautiful white blooms and air-cleaning capabilities.",
    price: 18,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=400"
  },
  // Aromatic
  {
    id: 4,
    name: "Lavender",
    category: "Aromatic",
    description: "Calming fragrance that helps reduce stress and anxiety.",
    price: 20,
    image: "https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    name: "Rosemary",
    category: "Aromatic",
    description: "Invigorating scent that may improve memory and concentration.",
    price: 15,
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    name: "Peppermint",
    category: "Aromatic",
    description: "Refreshing aroma that can help with focus and cooling down.",
    price: 10,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?auto=format&fit=crop&q=80&w=400"
  },
  // Medicinal
  {
    id: 7,
    name: "Aloe Vera",
    category: "Medicinal",
    description: "Soothing gel inside leaves used for burns and skin care.",
    price: 12,
    image: "https://images.unsplash.com/photo-1567331711402-509c239401be?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 8,
    name: "Calendula",
    category: "Medicinal",
    description: "Heals skin irritations and has anti-inflammatory properties.",
    price: 8,
    image: "https://images.unsplash.com/photo-159742324403d-114b03692d47?auto=format&fit=crop&q=80&w=400"
  }
];

export const CATEGORIES = ["Air Purifying", "Aromatic", "Medicinal"];
