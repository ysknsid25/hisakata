import { expect } from 'storybook/test';
import preview from '../.storybook/preview';
import NotFound from './not-found';

const meta = preview.meta({ component: NotFound });

export const Default = meta.story({
  /** ページがないことを伝えることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'ページが見つかりません' })).toBeVisible();
  },
});
