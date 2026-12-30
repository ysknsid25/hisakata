import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { QuizProgress } from './quiz-progress';

const meta = preview.meta({ component: QuizProgress, args: { current: 3, total: 10 } });

export const Default = meta.story({
  /** 全体の数と、今の番号が読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByText('全10問中 3問目')).toBeVisible();
  },
});
