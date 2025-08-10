export type MallorcaDataProp = {
  destination: string;
  overview: {
    summary: string;
    travelPeriod: string;
    travelCompanions: string;
    weather: string;
    image: string;
  };
  hotel: {
    activities?: any;
    name: string;
    location: string;
    rating: number;
    description: string;
    highlights: string[];
    personalNote: string;
    image: string;
  };
  activities: {
    natureAndWater: {
      title: string;
      location?: string;
      experience: string;
      image: string;
    }[];
    cultureAndSightseeing: {
      title: string;
      location?: string;
      experience: string;
      image: string;
    }[];
    foodAndDining: {
      title: string;
      experience: string;
      image: string;
    }[];
    nightlifeAndSocial: {
      title: string;
      locations?: string[];
      experience: string;
      image: string;
    }[];
  };
  favoriteMoments: {
    moment: string;
    image: string;
  }[];
  tipsForFutureTravelers: {
    tip: string;
    image: string;
  }[];
  spanishFoods: {
    name: string 
    description: string 
    price: number 
    image: string
  }[]
};



const mallorcaData:MallorcaDataProp[] = [{
  destination: "Mallorca, Spain",
  overview: {
    summary:
      "Mallorca, the crown jewel of Spain’s Balearic Islands, offered a once-in-a-lifetime vacation experience. From vibrant nightlife and rich Mediterranean culture to tranquil beaches and mouth-watering cuisine, every moment was packed with adventure, relaxation, and unforgettable memories.",
    travelPeriod: "July 2nd - July 9th, 2025",
    travelCompanions: "Solo trip with new friends met along the way",
    weather:
      "Sunny every single day, averaging 29°C (84°F) — perfect beach and party weather.",
    image: "https://example.com/images/mallorca-overview.jpg",
  },

  hotel: {
    name: "Cook’s Club Palma Beach",
    location: "Playa de Palma, Mallorca",
    rating: 4.5,
    description:
      "Cook’s Club Palma Beach was my home during the stay — a stylish adults-only hotel with a modern, Instagram-worthy aesthetic. With chill poolside beats, delicious food stations, handcrafted cocktails, and an eclectic crowd of travelers, it felt like a mix of boutique luxury and social club energy.",
    highlights: [
      "Large designer swimming pool with DJs spinning day and night",
      "Modern minimalist rooms with balconies",
      "Poolside beds and hammocks for ultimate relaxation",
      "Open bar with signature sangria and mojitos",
      "Restaurant offering Mediterranean fusion dishes",
    ],
    personalNote:
      "The vibe was youthful and energetic. Made some amazing friends just lounging at the pool bar.",
    image: "https://example.com/images/cooks-club-palmanova.jpg",
  },

  activities: {
    natureAndWater: [
      {
        title: "Blue Water Swimming",
        location: "Cala Mondragó & Es Trenc Beach",
        experience:
          "The water was unbelievably clear — like swimming in a sapphire mirror. I snorkeled near rocky outcrops and floated in warm, gentle waves. Every beach had its own character, but all had the iconic soft white sand.",
        image: "https://example.com/images/cala-mondrago-es-trenc.jpg",
      },
      {
        title: "Hotel Pool Days",
        experience:
          "I spent entire afternoons at the Cook’s Club pool. The DJs kept the mood upbeat, while the cocktails and poolside snacks kept flowing. It felt like an all-day beach party without leaving the hotel.",
        image: "https://example.com/images/hotel-pool.jpg",
      },
      {
        title: "Boat Cruise to See Dolphins",
        location: "Departure from Port d'Alcúdia",
        experience:
          "Set sail early morning and watched dolphins leap alongside the boat as the sun rose. It was magical — the kind of peaceful awe you never forget. The cruise also included stops for cliff diving and snorkeling.",
        image: "https://example.com/images/boat-dolphins.jpg",
      },
    ],

    cultureAndSightseeing: [
      {
        title: "Palma Cathedral – La Seu",
        location: "Palma de Mallorca",
        experience:
          "An architectural wonder — standing tall right by the sea. The stained-glass rose window lit up the entire interior. I spent almost two hours inside, admiring its history and detail.",
        image: "https://example.com/images/la-seu-cathedral.jpg",
      },
      {
        title: "Museu Fundación Juan March",
        experience:
          "Discovered a beautiful collection of Spanish modern art tucked away in a historic mansion. I was impressed by works from Miró, Dalí, and Picasso.",
        image: "https://example.com/images/fundacion-juan-march.jpg",
      },
      {
        title: "Old Town Walking Tour",
        experience:
          "Wandered the maze-like cobbled streets of Palma’s old town, popping into artisan shops, tiny cafés, and hidden courtyards. The air smelled of orange blossoms and coffee.",
        image: "https://example.com/images/palma-old-town.jpg",
      },
    ],

    foodAndDining: [
      {
        title: "Daily Spanish Feasts",
        experience:
          "Every day was a culinary adventure. I had paella by the beach, patatas bravas in tiny bars, churros dipped in hot chocolate, seafood tapas, and jamón ibérico. I even tried Mallorcan specialties like sobrasada and ensaïmada.",
        image: "https://example.com/images/spanish-food.jpg",
      },
      {
        title: "Cook’s Club Restaurant",
        experience:
          "Their custom food station let me build Mediterranean bowls with grilled chicken, hummus, couscous, and fresh veggies. Perfect post-pool nourishment.",
        image: "https://example.com/images/cooks-club-restaurant.jpg",
      },
    ],

    nightlifeAndSocial: [
      {
        title: "Nightly Parties",
        locations: ["Cook’s Club Poolside", "BCM Planet Dance", "Magaluf Beach Clubs"],
        experience:
          "Every night was a new scene — DJs, live music, neon lights, and dancing until sunrise. I even went to a full-moon beach party one night with fire dancers!",
        image: "https://example.com/images/magaluf-nightlife.jpg",
      },
      {
        title: "Sunset Cocktails",
        experience:
          "Watched the sunset from rooftop bars with mojitos in hand and chill Spanish guitar music in the background. One night, I met a group of locals who invited me to an underground club in Palma.",
        image: "https://example.com/images/sunset-bar.jpg",
      },
    ],
  },

  favoriteMoments: [
    {
      moment: "Seeing dolphins jumping right beside our boat",
      image: "https://example.com/images/dolphins.jpg",
    },
    {
      moment: "Swimming in the insanely blue waters of Cala Varques",
      image: "https://example.com/images/cala-varques.jpg",
    },
    {
      moment: "Dancing barefoot at a beach party under the stars",
      image: "https://example.com/images/beach-party.jpg",
    },
    {
      moment: "Sipping sangria in a hammock with pool beats in the background",
      image: "https://example.com/images/sangria-hammock.jpg",
    },
    {
      moment: "Exploring a 13th-century church that felt like stepping into history",
      image: "https://example.com/images/old-church.jpg",
    },
    {
      moment: "Having fresh seafood grilled right on the beach",
      image: "https://example.com/images/beach-seafood.jpg",
    },
  ],

  spanishFoods: [
  {
    "name": "Paella Valenciana",
    "description": "A traditional rice dish from Valencia made with rabbit, chicken, green beans, and sometimes snails, seasoned with saffron.",
    "price": 18.99,
    "image": "./paella.jpg"
  },
  {
    "name": "Patatas Bravas",
    "description": "Crispy fried potatoes served with a spicy tomato-based sauce or aioli.",
    "price": 6.50,
    "image": "./patatas.jpg"
  },
  {
    "name": "Gazpacho",
    "description": "A refreshing cold soup made with tomatoes, cucumbers, peppers, and garlic, typical of Andalusia.",
    "price": 5.95,
    "image": "./gazpacho.jpg"
  },
  {
    "name": "Pimientos de Padrón",
    "description": "Small green peppers fried in olive oil and sprinkled with sea salt, some spicy, most mild.",
    "price": 7.00,
    "image": "./pimientos.jpg"
  },
  {
    "name": "Fideuà",
    "description": "A seafood dish similar to paella but made with short noodles instead of rice, typically includes squid and shellfish.",
    "price": 17.50,
    "image": "./fideua.jpg"
  },
  {
    "name": "Jamón",
    "description": "Cured Spanish ham, often served thinly sliced as a tapa, with varieties such as Jamón Serrano and Jamón Ibérico.",
    "price": 12.00,
    "image": "./jamon.jpg"
  },
  {
    "name": "Tortilla Española",
    "description": "A classic Spanish omelet made with eggs, potatoes, and onions, served warm or cold.",
    "price": 8.75,
    "image": "./tortilla.jpg"
  },
  {
    "name": "Churros",
    "description": "Fried dough pastries served with thick hot chocolate for dipping, popular for breakfast or dessert.",
    "price": 4.25,
    "image": "./churros.jpg"
  }
]
,

  tipsForFutureTravelers: [
    {
      tip: "Rent a scooter to explore remote beaches and mountain roads",
      image: "https://example.com/images/mallorca-scooter.jpg",
    },
    {
      tip: "Pack reef-safe sunscreen — the sun is strong!",
      image: "https://example.com/images/reef-safe-sunscreen.jpg",
    },
    {
      tip: "Always carry cash for local markets and cafés",
      image: "https://example.com/images/local-market.jpg",
    },
    {
      tip: "Try local food beyond tourist menus — ask what the chef recommends",
      image: "https://example.com/images/chef-recommendation.jpg",
    },
    {
      tip: "Go early to beaches like Es Trenc to beat the crowds",
      image: "https://example.com/images/es-trenc-morning.jpg",
    },
    {
      tip: "The best parties sometimes happen mid-week, not just weekends",
      image: "https://example.com/images/midweek-party.jpg",
    },
  ],
}
];

export default mallorcaData;
