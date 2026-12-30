import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { KarutaCard } from './karuta-card';

const meta = preview.meta({ component: KarutaCard });

export const KamiNoKu = meta.story({
  args: { phrases: ['ちはやぶる', '神代も聞かず', '竜田川'] },
  /** 読むだけの札で、押せないことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('竜田川')).toBeVisible();
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

export const ShimoNoKu = meta.story({
  args: { phrases: ['からくれなゐに', '水くくるとは'], onSelect: fn() },
  /** 札を押すと、選んだことを通知することを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /からくれなゐに/ }));
    await expect(args.onSelect).toHaveBeenCalledOnce();
  },
});
