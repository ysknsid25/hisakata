import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { AppIcon } from './app-icon';

const meta = preview.meta({ component: AppIcon });

export const Default = meta.story({
  /** 名前の付いた画像として読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'HISAKATA' })).toBeVisible();
  },
});

export const Large = Default.extend({ args: { className: 'size-40' } });
