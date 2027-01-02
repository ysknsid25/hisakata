import { expect, test } from 'vitest';
import { PATHS, poemPath } from './_lib/paths';
import poems from './_lib/poems.json';
import { SITE_URL } from './_lib/site';
import sitemap from './sitemap';

test('スタート画面と一覧と決まり字一覧と観戦モードと各首を、本番の URL で載せる', () => {
  expect(sitemap()).toEqual([PATHS.home, PATHS.poems, PATHS.kimariji, PATHS.spectate, ...poems.map(({ number }) => poemPath(number))].map(path => ({ url: new URL(path, SITE_URL).href })));
});
