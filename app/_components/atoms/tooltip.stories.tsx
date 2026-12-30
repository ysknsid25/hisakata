import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Tooltip } from './tooltip';

const meta = preview.meta({
  component: Tooltip,
  args: { id: 'hint', text: '説明', children: <button type="button" aria-describedby="hint">対象</button> },
});

export const Closed = meta.story({
  /** 合わせるまで出さない */
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('tooltip')).toBeNull();
  },
});

export const Hovered = meta.story({
  /** 合わせると出て、外すと消える */
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button'));
    await expect(canvas.getByRole('tooltip')).toHaveTextContent('説明');
    await userEvent.unhover(canvas.getByRole('button'));
    await expect(canvas.queryByRole('tooltip')).toBeNull();
  },
});

export const Dismissed = meta.story({
  /** キーボードのフォーカスで出て、Esc で閉じる */
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('tooltip')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.queryByRole('tooltip')).toBeNull();
  },
});
