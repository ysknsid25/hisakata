import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { EXTERNAL_LINKS } from '../../_lib/links';
import { CONTACT_LABEL, COPYRIGHT } from '../../_lib/site';
import { Footer } from './footer';

const meta = preview.meta({ component: Footer, parameters: { layout: 'fullscreen' } });

export const Default = meta.story({
  /** 著作権の表示を出し、連絡先は別のタブで安全に開く */
  play: async ({ canvas }) => {
    await expect(canvas.getByText(COPYRIGHT)).toBeVisible();
    const contact = canvas.getByRole('link', { name: CONTACT_LABEL });
    await expect(contact).toHaveAttribute('href', EXTERNAL_LINKS.contact);
    await expect(contact).toHaveAttribute('target', '_blank');
    await expect(contact).toHaveAttribute('rel', 'noopener noreferrer');
  },
});

export const Mobile = Default.extend({ globals: { viewport: { value: 'mobile1' } } });
