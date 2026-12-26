const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const process = require('./utils/process');

const options = { from: '#2f4f4f', to: '#ff0000' };
const preserve = { ...options, preserveAlphaChannel: true };

async function check(css, expected, config = options) {
  assert.equal(await process(css, config), expected);
}

const untouched = (css, config) => check(css, css, config);

describe('Letter case', () => {
  it('should match an uppercase hex color', () => check('a{color:#2F4F4F}', 'a{color:#f00}'));
  it('should match a keyword in any case', () => check('a{color:DarkSlateGray}', 'a{color:#f00}'));
  it('should match both spellings of gray', async () => {
    await check('a{color:darkslategrey}', 'a{color:#f00}');
    await check('a{color:darkslategray}', 'a{color:#f00}', { from: 'darkslategrey', to: '#f00' });
  });
  it('should leave words which are not colors', () => untouched('a{color:constructor solid toString}'));
  it('should match a function in any case', () => check('a{color:RGB(47,79,79)}', 'a{color:#f00}'));
});

describe('Hex colors with alpha', () => {
  it('should leave a translucent color without preserveAlphaChannel', () => untouched('a{color:#2f4f4f80}'));
  it('should replace an opaque #rrggbbaa', () => check('a{color:#2f4f4fff}', 'a{color:#f00}'));
  it('should keep the alpha of #rrggbbaa', () => check('a{color:#2f4f4f80}', 'a{color:rgba(255,0,0,0.502)}', preserve));
  it('should keep the alpha of #rgba', () => check(
    'a{color:#0008}', 'a{color:rgba(255,0,0,0.533)}', { from: 'black', to: '#f00', preserveAlphaChannel: true }
  ));
});

describe('Modern color syntax', () => {
  it('should match space separated channels', () => check('a{color:rgb(47 79 79)}', 'a{color:#f00}'));
  it('should keep a percentage alpha', () => check('a{color:rgb(47 79 79 / 50%)}', 'a{color:rgba(255,0,0,0.5)}', preserve));
  it('should leave a translucent color', () => untouched('a{color:rgb(47 79 79 / 50%)}'));
  it('should match a hue in degrees', () => check('a{color:hsl(180deg 25% 25%)}', 'a{color:#f00}'));
  it('should leave functions with variables', () => untouched('a{color:rgb(var(--r), 79, 79)}'));
});

describe('var() fallbacks', () => {
  it('should replace a color in a fallback', () => check('a{color:var(--x, #2f4f4f)}', 'a{color:var(--x, #f00)}'));
});

describe('Names which look like colors', () => {
  const red = { from: 'red', to: 'blue' };

  ['animation-name: red', 'animation: red 1s', '-webkit-animation-name: red', 'font-family: red', 'font: 12px red',
    'grid-area: red', 'will-change: red'].forEach(declaration => {
    it(`should leave ${declaration}`, () => untouched(`a{${declaration}}`, red));
  });

  it('should leave local() in @font-face', () => untouched('@font-face{src:local(red)}', red));
  it('should leave strings', () => untouched('a::after{content:"red #2f4f4f"}', red));
  it('should leave url()', () => untouched('a{fill:url(#2f4f4f)}'));
});

describe('Formatting', () => {
  it('should leave values without the color as they are', () => untouched(
    'a{grid-template-areas: "a  b" ; margin: calc(100% - 10px)  0; transform: translate( 1px , 2px )}'
  ));
  it('should replace only the color', () => check(
    'a{border:  1px   solid #2f4f4f ;box-shadow: 0 0 1px rgb(47, 79, 79) , 0 0 2px  blue}',
    'a{border:  1px   solid #f00;box-shadow: 0 0 1px #f00 , 0 0 2px  blue}'
  ));
  it('should keep !important', () => check('a{color:#2f4f4f !important}', 'a{color:#f00 !important}'));
  it('should process custom properties', () => check('a{--brand: #2f4f4f}', 'a{--brand: #f00}'));
});

describe('Unusual values', () => {
  it('should not fail on an old IE filter', () => untouched(
    "a{filter: progid:DXImageTransform.Microsoft.gradient(startColorstr='#000', GradientType=0)}"
  ));
});

describe('Options', () => {
  it('should require them', () => {
    assert.throws(() => require('..')({ from: 'red' }), /Required options is missing/);
  });
});

describe('Minified values', () => {
  it('should replace a hex color written right after a word', () => check(
    'a{border:1px solid#2f4f4f;box-shadow:0 0 0 1px#2F4F4F}', 'a{border:1px solid#f00;box-shadow:0 0 0 1px#f00}'
  ));
  it('should replace hex colors written together', () => check('a{color:#000#2f4f4f}', 'a{color:#000#f00}'));
  it('should leave an escaped hash', () => untouched('a{--name: a\\#2f4f4f}'));
});

describe('Keywords without a color value', () => {
  it('should replace transparent', () => check(
    'a{color:Transparent;fill:#000}', 'a{color:red;fill:#000}', { from: 'transparent', to: 'red' }
  ));
  it('should replace currentColor', () => check(
    'a{color:currentcolor;border:1px solid currentColor}', 'a{color:red;border:1px solid red}',
    { from: 'currentColor', to: 'red' }
  ));
  it('should leave them where they are names', () => untouched(
    'a{animation-name:transparent}', { from: 'transparent', to: 'red' }
  ));
});
