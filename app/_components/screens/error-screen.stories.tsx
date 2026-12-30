import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { ErrorScreen } from './error-screen';

const meta = preview.meta({ component: ErrorScreen, args: { title: 'ページが見つかりません' } });

export const Default = meta.story({
  /** 見出しと、スタート画面へのリンクを出すことを確かめる */
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: args.title })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'スタート画面へ' })).toHaveAttribute('href', PATHS.home);
  },
});
