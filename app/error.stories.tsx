import { expect, fn } from 'storybook/test';
import preview from '../.storybook/preview';
import ErrorPage from './error';

const meta = preview.meta({ component: ErrorPage, args: { retry: fn() } });

export const Default = meta.story({
  /** 再試行のボタンで、やり直せることを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'もう一度' }));
    await expect(args.retry).toHaveBeenCalledOnce();
  },
});
