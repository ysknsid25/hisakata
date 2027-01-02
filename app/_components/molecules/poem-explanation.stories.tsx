import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import { PoemExplanation } from './poem-explanation';

const meta = preview.meta({
  component: PoemExplanation,
  /** 本物のデータの 17 番を使う。決まり字は、この部品では出さない */
  args: { ...poems[16]!, kimariji: undefined },
});

export const Default = meta.story({
  /** 番号・よみ人・両方の句と、現代語訳・解説が見出し付きで読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: /17番.*在原業平朝臣/ })).toBeVisible();
    await expect(canvas.getByText('竜田川')).toBeVisible();
    await expect(canvas.getByText('みづ')).toBeVisible();
    await expect(canvas.getByRole('heading', { name: '現代語訳' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: '解説' })).toBeVisible();
  },
});
