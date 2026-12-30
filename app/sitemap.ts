import type { MetadataRoute } from 'next';
import { PATHS } from './_lib/paths';
import { SITE_URL } from './_lib/site';

/** sitemap.xml。検索の結果に出す画面だけを載せる */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL(PATHS.home, SITE_URL).href }];
}
