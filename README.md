# postcss-alter-color

[![Tests](https://github.com/mistakster/postcss-alter-color/actions/workflows/tests.yml/badge.svg)](https://github.com/mistakster/postcss-alter-color/actions/workflows/tests.yml)

A [PostCSS](https://github.com/postcss/postcss) plugin to replace one color with another color.

## Install

```
npm install --save-dev postcss postcss-alter-color
```

It requires PostCSS 8 and Node.js 22 or later.

## Usage

```js
const postcss = require('postcss');
const alterColorPlugin = require('postcss-alter-color');

const config = {
  from: 'darkslategray',
  to: '#556832'
};

postcss([alterColorPlugin(config)])
  .process(css, { from: undefined })
  .then(result => console.log(result.css));
```

Input CSS:

```css
body {
  background: white;
  color: darkslategray;
}
p {
  color: #2f4f4f;
}
.quote {
  border-left: 1px solid rgb(47, 79, 79);
  border-right: solid hsl(180, 25%, 25%) 1px;
}
```

Output CSS:

```css
body {
  background: white;
  color: #556832;
}
p {
  color: #556832;
}
.quote {
  border-left: 1px solid #556832;
  border-right: solid #556832 1px;
}
```

## Options

| Option | Description |
|--------|-------------|
| `from` | The color to replace. Required. |
| `to` | The new color, written in the output in the format you give it. Required. |
| `preserveAlphaChannel` | Also replaces translucent colors and keeps their alpha. |

## What is replaced

- Color keywords, hex colors (including `#rgba` and `#rrggbbaa`), `rgb()`, `rgba()`, `hsl()` and
  `hsla()`, in any letter case, with commas or spaces.
- Colors inside other values: shorthands, gradients, `var()` fallbacks and custom properties.

Only the color itself changes; the rest of the value stays as you wrote it.

## What is left alone

- Translucent colors, unless `preserveAlphaChannel` is set or `from` has the same alpha.
- Color names in `animation`, `font`, `grid-*` and `will-change` properties, where they name
  something else.
- Strings, `url()`, `local()` and `format()`.
- Other color formats, such as `oklch()` or `lab()`.

## Change log

### 2.0.0

- *[breaking]* PostCSS 8 and Node.js 22 or later are required
- *[breaking]* only the color is changed; the rest of the value is no longer reformatted
- *[breaking]* a translucent `from` no longer replaces opaque colors, unless `preserveAlphaChannel` is set
- *[fix]* matching ignores letter case and the spelling of `gray` and `grey`
- *[fix]* `#rgba`, `#rrggbbaa`, degrees in `hsl()`, percentages in `rgb()` and `var()` fallbacks are supported
- *[fix]* names in `animation` and `font` properties are no longer replaced
- *[fix]* `rgb()` and `rgba()` with `var()` inside are no longer replaced, whatever `from` is
- *[fix]* 2.0 works on a fresh install; 1.x fails with current `css-tree`
- *[fix]* the build no longer fails on values like the old IE `filter`
- *[feature]* added TypeScript typings

## License

MIT
