import { describe, expect, it } from 'vitest';
import { shareLinks } from './share';
import { SITE_URL } from './site';

const MESSAGE = '#HISAKATA で 10問中8問正解だったよ！みんなもかるたを覚えよう！';

describe('結果を自慢するリンク', () => {
  it('X は、文章とアプリの URL を入れた投稿画面を開く', () => {
    const url = new URL(shareLinks(8, 10).x);
    expect(url.origin + url.pathname).toBe('https://x.com/intent/post');
    expect(url.searchParams.get('text')).toBe(MESSAGE);
    expect(url.searchParams.get('url')).toBe(SITE_URL.href);
  });

  it('Bluesky は、URL も本文に入れる', () => {
    const url = new URL(shareLinks(8, 10).bluesky);
    expect(url.origin + url.pathname).toBe('https://bsky.app/intent/compose');
    expect(url.searchParams.get('text')).toBe(`${MESSAGE} ${SITE_URL.href}`);
  });
});
