import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import { CLEAR_LABEL, SpectateCard, takenByLabel } from './spectate-card';

const meta = preview.meta({
  component: SpectateCard,
  args: { poem: poems[16]!, onChange: fn() },
  /** 取った側は親が持つので、ストーリーでも持たせて、押した結果が見えるようにする */
  render: function Stateful(args) {
    const [owner, setOwner] = useState(args.owner);
    return (
      <SpectateCard
        {...args}
        owner={owner}
        onChange={(next) => {
          setOwner(next);
          args.onChange(next);
        }}
      />
    );
  },
});

export const NotTaken = meta.story({
  /** 取られていない札には取り消しがなく、右を押すと右が取ったことを通知する */
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('button', { name: CLEAR_LABEL })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('radio', { name: takenByLabel('right') }));
    await expect(args.onChange).toHaveBeenCalledWith('right');
  },
});

export const TakenByLeft = meta.story({
  args: { owner: 'left' },
  /** 取り消すと、どちらも取っていないことを通知する */
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('radio', { name: takenByLabel('left') })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', { name: CLEAR_LABEL }));
    await expect(args.onChange).toHaveBeenCalledWith(undefined);
    await expect(canvas.getByRole('radio', { name: takenByLabel('left') })).not.toBeChecked();
  },
});

export const TakenByRight = meta.story({ args: { owner: 'right' } });
