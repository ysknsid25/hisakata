import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { EXTERNAL_LINKS } from '../../_lib/links';
import { ChihayaFundLink } from './chihaya-fund-link';

const meta = preview.meta({ component: ChihayaFundLink });

export const Default = meta.story({
  /** 基金のサイトを、別のタブで安全に開くことを確かめる */
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /ちはやふる基金/ });
    await expect(link).toHaveAttribute('href', EXTERNAL_LINKS.chihayaFund);
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
});
