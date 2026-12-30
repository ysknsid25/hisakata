import type { MetadataRoute } from 'next';
import { PATHS } from './_lib/paths';
import { SITE_URL } from './_lib/site';

/** robots.txt。noindex を読んでもらうため、どのパスも巡回を拒まない */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: PATHS.home },
    sitemap: new URL(PATHS.sitemap, SITE_URL).href,
  };
}
