import { type Context, Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { HTTP_STATUS } from '../../http';
import { decodeLearned, encodeLearned, LEARNED_COOKIE } from '../../learned';
import { LOG_EVENT, traced } from '../../log';
import { PATHS } from '../../paths';
import { findPoem } from '../../poem';
import { SITE_URL } from '../../site';
import { TRACE_ID_HEADER } from '../../trace';

const ITEM = `${PATHS.learned}/:number`;

/** JavaScript からは読めない Cookie にする。送るのは、この API だけ */
const COOKIE_OPTIONS = { path: PATHS.learned, httpOnly: true, sameSite: 'Lax', secure: SITE_URL.protocol === 'https:' } as const;

/** Cookie に残っている番号 */
const read = (c: Context) => decodeLearned(getCookie(c, LEARNED_COOKIE.name));

/** 番号を Cookie に残して返す。期限は、書くたびに延びる */
const reply = (c: Context, numbers: number[]) => {
  if (numbers.length > 0) setCookie(c, LEARNED_COOKIE.name, encodeLearned(numbers), { ...COOKIE_OPTIONS, maxAge: LEARNED_COOKIE.maxAgeSeconds });
  c.header('Cache-Control', 'no-store');
  return c.json({ numbers });
};

/** 1 首の印を付けるか外して、残りの番号を返す */
const change = (c: Context, learned: boolean) => {
  const log = traced(c.req.header(TRACE_ID_HEADER));
  const poem = findPoem(c.req.param('number') ?? '');
  if (!poem) {
    log.warn({ event: LOG_EVENT.inputRejected, method: c.req.method, path: c.req.path });
    return c.body(null, HTTP_STATUS.badRequest);
  }
  const others = read(c).filter(number => number !== poem.number);
  const numbers = learned ? [...others, poem.number].sort((a, b) => a - b) : others;
  if (numbers.length === 0) deleteCookie(c, LEARNED_COOKIE.name, COOKIE_OPTIONS);
  log.info({ event: learned ? LOG_EVENT.learnedAdded : LOG_EVENT.learnedRemoved, number: poem.number });
  return reply(c, numbers);
};

/** 覚えた歌を、ブラウザの Cookie に残す。ログインは要らない */
export const learnedRoutes = new Hono()
  .get(PATHS.learned, c => reply(c, read(c)))
  .put(ITEM, c => change(c, true))
  .delete(ITEM, c => change(c, false));
