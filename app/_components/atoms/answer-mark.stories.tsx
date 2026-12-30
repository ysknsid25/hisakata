import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { AnswerMark } from './answer-mark';

const meta = preview.meta({ component: AnswerMark });

export const Correct = meta.story({
  args: { correct: true },
  /** 正解と読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: '正解' })).toBeVisible();
  },
});

export const Wrong = meta.story({
  args: { correct: false },
  /** 不正解と読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: '不正解' })).toBeVisible();
  },
});
