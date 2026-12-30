import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Pager } from './pager';

const meta = preview.meta({ component: Pager });

export const Middle = meta.story({
  args: { onPrevious: fn(), onNext: fn() },
  /** 前後の両方に移れることを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '前の歌' }));
    await userEvent.click(canvas.getByRole('button', { name: '次の歌' }));
    await expect(args.onPrevious).toHaveBeenCalledOnce();
    await expect(args.onNext).toHaveBeenCalledOnce();
  },
});

export const First = meta.story({
  args: { onNext: fn() },
  /** 最初の歌では、前に戻れないことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '前の歌' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: '次の歌' })).toBeEnabled();
  },
});

export const Last = meta.story({
  args: { onPrevious: fn() },
  /** 最後の歌では、次に進めないことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '次の歌' })).toBeDisabled();
  },
});
