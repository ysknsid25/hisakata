import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import { POEMS_TITLE } from '../../_lib/site';
import { PoemListScreen } from './poem-list-screen';

const meta = preview.meta({ component: PoemListScreen, parameters: { layout: 'fullscreen' } });

export const Default = meta.story({
  /** 見出しと、すべての歌が出ることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: POEMS_TITLE })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(poems.length);
  },
});

export const Mobile = Default.extend({ globals: { viewport: { value: 'mobile1' } } });
