import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { KarutaCard } from './karuta-card';

const meta = preview.meta({ component: KarutaCard });

export const KamiNoKu = meta.story({
  args: { phrases: ['ちはやぶる', '神代もきかず', '竜田川'], readings: ['ちはやぶる', 'かみよもきかず', 'たつたがは'] },
  /** 漢字にふりがなが付き、読むだけの札は押せないことを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('竜田川')).toBeVisible();
    await expect(canvas.getByText('たつたがは')).toBeVisible();
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

export const ShimoNoKu = meta.story({
  args: { phrases: ['からくれなゐに', '水くくるとは'], readings: ['からくれなゐに', 'みづくくるとは'], onSelect: fn() },
  /** 札を押すと、選んだことを通知することを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /からくれなゐに/ }));
    await expect(args.onSelect).toHaveBeenCalledOnce();
  },
});
