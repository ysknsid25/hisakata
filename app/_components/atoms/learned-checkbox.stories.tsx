import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { LEARNED_HINT } from '../../_lib/site';
import { LearnedCheckbox } from './learned-checkbox';

const meta = preview.meta({ component: LearnedCheckbox, args: { number: 17, checked: false, onChange: fn() } });
/** どの歌の印かが分かる名前 */
const NAME = { name: '17番を覚えた' };

export const Unchecked = meta.story({
  /** 合わせると説明が出て、押すと付けることを通知する */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('checkbox', NAME));
    await expect(canvas.getByRole('tooltip')).toHaveTextContent(LEARNED_HINT);
    await userEvent.click(canvas.getByRole('checkbox', NAME));
    await expect(args.onChange).toHaveBeenCalledWith(true);
  },
});

export const Checked = meta.story({
  args: { checked: true },
  /** 付いていることを示す */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', NAME)).toBeChecked();
  },
});

export const Loading = meta.story({
  args: { disabled: true },
  /** 読み込むまで押せない */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', NAME)).toBeDisabled();
  },
});

export const Saving = meta.story({
  args: { busy: true },
  /** 保存中は、押しても通知しない */
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', NAME));
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});
