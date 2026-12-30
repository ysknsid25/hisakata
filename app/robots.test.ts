import { expect, test } from 'vitest';
import { PATHS } from './_lib/paths';
import { SITE_URL } from './_lib/site';
import robots from './robots';

test('どのパスも拒まず、sitemap を本番の URL で案内する', () => {
  expect(robots()).toEqual({
    rules: { userAgent: '*', allow: PATHS.home },
    sitemap: new URL(PATHS.sitemap, SITE_URL).href,
  });
});
