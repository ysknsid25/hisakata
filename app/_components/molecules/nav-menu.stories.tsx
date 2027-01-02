import { expect, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { EXTERNAL_LINKS } from '../../_lib/links';
import { PATHS } from '../../_lib/paths';
import { KIMARIJI_TITLE, POEMS_TITLE, SPECTATE_TITLE } from '../../_lib/site';
import { NavMenu } from './nav-menu';

const meta = preview.meta({ component: NavMenu });

export const Closed = meta.story({
  /** 開くまで、項目は出さない */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'メニュー' })).toBeVisible();
    await expect(canvas.queryByRole('link', { name: POEMS_TITLE })).toBeNull();
  },
});

export const Open = meta.story({
  /** Issue は別のタブで安全に開き、一覧はアプリの中で移る */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'メニュー' }));
    const issues = canvas.getByRole('link', { name: '機能追加・バグ報告' });
    await expect(issues).toHaveAttribute('href', EXTERNAL_LINKS.issues);
    await expect(issues).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(canvas.getByRole('link', { name: POEMS_TITLE })).toHaveAttribute('href', PATHS.poems);
    await expect(canvas.getByRole('link', { name: KIMARIJI_TITLE })).toHaveAttribute('href', PATHS.kimariji);
    await expect(canvas.getByRole('link', { name: SPECTATE_TITLE })).toHaveAttribute('href', PATHS.spectate);
  },
});

export const ClosedBySelecting = meta.story({
  /** 項目を押すと閉じる。テストの画面が移らないように、移動だけを止める */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'メニュー' }));
    const issues = canvas.getByRole('link', { name: '機能追加・バグ報告' });
    issues.addEventListener('click', event => event.preventDefault(), { once: true });
    await userEvent.click(issues);
    await waitFor(() => expect(issues).not.toBeVisible());
  },
});
