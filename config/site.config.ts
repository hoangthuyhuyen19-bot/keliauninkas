/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Keliauninkas',

  description: 'UK city guides, travel pass comparisons and day trip ideas for visitors and expats — from Keliauninkas.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://keliauninkas.co.uk',

  contactEmail: 'info@keliauninkas.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'Travel Comparisons',
      slug: 'travel-comparisons',
      description: 'Routes, passes and booking options compared',
    },
    {
      id: 'category-2',
      name: 'City Guides',
      slug: 'city-guides',
      description: 'UK cities covered without the filler',
    },
    {
      id: 'category-3',
      name: 'Day Trips',
      slug: 'day-trips',
      description: 'Day trips that justify the early start',
    },
    {
      id: 'category-4',
      name: 'City Comparisons',
      slug: 'uk-city-comparisons',
      description: 'UK cities compared for a specific kind of trip',
    },
    {
      id: 'category-5',
      name: 'Scotland Guides',
      slug: 'scotland-guides',
      description: ' Highlands, cities and islands without the clichés',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
