import { describe, expect, it } from 'vitest';
import { groupByKimariji } from './kimariji';

const POEMS = ['うら', 'す', 'あきの', 'うか', 'あい', 'さ'].map(kimariji => ({ kimariji }));

/** 決まり字だけを取り出す */
const names = (poems: { kimariji: string }[]) => poems.map(({ kimariji }) => kimariji);

describe('決まり字のまとまり', () => {
  const groups = groupByKimariji(POEMS);

  it('字数の少ない順に並ぶ', () => {
    expect(groups.map(({ length }) => length)).toEqual([1, 2, 3]);
  });

  it('まとまりの中は、五十音順に並ぶ', () => {
    expect(groups.map(({ poems }) => names(poems))).toEqual([['さ', 'す'], ['あい', 'うか', 'うら'], ['あきの']]);
  });

  it('1字決まりは、最初の音で分けない', () => {
    expect(groups[0]!.sounds).toEqual([]);
  });

  it('2字決まり以降は、最初の音で分ける', () => {
    expect(groups[1]!.sounds.map(({ sound, poems }) => [sound, names(poems)])).toEqual([['あ', ['あい']], ['う', ['うか', 'うら']]]);
  });
});
