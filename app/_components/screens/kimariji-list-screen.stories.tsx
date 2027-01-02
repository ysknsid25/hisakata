import { expect, within } from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import { KIMARIJI_TITLE, kimarijiHeading } from '../../_lib/site';
import { KimarijiListScreen } from './kimariji-list-screen';

const meta = preview.meta({ component: KimarijiListScreen, parameters: { layout: 'fullscreen' } });

export const Default = meta.story({
  /** すべての歌が出て、1字決まりは分けず、2字決まり以降は最初の音で分けることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: KIMARIJI_TITLE })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(poems.length);
    const single = canvas.getByRole('region', { name: kimarijiHeading(1) });
    await expect(within(single).queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    const double = canvas.getByRole('region', { name: kimarijiHeading(2) });
    await expect(within(within(double).getByRole('list', { name: 'う' })).getAllByRole('listitem')).toHaveLength(2);
  },
});

export const Mobile = Default.extend({ globals: { viewport: { value: 'mobile1' } } });
