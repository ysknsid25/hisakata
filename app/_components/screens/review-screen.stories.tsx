import { getRouter } from '@storybook/nextjs-vite/navigation.mock';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { saveAnswers } from '../../_lib/session';
import { ReviewScreen } from './review-screen';

const meta = preview.meta({ component: ReviewScreen });

export const Default = meta.story({
  /** 2 首を遊んだことにする */
  beforeEach: () => saveAnswers([{ number: 1, correct: true }, { number: 17, correct: false }]),
  /** 前後の歌に移れて、ばつで結果に戻ることを確かめる */
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('img', { name: '正解' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '次の歌' }));
    await expect(canvas.getByRole('img', { name: '不正解' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '前の歌' }));
    await expect(canvas.getByText('全2問中 1問目')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '復習を終える' }));
    await expect(getRouter().push).toHaveBeenCalledWith(PATHS.result);
  },
});
