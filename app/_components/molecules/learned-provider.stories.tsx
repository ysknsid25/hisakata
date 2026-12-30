import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { LearnedProvider, LearnedToggle } from './learned-provider';

const meta = preview.meta({
  component: LearnedProvider,
  args: { children: <LearnedToggle number={17} />, load: fn(async () => [17]), save: fn(async () => {}) },
});
/** 17 番の印 */
const NAME = { name: '17番を覚えた' };

export const Loaded = meta.story({
  /** 読み込んだ印を出し、外すと保存する */
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', NAME);
    await waitFor(() => expect(checkbox).toBeChecked());
    await userEvent.click(checkbox);
    await expect(args.save).toHaveBeenCalledWith(17, false);
    await expect(checkbox).not.toBeChecked();
  },
});

export const SaveFailed = meta.story({
  args: { save: fn(async () => { throw new Error('failed'); }) },
  /** 保存できなければ、印を戻す */
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', NAME);
    await waitFor(() => expect(checkbox).toBeChecked());
    await userEvent.click(checkbox);
    await expect(args.save).toHaveBeenCalledOnce();
    await waitFor(() => expect(checkbox).toBeChecked());
  },
});

export const LoadFailed = meta.story({
  args: { load: fn(async () => { throw new Error('failed'); }) },
  /** 読み込めなければ、押せないままにする */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', NAME)).toBeDisabled();
  },
});
