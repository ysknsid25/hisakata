import {
  expect,
  fireEvent,
  spyOn,
  waitFor,
  within,
} from 'storybook/test';
import preview from '../../../.storybook/preview';
import poems from '../../_lib/poems.json';
import {
  takenByLabel,
  KARAFUDA_LABEL,
  RESTORE_LABEL,
  CLEAR_LABEL,
  FLOAT_LABEL,
  UNDO_LABEL,
  RESET_LABEL,
  SEARCH_LABEL,
  NOT_FOUND_MESSAGE,
  PHONE_QUERY,
  takenCountLabel,
  takenHeading,
  viewLabel,
} from '../../_lib/spectate';
import { SpectateScreen } from './spectate-screen';

const meta = preview.meta({
  component: SpectateScreen,
  parameters: { layout: 'fullscreen' },
  /** アプリの layout.tsx と同じく、画面を残りの高さに収める */
  decorators: [Story => <div className="flex h-dvh flex-col"><Story /></div>],
});

export const Default = meta.story({
  /** 最初はすべての札が残っていて、取り消すものがない */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length) })).toBeVisible();
    await expect(canvas.getByRole('button', { name: RESET_LABEL })).toBeDisabled();
  },
});

export const Recording = meta.story({
  /** 決まり字で絞り込んで取った側を選ぶと、枚数が増え、検索が空に戻る */
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole('searchbox', { name: SEARCH_LABEL });
    await userEvent.type(search, 'む');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
    await userEvent.click(canvas.getByRole('radio', { name: takenByLabel('left') }));
    await expect(search).toHaveValue('');
    await expect(canvas.getByRole('status', { name: takenCountLabel('left') })).toHaveTextContent('1');
    await userEvent.click(canvas.getByRole('radio', { name: viewLabel('taken', 1) }));
    await expect(canvas.getByRole('heading', { name: takenHeading('left', 1) })).toBeVisible();
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length - 1) })).toBeVisible();
  },
});

const MIDGAME = {
  defaultTakes: [
    { number: 6, owner: 'right' },
    { number: 5, owner: 'left' },
    { number: 4, owner: 'right' },
    { number: 3, owner: 'left' },
    { number: 2, owner: 'left' },
    { number: 1, owner: 'left' },
  ],
} as const;

export const Midgame = meta.story({ args: MIDGAME });

export const Taken = meta.story({
  args: { ...MIDGAME, defaultView: 'taken' },
  /** 左右の列に、それぞれが取った札だけが出る */
  play: async ({ canvas }) => {
    const left = canvas.getByRole('region', { name: takenHeading('left', 4) });
    await expect(within(left).getAllByRole('listitem')).toHaveLength(4);
    const right = canvas.getByRole('region', { name: takenHeading('right', 2) });
    await expect(within(right).getAllByRole('listitem')).toHaveLength(2);
  },
});

export const Mistake = meta.story({
  /** 間違えて選んだ札は、取った側の列の「×」か、直前の取り消しで戻せる */
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole('searchbox', { name: SEARCH_LABEL });
    const count = canvas.getByRole('status', { name: takenCountLabel('right') });
    await userEvent.type(search, 'む');
    await userEvent.click(canvas.getByRole('radio', { name: takenByLabel('right') }));
    await userEvent.click(canvas.getByRole('radio', { name: viewLabel('taken', 1) }));
    const column = canvas.getByRole('region', { name: takenHeading('right', 1) });
    await userEvent.click(within(column).getByRole('button', { name: CLEAR_LABEL }));
    await expect(count).toHaveTextContent('0');
    await userEvent.click(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length) }));
    await userEvent.type(search, 'す');
    await userEvent.click(canvas.getByRole('radio', { name: takenByLabel('right') }));
    await userEvent.click(canvas.getByRole('button', { name: UNDO_LABEL }));
    await expect(count).toHaveTextContent('0');
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length) })).toBeVisible();
  },
});

export const RecordingKarafuda = meta.story({
  /** 空札は枚数にも残りにも数えず、空札の表示から戻せる */
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('searchbox', { name: SEARCH_LABEL }), 'む');
    await userEvent.click(canvas.getByRole('button', { name: KARAFUDA_LABEL }));
    await expect(canvas.getByRole('status', { name: takenCountLabel('left') })).toHaveTextContent('0');
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length - 1) })).toBeVisible();
    await expect(canvas.getByRole('radio', { name: viewLabel('taken', 0) })).toBeVisible();
    await userEvent.click(canvas.getByRole('radio', { name: viewLabel('karafuda', 1) }));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', { name: RESTORE_LABEL }));
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length) })).toBeVisible();
    await expect(canvas.queryByRole('listitem')).not.toBeInTheDocument();
  },
});

export const KarafudaList = meta.story({
  args: { defaultTakes: [{ number: 2, owner: 'karafuda' }, { number: 1, owner: 'karafuda' }], defaultView: 'karafuda' },
});

export const Reset = meta.story({
  args: MIDGAME,
  /** すべて取り消すと、読み込み直さずに最初に戻る */
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: RESET_LABEL }));
    await expect(canvas.getByRole('status', { name: takenCountLabel('left') })).toHaveTextContent('0');
    await expect(canvas.getByRole('radio', { name: viewLabel('remaining', poems.length) })).toBeVisible();
  },
});

export const NotFound = meta.story({
  /** 当たる札がなければ、そのことを出す */
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('searchbox', { name: SEARCH_LABEL }), 'ぬ');
    await expect(canvas.getByText(NOT_FOUND_MESSAGE)).toBeVisible();
    await expect(within(canvas.getByRole('main')).queryByRole('listitem')).not.toBeInTheDocument();
  },
});

export const Mobile = Taken.extend({
  globals: { viewport: { value: 'mobile1' } },
  /** 狭い画面でも、札が列の幅に収まり、左右の列が重ならない */
  play: async ({ canvas }) => {
    const columns = [takenHeading('left', 4), takenHeading('right', 2)].map(name => canvas.getByRole('region', { name }));
    for (const column of columns) {
      const { left, right } = column.getBoundingClientRect();
      for (const card of within(column).getAllByRole('group')) {
        await expect(card.firstElementChild!.getBoundingClientRect().left).toBeGreaterThanOrEqual(left);
        await expect(card.children[1]!.getBoundingClientRect().right).toBeLessThanOrEqual(right);
      }
    }
  },
});

export const MobileRemaining = Midgame.extend({ globals: { viewport: { value: 'mobile1' } } });

export const MobileKarafuda = KarafudaList.extend({ globals: { viewport: { value: 'mobile1' } } });

export const PhoneScrolling = Midgame.extend({
  globals: { viewport: { value: 'mobile1' } },
  /** テストのブラウザは PC なので、スマホと答えさせる */
  beforeEach: () => {
    spyOn(window, 'matchMedia').mockImplementation(query => ({ matches: query === PHONE_QUERY }) as MediaQueryList);
  },
  /** 指でスクロールしている間は上部が札と一緒に流れて枚数だけになり、止まると元に戻る */
  play: async ({ canvas }) => {
    const search = canvas.getByRole('searchbox', { name: SEARCH_LABEL });
    const card = canvas.getAllByRole('listitem')[0]!;
    const box = card.closest<HTMLElement>('.overflow-y-auto')!;
    /** 枚数だけのフロート */
    const float = () => canvas.queryByRole('group', { name: FLOAT_LABEL });
    /** 検索ボックスが、スクロールする範囲の中に見えているか */
    const searchShown = () => search.getBoundingClientRect().bottom > box.getBoundingClientRect().top;

    // 指で動かしていないスクロールでは、変えない
    box.scrollTop = 600;
    await fireEvent.scroll(box);
    await expect(float()).not.toBeInTheDocument();
    await expect(searchShown()).toBe(true);

    await fireEvent.touchStart(card);
    await fireEvent.touchMove(card);
    await fireEvent.scroll(box);
    await expect(float()).toHaveTextContent('422');
    await expect(searchShown()).toBe(false);

    await waitFor(() => expect(searchShown()).toBe(true), { timeout: 2000 });
    await expect(float()).not.toBeInTheDocument();
  },
});
