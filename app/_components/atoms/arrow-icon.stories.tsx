import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { ArrowIcon } from './arrow-icon';

const meta = preview.meta({ component: ArrowIcon, args: { direction: 'previous' } });

export const Previous = meta.story({
  /** 飾りなので、読み上げない */
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  },
});

export const Next = Previous.extend({ args: { direction: 'next' } });
