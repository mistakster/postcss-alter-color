import type { Plugin } from 'postcss';

declare namespace alterColor {
  interface Options {
    /** The color to replace */
    from: string;
    /** The new color */
    to: string;
    /** Replaces translucent colors too and keeps their alpha */
    preserveAlphaChannel?: boolean;
  }
}

declare const alterColor: {
  (options: alterColor.Options): Plugin;
  postcss: true;
};

export = alterColor;
