import { expect, test } from 'vitest';
import { PATHS } from './_lib/paths';
import { SITE_URL } from './_lib/site';
import sitemap from './sitemap';

test('スタート画面だけを、本番の URL で載せる', () => {
  expect(sitemap()).toEqual([{ url: new URL(PATHS.home, SITE_URL).href }]);
});
