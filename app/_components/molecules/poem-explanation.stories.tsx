import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PoemExplanation } from './poem-explanation';

const meta = preview.meta({
  component: PoemExplanation,
  args: {
    number: 17,
    poet: '在原業平朝臣',
    kamiNoKu: ['ちはやぶる', '神代も聞かず', '竜田川'],
    shimoNoKu: ['からくれなゐに', '水くくるとは'],
    translation: '不思議なことが多かった神々の時代にも、聞いたことがありません。竜田川が、水を鮮やかな紅色の絞り染めにするなんて。',
    explanation: '川一面に紅葉が流れる景色を、布の絞り染めにたとえた歌です。川が自分で水を染めたように言い、神代を引き合いに出すことで、その美しさを強めています。',
  },
});

export const Default = meta.story({
  /** 番号・よみ人・両方の句と、現代語訳・解説が見出し付きで読めることを確かめる */
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: /17番\s+在原業平朝臣/ })).toBeVisible();
    await expect(canvas.getByText('竜田川')).toBeVisible();
    await expect(canvas.getByText('水くくるとは')).toBeVisible();
    await expect(canvas.getByRole('heading', { name: '現代語訳' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: '解説' })).toBeVisible();
  },
});
