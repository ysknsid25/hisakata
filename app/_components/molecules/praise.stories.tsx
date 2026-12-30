import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Praise } from './praise';

const meta = preview.meta({ component: Praise, args: { total: 10 } });

export const Great = meta.story({
  args: { correct: 8 },
  /** 8 割以上は「すごい！」 */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('10問中8問正解')).toBeVisible();
    await expect(canvas.getByText('すごい！')).toBeVisible();
  },
});

export const Good = meta.story({
  args: { correct: 5 },
  /** 5 割以上は「あとすこし！」 */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('あとすこし！')).toBeVisible();
  },
});

export const KeepGoing = meta.story({
  args: { correct: 4 },
  /** 5 割未満は「もう少し頑張ろう」 */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('もう少し頑張ろう')).toBeVisible();
  },
});
