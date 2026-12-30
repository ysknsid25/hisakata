import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { RubyText } from './ruby-text';

const meta = preview.meta({ component: RubyText });

export const WithKana = meta.story({
  args: { text: '秋の田の', kana: 'あきのたの' },
  /** 漢字にふりがなが付くことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('あき')).toBeVisible();
    await expect(canvas.getByText('た')).toBeVisible();
  },
});

export const WithoutKana = meta.story({
  args: { text: '秋の田の' },
  /** 読みがなければ、そのまま出すことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('秋の田の')).toBeVisible();
  },
});
