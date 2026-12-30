import { getRouter } from '@storybook/nextjs-vite/navigation.mock';
import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATHS } from '../../_lib/paths';
import { parseAnswers, saveQuizSetting, STORAGE_KEYS } from '../../_lib/session';
import { QuizScreen } from './quiz-screen';

const TOTAL = 5;
/** 丸かばつを出してから、次の問題に進むまで待つ */
const WAIT = { timeout: 3000 };

const meta = preview.meta({ component: QuizScreen });

export const Default = meta.story({
  /** 5 問を選んで始めたことにする */
  beforeEach: () => {
    sessionStorage.clear();
    saveQuizSetting(TOTAL);
  },
  /** 全問に答えると、答えを残して結果へ進むことを確かめる */
  play: async ({ canvas, userEvent }) => {
    for (let current = 1; current <= TOTAL; current++) {
      await waitFor(() => expect(canvas.getByText(`全${TOTAL}問中 ${current}問目`)).toBeVisible(), WAIT);
      const [first, second] = canvas.getAllByRole('button');
      await userEvent.click(first!);
      const mark = canvas.getByRole('img', { name: /^(正解|不正解)$/ });
      const chosen = mark.getAttribute('aria-label');
      /** 丸かばつが出ている間に、もう 1 枚を押しても変わらない */
      await userEvent.click(second!);
      await expect(mark).toHaveAttribute('aria-label', chosen!);
    }
    await waitFor(() => expect(getRouter().push).toHaveBeenCalledWith(PATHS.result), WAIT);
    await expect(parseAnswers(sessionStorage.getItem(STORAGE_KEYS.answers))).toHaveLength(TOTAL);
  },
});

export const Direct = meta.story({
  /** 問題数を選ばずに開いたことにする */
  beforeEach: () => sessionStorage.clear(),
  /** スタート画面に戻すことを確かめる */
  play: async () => {
    await waitFor(() => expect(getRouter().replace).toHaveBeenCalledWith(PATHS.home));
  },
});

export const ExcludingLearned = meta.story({
  args: { load: fn(async () => [1, 2, 3]) },
  /** 覚えた歌を除くことにする */
  beforeEach: () => {
    sessionStorage.clear();
    saveQuizSetting(TOTAL, true);
  },
  /** 覚えた歌を読み込んでから出題する */
  play: async ({ args, canvas }) => {
    await waitFor(() => expect(canvas.getByText(`全${TOTAL}問中 1問目`)).toBeVisible(), WAIT);
    await expect(args.load).toHaveBeenCalled();
  },
});

export const LoadFailed = meta.story({
  args: { load: fn(async () => { throw new Error('failed'); }) },
  /** 覚えた歌を除くことにする */
  beforeEach: () => {
    sessionStorage.clear();
    saveQuizSetting(TOTAL, true);
  },
  /** 読み込めなくても出題する */
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText(`全${TOTAL}問中 1問目`)).toBeVisible(), WAIT);
  },
});
