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
  },
  {
    id: 'nova-kitchen-1',
    name: 'Ceramic Prism 10-Piece Cookware Set',
    category: 'Kitchen',
    price: 129.00,
    originalPrice: 179.00,
    discount: 28,
    rating: 4.7,
    reviewCount: 254,
    inStock: true,
    stockCount: 40,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1513708922419-5242c4f45d34?auto=format&fit=crop&w=800&q=80',
    description: 'Non-stick ceramic cookware set with stay-cool handles and tempered glass lids for everyday home cooking.',
    colors: [
      { name: 'Matte White', hex: '#f5f4f0' },
      { name: 'Gold Accent', hex: '#b5853c' }
    ],
    specs: {
      'Pieces': '10-Piece Set',
      'Material': 'Ceramic Coating',
      'Oven Safe': 'Up to 400°F',
      'Compatibility': 'Induction, Gas, Electric'
    }
  },
  {
    id: 'nova-kitchen-2',
    name: 'AeroMist Smart Electric Kettle',
    category: 'Kitchen',
    price: 69.00,
    originalPrice: 89.00,
    discount: 22,
    rating: 4.6,
    reviewCount: 138,
    inStock: true,
    stockCount: 32,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1544441898-7cfacb3fb001?auto=format&fit=crop&w=800&q=80',
    description: 'Fast-boil smart kettle with temperature presets, keep-warm mode, and cool-touch body for hassle-free tea and coffee.',
    colors: [
      { name: 'Midnight Slate', hex: '#2c2f38' },
      { name: 'Pearl Cream', hex: '#f2ece1' }
    ],
    specs: {
      'Capacity': '1.7L',
      'Power': '1500W',
      'Temperature': '40°C-100°C',
      'Features': 'Auto Shutoff, Boil-Dry Protection'
    }
  },
  {
    id: 'nova-kitchen-3',
    name: 'NaturaWood Spice Rack & Organizer',
    category: 'Kitchen',
    price: 39.00,
    originalPrice: 54.00,
    discount: 28,
    rating: 4.8,
    reviewCount: 87,
    inStock: true,
    stockCount: 21,
    badge: 'Limited',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    description: 'Elegant wooden spice rack with labeled jars and tiered shelving to keep every pantry staple organized and visible.',
    colors: [
      { name: 'Natural Oak', hex: '#b6905b' }
    ],
    specs: {
      'Material': 'Bamboo',
      'Jars': '12 Included',
      'Size': '26cm x 18cm x 20cm',
      'Mounting': 'Wall or Countertop'
    }
  },
  {
    id: 'nova-bedroom-1',
    name: 'DreamCloud Cooling Linen Duvet Cover',
    category: 'Bedroom',
    price: 79.00,
    originalPrice: 109.00,
    discount: 28,
    rating: 4.9,
    reviewCount: 301,
    inStock: true,
    stockCount: 45,
    badge: 'Cozy',
    image: 'https://images.unsplash.com/photo-1582719478221-92ccb0c8237b?auto=format&fit=crop&w=800&q=80',
    description: 'Breathable cotton-linen blend duvet cover with cooling finish and hidden zipper closure for a restful bedroom feel.',
    colors: [
      { name: 'Cloud White', hex: '#f6f7f2' },
      { name: 'Sage Green', hex: '#8d9a8a' }
    ],
    specs: {
      'Fabric': '60% Linen, 40% Cotton',
      'Closure': 'Hidden Zipper',
      'Sizes': 'Queen / King',
      'Care': 'Machine Washable'
    }
  },
  {
    id: 'nova-bedroom-2',
    name: 'LunaGlow Smart Night Lamp',
    category: 'Bedroom',
    price: 49.00,
    originalPrice: 69.00,
    discount: 29,
    rating: 4.7,
    reviewCount: 211,
    inStock: true,
    stockCount: 50,
    badge: 'Mood Light',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    description: 'Touch-sensitive bedside lamp with adjustable warm glow, night mode, and wireless phone charging base.',
    colors: [
      { name: 'Warm Amber', hex: '#f8d8a8' },
      { name: 'Soft Slate', hex: '#4f5b66' }
    ],
    specs: {
      'Light Modes': '5 Presets',
      'Power': 'USB-C',
      'Extras': 'Wireless Charger',
      'Dimensions': '18cm x 18cm x 22cm'
    }
  },
  {
    id: 'nova-bedroom-3',
    name: 'Velvet Breeze Throw Pillow Set',
    category: 'Bedroom',
    price: 59.00,
    originalPrice: 79.00,
    discount: 25,
    rating: 4.8,
    reviewCount: 168,
    inStock: true,
    stockCount: 38,
    badge: 'Decor',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Plush velvet throw pillows with hypoallergenic inserts and delicate embroidered detailing for a luxe bedroom update.',
    colors: [
      { name: 'Blush Rose', hex: '#d88c9a' },
      { name: 'Midnight Blue', hex: '#1f2a44' }
    ],
    specs: {
      'Set': '2 Pillows',
      'Size': '45cm x 45cm',
      'Fill': 'Polyester',
      'Care': 'Spot Clean'
    }
  },
  {
    id: 'nova-kitchen-4',
    name: 'EcoGrind Precision Coffee Grinder',
    category: 'Kitchen',
    price: 129.00,
    originalPrice: 159.00,
    discount: 19,
    rating: 4.8,
    reviewCount: 142,
    inStock: true,
    stockCount: 28,
    badge: 'Barista Pick',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    description: 'Adjustable ceramic burr grinder with 30 precise settings for espresso, drip, and French press coffee.',
    colors: [
      { name: 'Matte Black', hex: '#1f1f1f' },
      { name: 'Stone Grey', hex: '#c1c0bd' }
    ],
    specs: {
      'Grind Settings': '30 Levels',
      'Capacity': '250g',
      'Material': 'Ceramic Burr',
      'Power': '120W'
    }
  },
  {
    id: 'nova-kitchen-5',
    name: 'FreshFlow Salad Spinner',
    category: 'Kitchen',
    price: 29.00,
    originalPrice: 39.00,
    discount: 25,
    rating: 4.5,
    reviewCount: 98,
    inStock: true,
    stockCount: 50,
    badge: 'Healthy',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    description: 'Easy-spin salad spinner with built-in colander and non-slip base to wash and dry greens in seconds.',
    colors: [
      { name: 'Leaf Green', hex: '#7aa76b' }
    ],
    specs: {
      'Capacity': '5L',
      'Material': 'BPA-Free Plastic',
      'Features': 'Non-slip Base',
      'Care': 'Dishwasher Safe'
    }
  },
  {
    id: 'nova-kitchen-6',
    name: 'SizzlePro Stainless Steel Pan',
    category: 'Kitchen',
    price: 89.00,
    originalPrice: 119.00,
    discount: 25,
    rating: 4.7,
    reviewCount: 177,
    inStock: true,
    stockCount: 33,
    badge: 'Professional',
    image: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy-gauge stainless steel frying pan with helper handle and induction-compatible base for everyday cooking.',
    colors: [
      { name: 'Brushed Steel', hex: '#b4b4b4' }
    ],
    specs: {
      'Diameter': '28cm',
      'Material': 'Stainless Steel',
      'Oven Safe': 'Up to 260°C',
      'Compatibility': 'All Cooktops'
    }
  },
  {
    id: 'nova-kitchen-7',
    name: 'GlowServe Electric Rice Cooker',
    category: 'Kitchen',
    price: 79.00,
    originalPrice: 105.00,
    discount: 25,
    rating: 4.6,
    reviewCount: 203,
    inStock: true,
    stockCount: 42,
    badge: 'Best Value',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    description: 'Multi-function rice cooker with keep-warm mode, steam basket, and one-touch cooking for rice, porridge, and stews.',
    colors: [
      { name: 'Pearl White', hex: '#f7f5f1' },
      { name: 'Champagne Gold', hex: '#c6a165' }
    ],
    specs: {
      'Capacity': '1.8L',
      'Functions': 'Rice, Steam, Slow Cook',
      'Power': '700W',
      'Warranty': '2 Years'
    }
  },
  {
    id: 'nova-kitchen-8',
    name: 'PureBlend Countertop Blender',
    category: 'Kitchen',
    price: 119.00,
    originalPrice: 149.00,
    discount: 20,
    rating: 4.8,
    reviewCount: 224,
    inStock: true,
    stockCount: 30,
    badge: 'Juice Bar',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
    description: 'High-speed blender with durable glass jar, pulse mode, and smoothie-ready blades for fresh drinks and sauces.',
    colors: [
      { name: 'Graphite', hex: '#2d3134' },
      { name: 'Soft Blue', hex: '#aec2d0' }
    ],
    specs: {
      'Jar': '1.5L Glass',
      'Speed': '5 Settings + Pulse',
      'Power': '1200W',
      'Cleaning': 'Dishwasher Safe Parts'
    }
  },
  {
    id: 'nova-kitchen-9',
    name: 'EasySlice Mandoline Slicer',
    category: 'Kitchen',
    price: 29.00,
    originalPrice: 39.00,
    discount: 26,
    rating: 4.5,
    reviewCount: 156,
    inStock: true,
    stockCount: 62,
    badge: 'Quick Prep',
    image: 'https://images.unsplash.com/photo-1572441711153-3e65af83695a?auto=format&fit=crop&w=800&q=80',
    description: 'Adjustable mandoline slicer with safety handle, julienne blades, and removable food holder for fast kitchen prep.',
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Lemon Yellow', hex: '#f8e09b' }
    ],
    specs: {
      'Blades': '4 Options',
      'Body': 'BPA-Free Plastic',
      'Safety': 'Hand Guard Included',
      'Storage': 'Compact Foldable'
    }
  },
  {
    id: 'nova-kitchen-10',
    name: 'HomeChef Precision Digital Scale',
    category: 'Kitchen',
    price: 19.00,
    originalPrice: 29.00,
    discount: 34,
    rating: 4.6,
    reviewCount: 130,
    inStock: true,
    stockCount: 70,
    badge: 'Smart Cook',
    image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80',
    description: 'Accurate digital kitchen scale with tare function, easy-read LCD, and sleek tempered glass platform.',
    colors: [
      { name: 'Black', hex: '#212121' },
      { name: 'Silver', hex: '#c4c4c4' }
    ],
    specs: {
      'Capacity': '5kg',
      'Precision': '1g',
      'Display': 'LCD',
      'Power': '2 x AAA'
    }
  },
  {
    id: 'nova-bedroom-4',
    name: 'Aurora Sleep Sound Machine',
    category: 'Bedroom',
    price: 49.00,
    originalPrice: 69.00,
    discount: 29,
    rating: 4.8,
    reviewCount: 198,
    inStock: true,
    stockCount: 41,
    badge: 'Sleep Aid',
    image: 'https://images.unsplash.com/photo-1512340891650-1f0c8e67f5b0?auto=format&fit=crop&w=800&q=80',
    description: 'Compact sound machine with six soothing sleep sounds, night light, and timer for better bedtime routines.',
    colors: [
      { name: 'Satin Grey', hex: '#9ea4ab' }
    ],
    specs: {
      'Sounds': '6 Options',
      'Timer': '15/30/60 mins',
      'Power': 'USB',
      'Night Light': 'Soft Glow'
    }
  },
  {
    id: 'nova-bedroom-5',
    name: 'Skyline Velvet Bedside Bench',
    category: 'Bedroom',
    price: 129.00,
    originalPrice: 179.00,
    discount: 28,
    rating: 4.7,
    reviewCount: 150,
    inStock: true,
    stockCount: 22,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Upholstered velvet bench with solid wooden legs and cushioned top, perfect for bedroom seating and storage prep.',
    colors: [
      { name: 'Dusty Pink', hex: '#d4a3a3' },
      { name: 'Charcoal', hex: '#373a40' }
    ],
    specs: {
      'Material': 'Velvet Upholstery',
      'Dimensions': '120cm x 42cm x 48cm',
      'Weight Capacity': '150kg',
      'Assembly': 'Minimal Required'
    }
  },
  {
    id: 'nova-bedroom-6',
    name: 'LuxeDream Memory Foam Pillow',
    category: 'Bedroom',
    price: 39.00,
    originalPrice: 59.00,
    discount: 34,
    rating: 4.9,
    reviewCount: 315,
    inStock: true,
    stockCount: 49,
    badge: 'Comfort',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    description: 'Contoured memory foam pillow with temperature regulating cover and pressure-relief for side and back sleepers.',
    colors: [
      { name: 'Cool White', hex: '#f4f5f6' }
    ],
    specs: {
      'Type': 'Memory Foam',
      'Cover': 'Cooling Knit',
      'Sizes': 'Standard / Queen',
      'Care': 'Machine Washable Cover'
    }
  },
  {
    id: 'nova-bedroom-7',
    name: 'Midnight Velvet Bedspread',
    category: 'Bedroom',
    price: 89.00,
    originalPrice: 119.00,
    discount: 25,
    rating: 4.8,
    reviewCount: 226,
    inStock: true,
    stockCount: 27,
    badge: 'Elegant',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    description: 'Soft velvet bedspread with subtle sheen and reversible design for an elegant bedroom refresh.',
    colors: [
      { name: 'Midnight Navy', hex: '#222b40' },
      { name: 'Rose Blush', hex: '#c2838a' }
    ],
    specs: {
      'Material': 'Polyester Velvet',
      'Size': 'King',
      'Care': 'Machine Wash Cold',
      'Features': 'Reversible'
    }
  },
  {
    id: 'nova-bedroom-8',
    name: 'Harmony Lavender Sleep Mist',
    category: 'Bedroom',
    price: 24.00,
    originalPrice: 34.00,
    discount: 29,
    rating: 4.6,
    reviewCount: 108,
    inStock: true,
    stockCount: 76,
    badge: 'Relax',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Aromatic lavender mist for linens and pillows with natural essential oils to support deeper sleep.',
    colors: [
      { name: 'Lilac', hex: '#d6c2d6' }
    ],
    specs: {
      'Volume': '100ml',
      'Fragrance': 'Lavender & Chamomile',
      'Use': 'Linens, Pillows',
      'Ingredients': 'Natural Extracts'
    }
  },
  {
    id: 'nova-bedroom-9',
    name: 'Ambient Halo LED Ceiling Light',
    category: 'Bedroom',
    price: 139.00,
    originalPrice: 179.00,
    discount: 22,
    rating: 4.7,
    reviewCount: 138,
    inStock: true,
    stockCount: 19,
    badge: 'Modern',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Minimal flush-mount LED ceiling light with warm and cool white modes, dimmable remote, and low-profile design.',
    colors: [
      { name: 'Warm White', hex: '#f3eee8' }
    ],
    specs: {
      'Wattage': '24W',
      'Lumens': '2200 lm',
      'Color Temp': '3000K/4000K/5000K',
      'Control': 'Remote Dimmable'
    }
  },
  {
    id: 'nova-bedroom-10',
    name: 'BreezeFlow Air Purifier',
    category: 'Bedroom',
    price: 159.00,
    originalPrice: 199.00,
    discount: 20,
    rating: 4.8,
    reviewCount: 191,
    inStock: true,
    stockCount: 26,
    badge: 'Air Care',
    image: 'https://images.unsplash.com/photo-1512340891650-1f0c8e67f5b0?auto=format&fit=crop&w=800&q=80',
    description: 'Quiet bedroom air purifier with HEPA filter, night mode, and allergen removal ideal for restful rooms.',
    colors: [
      { name: 'Pure White', hex: '#f8f8f5' }
    ],
    specs: {
      'Filter': 'HEPA',
      'Coverage': '450 sq ft',
      'Noise Level': '22 dB',
      'Modes': 'Auto, Sleep, Turbo'
    }
  },
  {
    id: 'nova-kitchen-11',
    name: 'UrbanSlate Countertop Oven',
    category: 'Kitchen',
    price: 149.00,
    originalPrice: 189.00,
    discount: 21,
    rating: 4.7,
    reviewCount: 119,
    inStock: true,
    stockCount: 18,
    badge: 'Smart Cook',
    image: 'https://images.unsplash.com/photo-1516199426385-2e6d94c86af4?auto=format&fit=crop&w=800&q=80',
    description: 'Compact countertop oven with convection baking, air fry, and auto menu presets for healthier home cooking.',
    colors: [
      { name: 'Slate Black', hex: '#292b2f' }
    ],
    specs: {
      'Capacity': '25L',
      'Functions': 'Bake, Roast, Air Fry',
      'Power': '1800W',
      'Display': 'Touch Controls'
    }
  },
  {
    id: 'nova-kitchen-12',
    name: 'ZenAura Aroma Diffuser',
    category: 'Kitchen',
    price: 35.00,
    originalPrice: 49.00,
    discount: 28,
    rating: 4.6,
    reviewCount: 94,
    inStock: true,
    stockCount: 55,
    badge: 'Aroma',
    image: 'https://images.unsplash.com/photo-1541451114393-0b8a20648f4e?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-silent essential oil diffuser with ambient lighting to refresh kitchen and dining spaces naturally.',
    colors: [
      { name: 'Pearl', hex: '#ede7e3' }
    ],
    specs: {
      'Capacity': '350ml',
      'Runtime': 'Up to 10h',
      'Light': '7 Colors',
      'Power': 'USB'
    }
  },
  {
    id: 'nova-kitchen-13',
    name: 'CraftServe Bamboo Cutting Board',
    category: 'Kitchen',
    price: 34.00,
    originalPrice: 49.00,
    discount: 31,
    rating: 4.8,
    reviewCount: 162,
    inStock: true,
    stockCount: 46,
    badge: 'Eco',
    image: 'https://images.unsplash.com/photo-1520201163981-8cd657db9e2e?auto=format&fit=crop&w=800&q=80',
    description: 'Reversible bamboo cutting board with juice groove and non-slip silicone feet for safer meal prep.',
    colors: [
      { name: 'Bamboo Natural', hex: '#cab79f' }],
    specs: {
      'Dimensions': '40cm x 30cm',
      'Material': 'Bamboo',
      'Features': 'Juice Groove',
      'Care': 'Hand Wash'
    }
  },
  {
    id: 'nova-bedroom-11',
    name: 'SereneMist Humidifier',
    category: 'Bedroom',
    price: 49.00,
    originalPrice: 69.00,
    discount: 29,
    rating: 4.7,
    reviewCount: 125,
    inStock: true,
    stockCount: 33,
    badge: 'Comfort',
    image: 'https://images.unsplash.com/photo-1512340891650-1f0c8e67f5b0?auto=format&fit=crop&w=800&q=80',
    description: 'Whisper-quiet cool mist humidifier with nightlight and adjustable mist levels for optimum bedroom humidity.',
    colors: [
      { name: 'Soft Pink', hex: '#f3d5d6' }],
    specs: {
      'Capacity': '2L',
      'Run Time': '12h',
      'Noise': '< 30dB',
      'Control': 'Dial'
    }
  },
  {
    id: 'nova-bedroom-12',
    name: 'DreamPanel Upholstered Headboard',
    category: 'Bedroom',
    price: 199.00,
    originalPrice: 249.00,
    discount: 20,
    rating: 4.6,
    reviewCount: 184,
    inStock: true,
    stockCount: 12,
    badge: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Luxuriously padded upholstered headboard with soft velvet finish and modern stitched panel details.',
    colors: [
      { name: 'Pebble Grey', hex: '#a8a7a9' }],
    specs: {
      'Material': 'Velvet',
      'Height': '110cm',
      'Fits': 'Queen / King',
      'Mounting': 'Wall Mount'
    }
  }
];

export const CATEGORIES = ['All', 'Audio', 'Tech', 'Wearables', 'Accessories', 'Kitchen', 'Bedroom', 'Living'];

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1.0 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 83.0 }
};
