import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS, poemPath } from '../../_lib/paths';
import poems from '../../_lib/poems.json';
import { POEMS_TITLE } from '../../_lib/site';
import { PoemDetailScreen } from './poem-detail-screen';

const meta = preview.meta({ component: PoemDetailScreen, parameters: { layout: 'fullscreen' }, args: { poem: poems[16]! } });

export const Middle = meta.story({
  /** 前後の歌と、一覧へのリンクを確かめる */
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('link', { name: '前の歌' })).toHaveAttribute('href', poemPath(args.poem.number - 1));
    await expect(canvas.getByRole('link', { name: '次の歌' })).toHaveAttribute('href', poemPath(args.poem.number + 1));
    await expect(canvas.getByRole('link', { name: POEMS_TITLE })).toHaveAttribute('href', PATHS.poems);
  },
});

export const First = meta.story({
  args: { poem: poems[0]! },
  /** 前の歌はない */
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: '前の歌' })).toBeNull();
  },
});

export const Last = meta.story({
  args: { poem: poems.at(-1)! },
  /** 次の歌はない */
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: '次の歌' })).toBeNull();
  },
});
