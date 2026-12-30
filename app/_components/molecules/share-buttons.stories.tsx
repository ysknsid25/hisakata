import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { shareLinks } from '../../_lib/share';
import { ShareButtons } from './share-buttons';

const meta = preview.meta({ component: ShareButtons, args: { correct: 8, total: 10 } });

export const Default = meta.story({
  /** 結果を入れた投稿画面を、別のタブで安全に開くことを確かめる */
  play: async ({ canvas }) => {
    const links = shareLinks(8, 10);
    await expect(canvas.getByRole('link', { name: /^X で/ })).toHaveAttribute('href', links.x);
    await expect(canvas.getByRole('link', { name: /^Bluesky で/ })).toHaveAttribute('href', links.bluesky);
    await expect(canvas.getByRole('link', { name: /^X で/ })).toHaveAttribute('rel', 'noopener noreferrer');
  },
});
