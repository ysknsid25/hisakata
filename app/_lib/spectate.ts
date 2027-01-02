import type { Side, SpectateView, TakeOwner } from '@/alchemy';

/** 左右の呼び名 */
export const SIDE_LABELS: Record<Side, string> = { left: '左', right: '右' };
/** ラジオボタンの名前 */
export const takenByLabel = (side: Side) => `${SIDE_LABELS[side]}が取った`;
/** 空札の呼び名。空札にするリンクにも出す */
export const KARAFUDA_LABEL = '空札';
/** 空札を残りに戻すボタンの名前 */
export const RESTORE_LABEL = '戻す';
/** 1 枚の取り消しボタンの名前 */
export const CLEAR_LABEL = '取り消す';
/** 直前の記録を取り消すボタンの名前 */
export const UNDO_LABEL = '直前の札を取り消す';
/** すべて取り消すボタンの名前 */
export const RESET_LABEL = 'すべて取り消す';
/** 検索ボックスの名前 */
export const SEARCH_LABEL = '読まれた札を探す';
/** 検索に当たる札がないときの言葉 */
export const NOT_FOUND_MESSAGE = '見つかりません';
/** 大きな数字の名前 */
export const takenCountLabel = (side: Side) => `${SIDE_LABELS[side]}が取った枚数`;
/** 左右の枚数の差 */
export const differenceLabel = (difference: number) => `差 ${difference}`;
/** 片側が取った札の見出し */
export const takenHeading = (side: Side, count: number) => `${takenByLabel(side)} ${count}枚`;

const VIEW_NAMES: Record<SpectateView, string> = { remaining: '残り', taken: '取った', karafuda: KARAFUDA_LABEL };
/** 表示の切り替えの名前 */
export const viewLabel = (view: SpectateView, count: number) => `${VIEW_NAMES[view]} ${count}枚`;

/** スクロール中に出す、枚数だけの表示の名前 */
export const FLOAT_LABEL = '枚数';

/** スマホとして扱う、画面の短い辺の上限（px）。タブレットは含まない */
const PHONE_SHORT_SIDE_MAX = 599;
/** タッチで操作するスマホ。横向きも含む */
export const PHONE_QUERY = `(pointer: coarse) and (max-width: ${PHONE_SHORT_SIDE_MAX}px), (pointer: coarse) and (max-height: ${PHONE_SHORT_SIDE_MAX}px)`;

/** 読まれた札を、どちらが取ったか。空札は取った側の代わりに印が入る */
export type Take = Readonly<{ number: number; owner: TakeOwner }>;
