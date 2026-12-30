import { getRouter } from '@storybook/nextjs-vite/navigation.mock';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { parseQuizSetting, STORAGE_KEYS } from '../../_lib/session';
import { EXCLUDE_LEARNED_LABEL } from '../../_lib/site';
import { StartScreen } from './start-screen';

const meta = preview.meta({ component: StartScreen });

export const Default = meta.story({
  /** 選んだ設定を残して、出題へ進むことを確かめる */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: '10問' }));
    await userEvent.click(canvas.getByRole('checkbox', { name: EXCLUDE_LEARNED_LABEL }));
    await userEvent.click(canvas.getByRole('button', { name: 'スタート' }));
    await expect(parseQuizSetting(sessionStorage.getItem(STORAGE_KEYS.setting))).toEqual({ questionCount: 10, excludeLearned: true });
    await expect(getRouter().push).toHaveBeenCalledWith(PATHS.quiz);
  },
});
