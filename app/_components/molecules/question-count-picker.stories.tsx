import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { QuestionCountPicker } from './question-count-picker';

const meta = preview.meta({ component: QuestionCountPicker, args: { onChange: fn() } });

export const Default = meta.story({
  /** 最初は 5 問で、押すと 10 問に切り替わって通知することを確かめる */
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('radio', { name: '5問' })).toBeChecked();
    await userEvent.click(canvas.getByRole('radio', { name: '10問' }));
    await expect(canvas.getByRole('radio', { name: '10問' })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(10);
  },
});

export const Ten = meta.story({
  args: { defaultValue: 10 },
  /** 渡した問題数が選ばれていることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: '10問' })).toBeChecked();
  },
});
