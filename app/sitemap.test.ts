import { expect, test } from 'vitest';
import { PATHS } from './_lib/paths';
import { SITE_URL } from './_lib/site';
import sitemap from './sitemap';

test('スタート画面と一覧を、本番の URL で載せる', () => {
  expect(sitemap()).toEqual([PATHS.home, PATHS.poems].map(path => ({ url: new URL(path, SITE_URL).href })));
});
