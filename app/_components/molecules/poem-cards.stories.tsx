import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import { poemPath } from '../../_lib/paths';
import { PoemCards } from './poem-cards';

/** 17 番と 18 番 */
const SAMPLE = poems.slice(16, 18);

const meta = preview.meta({ component: PoemCards, args: { poems: SAMPLE } });

export const Default = meta.story({
  /** 決まり字を出さずに、歌のページへのリンクを並べる */
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(SAMPLE.length);
    await expect(canvas.getAllByRole('link')[0]).toHaveAttribute('href', poemPath(SAMPLE[0]!.number));
    await expect(canvas.queryByText(SAMPLE[0]!.kimariji)).not.toBeInTheDocument();
  },
});

export const WithKimariji = meta.story({
  args: { showKimariji: true },
  /** カードに決まり字を出す */
  play: async ({ canvas }) => {
    for (const { kimariji } of SAMPLE) await expect(canvas.getByText(kimariji)).toBeVisible();
  },
});
