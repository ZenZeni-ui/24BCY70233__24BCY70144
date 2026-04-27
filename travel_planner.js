const DESTINATION_DATA = {
  Paris: {
    attractions: [
      'Eiffel Tower visit',
      'Louvre Museum tour',
      'Seine river cruise',
      'Montmartre walking tour',
      'Latin Quarter café stop',
      'Palace of Versailles day trip',
    ],
    transport: 'Metro, walking, taxi',
    weather_hint: 'Mild spring/fall weather, pack layers.',
  },
  Tokyo: {
    attractions: [
      'Shinjuku night walk',
      'Senso-ji temple visit',
      'Tsukiji market tasting',
      'Shibuya crossing experience',
      'Meiji Shrine nature walk',
      'Day trip to Mount Fuji area',
    ],
    transport: 'Train, metro, walking',
    weather_hint: 'Seasonal weather, bring a light jacket.',
  },
  'New York': {
    attractions: [
      'Central Park stroll',
      'Museum of Modern Art visit',
      'Broadway show night',
      'Statue of Liberty ferry',
      'High Line and Chelsea Market',
      'Times Square evening tour',
    ],
    transport: 'Subway, rideshare, walking',
    weather_hint: 'City weather, comfortable shoes required.',
  },
  Bali: {
    attractions: [
      'Ubud rice terraces',
      'Tanah Lot sunset temple',
      'Beach day in Seminyak',
      'Waterfall adventure',
      'Balinese spa and yoga',
      'Local market and cooking class',
    ],
    transport: 'Scooter, private driver, walking',
    weather_hint: 'Tropical climate, pack sunscreen.',
  },
  Rome: {
    attractions: [
      'Colosseum and Roman Forum',
      'Vatican Museums and St. Peter\'s Basilica',
      'Trevi Fountain and Pantheon',
      'Trastevere evening food tour',
      'Villa Borghese garden walk',
      'Gelato tasting in Piazza Navona',
    ],
    transport: 'Walking, tram, taxi',
    weather_hint: 'Mediterranean weather, bring layers.',
  },
  London: {
    attractions: [
      'British Museum and Covent Garden',
      'Tower of London and Tower Bridge',
      'Westminster Abbey and Big Ben',
      'Camden Market and canal stroll',
      'Thames river cruise',
      'Afternoon tea and Hyde Park',
    ],
    transport: 'Tube, bus, walking',
    weather_hint: 'Unpredictable weather, raincoat advised.',
  },
};

const STYLE_BUDGET = {
  Luxury: 350,
  Comfort: 200,
  Budget: 110,
};

const PACING = {
  Relaxed: 2,
  Balanced: 3,
  Active: 4,
};

const PACKING_BASE = [
  'passport and travel documents',
  'comfortable walking shoes',
  'portable charger',
  'weather-appropriate jacket',
  'personal care items',
];

const STYLE_PACKING = {
  Luxury: ['evening wear for dining', 'travel wallet', 'premium skincare'],
  Comfort: ['smart casual outfits', 'light daypack', 'reusable water bottle'],
  Budget: ['compact luggage', 'extra phone battery', 'budget-friendly toiletries'],
};

const ACTIVITY_SIGNATURES = {
  Culture: ['local museum tour', 'heritage neighborhood walk', 'architecture discovery'],
  Adventure: ['active excursion', 'outdoor adventure', 'guided exploration'],
  Food: ['culinary tasting', 'food market visit', 'dining experience'],
  Nature: ['scenic landscape visit', 'garden walk', 'natural viewpoint'],
  Shopping: ['local shopping spree', 'market browsing', 'boutique discovery'],
};

function parseDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function dateDiffInDays(start, end) {
  const oneDay = 1000 * 60 * 60 * 24;
  const diff = Math.floor((end - start) / oneDay) + 1;
  return Math.max(1, diff);
}

function buildPackingList(destination, style, interests) {
  const packing = [...PACKING_BASE, ...(STYLE_PACKING[style] || [])];
  const destinationNote = DESTINATION_DATA[destination]?.weather_hint;
  if (destinationNote) packing.push(destinationNote);

  if (interests.includes('Adventure')) {
    packing.push('waterproof jacket or rain poncho');
    packing.push('strong walking shoes');
  }
  if (interests.includes('Food')) {
    packing.push('snacks for day trips');
  }
  if (interests.includes('Nature')) {
    packing.push('binoculars or camera');
  }

  return [...new Set(packing)];
}

function chooseAccommodation(destination, style, budget) {
  const base = STYLE_BUDGET[style] || 200;
  let category = 'Comfort hotel';
  let description = 'A well-reviewed hotel with modern amenities.';

  if (style === 'Luxury') {
    category = 'Luxury hotel or boutique resort';
    description = 'A premium stay with upscale amenities and excellent service.';
  } else if (style === 'Budget') {
    category = 'Budget-friendly hotel or guesthouse';
    description = 'A clean, comfortable place with friendly service and good value.';
  }

  if (budget < base) {
    category = 'Value accommodation with smart savings';
    description = 'A cost-conscious stay optimized for budget travelers.';
  }

  return {
    category,
    description,
    average_cost: Math.min(budget, base),
  };
}

function chooseTransport(destination, style) {
  const transport = DESTINATION_DATA[destination]?.transport || 'local transit and walking';
  if (style === 'Luxury') return `${transport}, private transfers when possible`;
  if (style === 'Budget') return `${transport}, public transit and walking`;
  return transport;
}

function chooseAttractions(destination, interests, dayCount, pace) {
  const data = DESTINATION_DATA[destination] || {};
  const baseAttractions = data.attractions || [];
  const chosen = [];

  const interestInclusions = interests.flatMap((interest) => ACTIVITY_SIGNATURES[interest] || []);
  const uniqueInterests = [...new Set(interestInclusions)];

  for (let i = 0; i < baseAttractions.length && chosen.length < dayCount * 2; i += 1) {
    chosen.push(baseAttractions[i]);
  }

  chosen.push(...uniqueInterests.slice(0, dayCount));

  while (chosen.length < dayCount * 2) {
    chosen.push(baseAttractions[chosen.length % baseAttractions.length] || 'Free exploration time');
  }

  return chosen.slice(0, dayCount * 2);
}

function layoutDailyPlan(attractions, dayCount, pace) {
  return Array.from({ length: dayCount }, (_, dayIndex) => {
    const itemsForDay = attractions.slice(dayIndex * 2, dayIndex * 2 + 2);
    const focus = pace === 'Relaxed'
      ? 'Relaxed morning and afternoon with a standout evening event.'
      : pace === 'Balanced'
        ? 'Full-day experience with well-balanced activities.'
        : 'Active schedule with adventurous highlights.';

    return {
      title: `Day ${dayIndex + 1}`,
      morning: itemsForDay[0] || 'Explore the local neighborhood',
      afternoon: itemsForDay[1] || 'Free time for sightseeing or rest',
      evening: 'Dinner at a recommended local restaurant and optional stroll',
      focus,
      suggestions: [
        'Check tickets and opening hours before you go',
        'Keep a flexible window for rest or spontaneous discoveries',
      ],
    };
  });
}

function optimizeBudget(totalBudget, dayCount, travelStyle) {
  const days = dayCount || 1;
  const dailyTarget = totalBudget / days;
  const recommended = STYLE_BUDGET[travelStyle] || 200;
  const advice = [];

  if (dailyTarget < recommended) {
    advice.push(`Your budget is tight for a ${travelStyle} trip. Prioritize experiences and save on transport or meals.`);
  } else {
    advice.push(`Your budget aligns well with a ${travelStyle} travel style.`);
  }
  advice.push('Book key attractions in advance and compare local transport options.');
  advice.push('Leave a small contingency fund for unexpected expenses.');

  return {
    daily_target: Number(dailyTarget.toFixed(2)),
    recommended_per_day: recommended,
    advice,
  };
}

function generateItinerary(formData) {
  const name = (formData.name || 'Traveler').trim() || 'Traveler';
  const destination = formData.destination || 'Paris';
  const startDate = parseDate(formData.start_date);
  const endDate = parseDate(formData.end_date);
  const budget = Math.max(100, Number(formData.budget) || 150);
  const style = formData.style || 'Comfort';
  const interests = Array.isArray(formData.interests)
    ? formData.interests.filter((item) => item)
    : formData.interests ? [formData.interests] : [];
  const pace = formData.pace || 'Balanced';

  const safeStart = startDate || new Date();
  const safeEnd = endDate && endDate >= safeStart ? endDate : safeStart;
  const dayCount = dateDiffInDays(safeStart, safeEnd);

  const attractions = chooseAttractions(destination, interests, dayCount, pace);
  const dailyPlan = layoutDailyPlan(attractions, dayCount, pace);
  const accommodation = chooseAccommodation(destination, style, budget);
  const transport = chooseTransport(destination, style);
  const packingList = buildPackingList(destination, style, interests);
  const budgetPlan = optimizeBudget(budget, dayCount, style);

  const summary = `Hi ${name}, your ${dayCount}-day travel plan to ${destination} includes tailored activities, a ${accommodation.category}, and optimized spending guidance for your ${style.toLowerCase()} journey.`;

  return {
    name,
    destination,
    start_date: safeStart.toISOString().slice(0, 10),
    end_date: safeEnd.toISOString().slice(0, 10),
    day_count: dayCount,
    style,
    interests,
    pace,
    budget,
    accommodation,
    transport,
    packing_list: packingList,
    daily_plan: dailyPlan,
    budget_plan: budgetPlan,
    summary,
    destination_hint: DESTINATION_DATA[destination]?.weather_hint || 'Pack smart for local weather.',
  };
}

module.exports = { generateItinerary };
