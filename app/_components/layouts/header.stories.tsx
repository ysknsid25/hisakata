import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { APP_NAME } from '../../_lib/site';
import { Header } from './header';

const meta = preview.meta({ component: Header, parameters: { layout: 'fullscreen' } });

export const Default = meta.story({
  /** アイコンとアプリ名のどちらからも、スタート画面に戻れることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'スタート画面に戻る' })).toHaveAttribute('href', PATHS.home);
    await expect(canvas.getByRole('link', { name: APP_NAME })).toHaveAttribute('href', PATHS.home);
    await expect(canvas.getByRole('button', { name: 'メニュー' })).toBeVisible();
  },
});

export const Mobile = Default.extend({ globals: { viewport: { value: 'mobile1' } } });
