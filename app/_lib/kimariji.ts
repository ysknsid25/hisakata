/** この字数の決まり字は、そのまま最初の音なので、音で分けない */
const UNGROUPED_LENGTH = 1;

/** 歌を、決まり字の字数でまとめ、さらに最初の音で分ける。どれも五十音順 */
export function groupByKimariji<T extends { kimariji: string }>(poems: readonly T[]) {
  const sorted = [...poems].sort((a, b) => a.kimariji.localeCompare(b.kimariji, 'ja'));
  const lengths = [...new Set(sorted.map(({ kimariji }) => kimariji.length))].sort((a, b) => a - b);

  return lengths.map((length) => {
    const group = sorted.filter(({ kimariji }) => kimariji.length === length);
    const sounds = length === UNGROUPED_LENGTH ? [] : [...new Set(group.map(({ kimariji }) => kimariji[0]!))];
    return {
      length,
      poems: group,
      sounds: sounds.map(sound => ({ sound, poems: group.filter(({ kimariji }) => kimariji.startsWith(sound)) })),
    };
  });
}
