import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Countdown } from './countdown';

const meta = preview.meta({ component: Countdown, args: { onTimeUp: fn() } });

export const Default = meta.story({
  /** 10 秒から始まることを確かめる */
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('timer', { name: '残り10秒' })).toBeVisible();
    await expect(args.onTimeUp).not.toHaveBeenCalled();
  },
});

export const TimeUp = meta.story({
  args: { seconds: 1 },
  /** 0 秒になったら、1 回だけ通知することを確かめる */
  play: async ({ args, canvas }) => {
    await waitFor(() => expect(args.onTimeUp).toHaveBeenCalledOnce(), { timeout: 3000 });
    await expect(canvas.getByRole('timer', { name: '残り0秒' })).toBeVisible();
  },
});

export const WithoutHandler = meta.story({
  args: { seconds: 2, onTimeUp: undefined },
  /** 通知先がなくても、0 秒まで数えることを確かめる */
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByRole('timer', { name: '残り0秒' })).toBeVisible(), { timeout: 4000 });
  },
});
