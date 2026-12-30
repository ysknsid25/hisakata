import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { EXTERNAL_LINKS } from '../../_lib/links';
import { GitHubIssueLink } from './github-issue-link';

const meta = preview.meta({ component: GitHubIssueLink });

export const Default = meta.story({
  /** Issue の一覧を、別のタブで安全に開くことを確かめる */
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /GitHub Issues/ });
    await expect(link).toHaveAttribute('href', EXTERNAL_LINKS.issues);
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
});
