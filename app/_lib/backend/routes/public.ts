import { Hono } from 'hono';
import { healthRoutes } from './health';
import { learnedRoutes } from './learned';

/** ログインせずに使ってよいルートだけを、ここに並べる */
export const publicRoutes = new Hono()
  .route('/', healthRoutes)
  .route('/', learnedRoutes);
