import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { CloseButton } from './close-button';

const meta = preview.meta({ component: CloseButton, args: { label: '復習を終える', onClick: fn() } });

export const Default = meta.story({
  /** 押すと通知することを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '復習を終える' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});
