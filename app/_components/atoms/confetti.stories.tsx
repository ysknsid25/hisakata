import { expect, spyOn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Confetti } from './confetti';

const meta = preview.meta({ component: Confetti });

export const Default = meta.story({
  /** 紙が降ることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('confetti').childElementCount).toBeGreaterThan(0);
  },
});

export const ReducedMotion = meta.story({
  /** 動きを減らす設定にしたことにする */
  beforeEach: () => {
    spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
  },
  /** 紙を 1 枚も出さないことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('confetti').childElementCount).toBe(0);
  },
});
