import type { MetadataRoute } from 'next';
import { PATHS, poemPath } from './_lib/paths';
import poems from './_lib/poems.json';
import { SITE_URL } from './_lib/site';

/** sitemap.xml。検索の結果に出す画面だけを載せる */
export default function sitemap(): MetadataRoute.Sitemap {
  return [PATHS.home, PATHS.poems, PATHS.kimariji, PATHS.spectate, ...poems.map(({ number }) => poemPath(number))].map(path => ({ url: new URL(path, SITE_URL).href }));
}
