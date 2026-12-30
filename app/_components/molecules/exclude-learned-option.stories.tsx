import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { EXCLUDE_LEARNED_HINT, EXCLUDE_LEARNED_LABEL } from '../../_lib/site';
import { ExcludeLearnedOption } from './exclude-learned-option';

const meta = preview.meta({ component: ExcludeLearnedOption, args: { onChange: fn() } });

export const Default = meta.story({
  /** 最初は除かず、押すと通知する */
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: EXCLUDE_LEARNED_LABEL });
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(args.onChange).toHaveBeenCalledWith(true);
  },
});

export const Hint = meta.story({
  /** i のアイコンを押すと説明が出て、外を押すと閉じる */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: `${EXCLUDE_LEARNED_LABEL}の説明` }));
    await expect(canvas.getByRole('tooltip')).toHaveTextContent(EXCLUDE_LEARNED_HINT);
    await userEvent.click(canvas.getByText(EXCLUDE_LEARNED_LABEL));
    await expect(canvas.queryByRole('tooltip')).toBeNull();
  },
});
