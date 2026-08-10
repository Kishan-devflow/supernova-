export const PRODUCTS = [
  {
    id: 'nova-h1',
    name: 'NovaPulse Studio Wireless Headphones',
    category: 'Audio',
    price: 249.00,
    originalPrice: 299.00,
    discount: 17,
    rating: 4.9,
    reviewCount: 328,
    inStock: true,
    stockCount: 14,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Active Noise Cancelling over-ear headphones with custom spatial audio drivers, 40-hour battery runtime, and magnetic memory foam cushions.',
    colors: [
      { name: 'Space Indigo', hex: '#3525cd' },
      { name: 'Midnight Obsidian', hex: '#0b1c30' },
      { name: 'Silver Frost', hex: '#e5eeff' }
    ],
    specs: {
      'Battery Life': '40 Hours (ANC On)',
      'Connectivity': 'Bluetooth 5.3 + 3.5mm Jack',
      'Weight': '250g',
      'Driver Size': '45mm Titanium-Plated'
    }
  },
  {
    id: 'nova-w2',
    name: 'Horizon Ultra Smartwatch Pro',
    category: 'Wearables',
    price: 329.00,
    originalPrice: 389.00,
    discount: 15,
    rating: 4.8,
    reviewCount: 194,
    inStock: true,
    stockCount: 8,
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'Aerospace-grade titanium casing, dual-frequency GPS, bio-metric PPG sensor tracking, and vibrant LTPO Retina AMOLED display.',
    colors: [
      { name: 'Titanium Gray', hex: '#464555' },
      { name: 'Deep Emerald', hex: '#006c49' },
      { name: 'Starlight Silver', hex: '#eff4ff' }
    ],
    specs: {
      'Water Resistance': '100m (10 ATM)',
      'Display': '1.92-inch AMOLED',
      'Sensors': 'ECG, SpO2, Temperature',
      'Battery': '7 Days Normal Use'
    }
  },
  {
    id: 'nova-k3',
    name: 'TactilePro Wireless Mechanical Keyboard',
    category: 'Tech',
    price: 159.00,
    originalPrice: 189.00,
    discount: 16,
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    stockCount: 22,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description: 'Hot-swappable gasket-mounted mechanical keyboard with CNC aluminum body, PBT keycaps, and custom lubricated switches.',
    colors: [
      { name: 'Slate Gray', hex: '#213145' },
      { name: 'Polar White', hex: '#ffffff' }
    ],
    specs: {
      'Switch Type': 'Linear Custom Lubed',
      'Connection': 'Tri-Mode (2.4G, BT 5.1, Type-C)',
      'Layout': '75% Compact',
      'Battery': '4000mAh (200 hours)'
    }
  },
  {
    id: 'nova-m4',
    name: 'Precision Ergonomic Optical Mouse',
    category: 'Tech',
    price: 89.00,
    originalPrice: 109.00,
    discount: 18,
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    stockCount: 19,
    badge: 'In Stock',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-fast optical sensor with 26,000 DPI, hyper-scroll wheel, magnetic thumb rest, and silent click actuation.',
    colors: [
      { name: 'Matte Charcoal', hex: '#0b1c30' },
      { name: 'Indigo Spark', hex: '#3525cd' }
    ],
    specs: {
      'DPI': 'Up to 26,000 DPI',
      'Weight': '84g Lightweight',
      'Buttons': '8 Programmable',
      'Battery': '70 Hours Rapid Charge'
    }
  },
  {
    id: 'nova-a5',
    name: 'AeroLeather Compact Everyday Backpack',
    category: 'Accessories',
    price: 139.00,
    originalPrice: 169.00,
    discount: 17,
    rating: 4.8,
    reviewCount: 208,
    inStock: true,
    stockCount: 5,
    badge: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'Water-resistant vegan micro-grain leather backpack with magnetic quick-access pockets and padded 16-inch laptop compartment.',
    colors: [
      { name: 'Deep Onyx', hex: '#0b1c30' },
      { name: 'Cognac Tan', hex: '#95002b' }
    ],
    specs: {
      'Capacity': '20 Liters',
      'Laptop Sleeve': 'Fits up to 16" MacBook Pro',
      'Material': 'Water-Repellent Micro-Leather',
      'Zippers': 'YKK Weather-Proof'
    }
  },
  {
    id: 'nova-l6',
    name: 'Lumina ambient Desklamp & Charger',
    category: 'Living',
    price: 119.00,
    originalPrice: 149.00,
    discount: 20,
    rating: 4.9,
    reviewCount: 88,
    inStock: true,
    stockCount: 15,
    badge: '-20% SALE',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'Minimalist aluminum architecture desk lamp featuring step-less color temperature tuning and integrated 15W Qi wireless charging pad.',
    colors: [
      { name: 'Anodized Silver', hex: '#c7c4d8' },
      { name: 'Matte Indigo', hex: '#3525cd' }
    ],
    specs: {
      'Luminance': '1200 Lumens Peak',
      'Wireless Charge': '15W Fast Wireless Output',
      'Color Range': '2700K - 6500K Dual LED',
      'Power Input': 'USB-C Power Delivery'
    }
  },
  {
    id: 'nova-e7',
    name: 'Acoustic Buds Active Noise Cancelling',
    category: 'Audio',
    price: 169.00,
    originalPrice: 199.00,
    discount: 15,
    rating: 4.6,
    reviewCount: 245,
    inStock: true,
    stockCount: 30,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    description: 'True wireless earbuds with hybrid active noise cancellation, custom sound profiles, and wireless charging case.',
    colors: [
      { name: 'Pure Pearl', hex: '#ffffff' },
      { name: 'Midnight Black', hex: '#0b1c30' }
    ],
    specs: {
      'Battery Life': '32 Hours with Case',
      'Water Rating': 'IPX5 Sweat Resistant',
      'Microphones': 'Dual Beamforming Mics',
      'Bluetooth': 'v5.3 Multipoint'
    }
  },
  {
    id: 'nova-t8',
    name: 'MagCharge Dual Wireless Power Station',
    category: 'Tech',
    price: 79.00,
    originalPrice: 99.00,
    discount: 20,
    rating: 4.8,
    reviewCount: 173,
    inStock: true,
    stockCount: 25,
    badge: 'Essential',
    image: 'https://images.unsplash.com/photo-1622445268465-843d6358732d?auto=format&fit=crop&w=800&q=80',
    description: 'Sleek MagSafe compatible magnetic stand for iPhone and Apple Watch / AirPods with weighted zinc alloy base.',
    colors: [
      { name: 'Space Slate', hex: '#213145' },
      { name: 'Ice White', hex: '#f8f9ff' }
    ],
    specs: {
      'Output': '15W MagSafe + 5W Watch',
      'Build': 'CNC Zinc Alloy',
      'Weight': '320g Non-Slip',
      'Included': '2m Braided Cable'
    }
  }
];

export const CATEGORIES = ['All', 'Audio', 'Tech', 'Wearables', 'Accessories', 'Living'];

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1.0 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 83.0 }
};
