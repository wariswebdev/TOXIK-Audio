/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, FAQItem, SocialPost } from './types';

export const products: Product[] = [
  {
    id: 'venom-x',
    name: 'TOXIK Venom-X Wireless',
    price: 249.99,
    category: 'over-ear',
    description: 'Deafen the Silence. Over-Ear active hybrid ANC with high-conductivity gel cushions.',
    longDescription: 'Engineered for audio purists with an attitude. The TOXIK Venom-X delivers custom-tuned untamed bass and surgical mid-range clarity through 45mm beryllium-coated dynamic drivers. Built with our signature fractured lattice architecture and cryo-infused cooling gel cushions, it guarantees zero heat buildup and zero listener fatigue for hours of continuous sub-bass outbreak.',
    images: {
      lime: [
        '/src/assets/images/venom_x_hero_1780569179393.png',
        '/src/assets/images/venom_x_obsidian_1780569197963.png',
        '/src/assets/images/venom_x_unboxing_1780569219466.png'
      ],
      stealth: [
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=85',
        '/src/assets/images/venom_x_obsidian_1780569197963.png',
        '/src/assets/images/venom_x_unboxing_1780569219466.png'
      ]
    },
    features: [
      'Bio-Hazard Hybrid ANC (blocks up to 40dB ambient drones)',
      '60-Hour Outbreak Battery (fast-charge 10 min for 8 hours)',
      'Cryo-infused Liquid-Cooling Gel Ear Cushions',
      'Fractured Lattice Ear-housing for controlled porting',
      'Dual-mic beamforming filters out cross-chatter'
    ],
    specs: [
      'Venom-X Wireless Over-Ear Headphones',
      'Hazard-striped 3.5mm premium audio cable',
      'Braided neon green 1.2m USB-C charging cable',
      'Rugged biohazard-style molded hardshell travel capsule case',
      'Exclusive TOXIK Audio member authentication card',
      'Heavy-weight sticker pack'
    ]
  },
  {
    id: 'mutagen-buds',
    name: 'TOXIK Mutagen Buds',
    price: 129.99,
    category: 'earbuds',
    description: 'True Wireless bio-dome passive seals. Zero-latency tactical audio stream.',
    longDescription: 'Compact size, nuclear delivery. The TOXIK Mutagen Buds boast 10mm graphene-dome microtransducers wrapped in visual stealth. Designed to integrate directly with your daily setup, they incorporate high-speed multi-receiver streaming to ensure zero perception delay.',
    images: {
      lime: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=85'
      ],
      stealth: [
        'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=85'
      ]
    },
    features: [
      'Low latency stream under 32ms',
      'Active water-repellent shell with sweat defense',
      '9-hour battery life with 30-hour charging capsule',
      'Custom EQ modes customizable on the fly'
    ],
    specs: [
      'TOXIK Mutagen Buds (L/R)',
      'Charging pocket capsule',
      'S, M, L silicon containment sleeves',
      'USB-C braided charging line'
    ]
  },
  {
    id: 'apparel-shell',
    name: 'TOXIK Hazmat Tech-Shell',
    price: 199.99,
    category: 'apparel',
    description: 'Weatherproof outer garment printed with reflective neon warning iconography.',
    longDescription: 'Wrap yourself in structural safety. The Hazmat Tech-Shell features industrial elements, adjustable harness cords, and multiple cargo slots to securely store audio cables, pocket earbuds, and power reserves under high-moisture outdoor scenarios.',
    images: {
      lime: [
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=85'
      ],
      stealth: [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=85'
      ]
    },
    features: [
      'Reinforced rip-stop waterproof outer skin',
      'Concealed magnetic utility containment rings',
      'Dual tactical cord tension locks',
      'Premium dark slate visual tone with radiant contrast panels'
    ],
    specs: [
      'Hazmat Technical Utility Outer Coat',
      'Detachable tactical hood shroud',
      'Carabiner clip'
    ]
  },
  {
    id: 'braided-cable',
    name: 'TOXIK Braided Cable V2',
    price: 19.99,
    category: 'accessories',
    description: 'High-speed braided hazard charging and analog transport line.',
    longDescription: 'High-conductivity pure copper wiring wrapped in radioactive lime insulation. Engineered with flexible strain-relieving collar cuffs and premium metal housing to bypass RF noise.',
    images: {
      lime: [
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=85'
      ],
      stealth: [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=85'
      ]
    },
    features: [
      'Reinforced braided double-braid nylon sheath',
      'Radiation neon yellow dye highlights',
      'Support up to 100W power flow and 10Gbps signal stream'
    ],
    specs: [
      'Braided Cable V2 USB-C to USB-C',
      'Interchangeable 3.5mm stereo module adapter'
    ]
  }
];

export const faqs: FAQItem[] = [
  {
    category: 'general',
    question: 'What is Bio-Hazard ANC and how does it block 40dB?',
    answer: 'Bio-Hazard ANC utilizes high-frequency external microphones to sample ambient structural drone and noise. Our proprietary inversion processor emits an anti-signal phase that cancels out up to 40dB of low and mid-frequency sound, isolating you entirely.'
  },
  {
    category: 'general',
    question: 'How does the Liquid-Cooling Cryo-Gel cushion feel?',
    answer: 'Unlike standard synthetic leather cups that trap skin heat, our earcups are filled with a cryo-infused fluid gel layer linked into custom open-lattice vents. It maintains a constant physical barrier temperature below typical skin heat, preventing moisture and hot ears.'
  },
  {
    category: 'warranty',
    question: 'Do all TOXIK products include a brand guarantee?',
    answer: 'Yes. Every unit includes an authentic, heavy-gauge plastic membership card printed with a unique NFC authentication trace. This unlocks our 2-Year Hazardous Defect Warranty and secures immediate priority line access.'
  },
  {
    category: 'firmware',
    question: 'How do I download and flash the latest sound presets?',
    answer: 'Simply connect your Venom-X or Mutagen audio device to your notebook via the included braided radioactive USB-C line. Launch the TOXIK terminal client to immediately scan and inject raw bass presets or filter out active high frequencies.'
  },
  {
    category: 'firmware',
    question: 'Does the headset support simultaneous spatial audio pairing?',
    answer: 'Yes. The Venom-X utilizes dual-receiver digital streaming. You can bind to your handheld stream and desktop setup simultaneously, enabling swift, low-latency cross-over in under 5 milliseconds.'
  }
];

export const socialPosts: SocialPost[] = [
  {
    id: 'post-1',
    username: 'ryker.cyber',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    caption: 'Toxicity level at 100. Toxic Venom-X survived the front row of the underground sector. Bass response is ridiculous. #TOXIKAudio',
    likes: 1243
  },
  {
    id: 'post-2',
    username: 'vixen_synth',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    caption: 'Cryo-cooling gel earcups are a lifesaver for 10-hour live sets in hot warehouses. ANC on, noise off. #TOXIKAudio #CryoGel',
    likes: 852
  },
  {
    id: 'post-3',
    username: 'acid.glitch',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    caption: 'Deafen the silence with active hazard response overlays. The unboxing container is pure cyber gold. #VenomX',
    likes: 2105
  },
  {
    id: 'post-4',
    username: 'mordecai_noise',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80',
    caption: 'Week-long battery is NOT a joke. Only charged it once since getting it from the sector. Radioactive lime on point. #TOXIK',
    likes: 671
  }
];
