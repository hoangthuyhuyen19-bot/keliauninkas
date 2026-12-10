/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["travel-comparison","comparison"],
    guides: ["city","guide","day-trips"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Your UK Travel Guide',
    heroFallbackDescription: 'City guides, pass comparisons and day trips across Britain.',
    heroCtaText: 'Explore',

    featuredEyebrow: 'Destination',
    featuredTitle: 'Featured Destinations',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Travel Comparisons',
    destinationsSubtitle: 'Railcards, passes and ways to travel, side by side',

    guidesEyebrow: 'Explore',
    guidesTitle: 'UK City Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Travel Posts',

    emptyStateTitle: 'Packing The Camera',
    emptyStateDescription: 'New UK guides are being scouted right now.',

    newsletterTitle: 'Explore Britain',
    newsletterDescription: 'City guides and trip ideas every week',
  },
};
