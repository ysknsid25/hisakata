import { getRouter } from '@storybook/nextjs-vite/navigation.mock';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { parseQuestionCount, STORAGE_KEYS } from '../../_lib/session';
import { StartScreen } from './start-screen';

const meta = preview.meta({ component: StartScreen });

export const Default = meta.story({
  /** 選んだ問題数を残して、出題へ進むことを確かめる */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: '10問' }));
    await userEvent.click(canvas.getByRole('button', { name: 'スタート' }));
    await expect(parseQuestionCount(sessionStorage.getItem(STORAGE_KEYS.questionCount))).toBe(10);
    await expect(getRouter().push).toHaveBeenCalledWith(PATHS.quiz);
  },
});
