import { Cinzel, Shippori_Mincho, Yuji_Syuku } from 'next/font/google';

const mincho = Shippori_Mincho({ weight: ['400', '700'], preload: false, variable: '--font-shippori' });
const brush = Yuji_Syuku({ weight: '400', preload: false, variable: '--font-yuji' });
const title = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });

/** <html> に付けると、globals.css の font-serif・font-brush・font-title が使える */
export const FONT_VARIABLES = [mincho.variable, brush.variable, title.variable];
