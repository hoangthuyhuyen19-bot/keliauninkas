/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Keliauninkas',

  description: 'UK city guides, travel pass comparisons and day trip ideas for visitors and expats — from Keliauninkas.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://keliauninkas.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'UK City Guides',
      slug: 'city-guides',
      description: 'UK City Guides articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Travel Comparisons',
      slug: 'travel-comparisons',
      description: 'Travel Comparisons articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Day Trips & Walks',
      slug: 'day-trips',
      description: 'Day Trips & Walks articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Scotland Guides',
      slug: 'scotland-guides',
      description: 'Scotland Guides articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Free Things To Do',
      slug: 'free-things-to-do',
      description: 'Free Things To Do articles and buying advice',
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
