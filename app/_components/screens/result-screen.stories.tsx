import { getRouter } from '@storybook/nextjs-vite/navigation.mock';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { saveAnswers } from '../../_lib/session';
import { ResultScreen } from './result-screen';

const meta = preview.meta({ component: ResultScreen });

export const Default = meta.story({
  /** 2 問中 1 問正解したことにする */
  beforeEach: () => saveAnswers([{ number: 1, correct: true }, { number: 17, correct: false }]),
  /** 正解数を出し、復習ともう一度に進めることを確かめる */
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('2問中1問正解')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '復習する' }));
    await expect(getRouter().push).toHaveBeenCalledWith(PATHS.review);
    await userEvent.click(canvas.getByRole('button', { name: 'もう一度' }));
    await expect(getRouter().push).toHaveBeenCalledWith(PATHS.quiz);
  },
});

export const Direct = meta.story({
  /** 遊ばずに開いたことにする */
  beforeEach: () => sessionStorage.clear(),
  /** スタート画面に戻すことを確かめる */
  play: async () => {
    await waitFor(() => expect(getRouter().replace).toHaveBeenCalledWith(PATHS.home));
  },
});
