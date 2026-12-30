import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { RetryButton } from './retry-button';

const meta = preview.meta({ component: RetryButton, args: { onClick: fn() } });

export const Default = meta.story({
  /** 押すと通知することを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'もう一度' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});
