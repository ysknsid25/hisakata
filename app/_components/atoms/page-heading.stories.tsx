import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PageHeading } from './page-heading';

const meta = preview.meta({ component: PageHeading, args: { children: '百人一首を覚えよう' } });

export const Default = meta.story({
  /** 見出しとして読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: '百人一首を覚えよう' })).toBeVisible();
  },
});
