const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const parser = require('../lib/parser');

describe('Color parser', () => {
  it('should parse keywords', () => {
    assert.deepStrictEqual(parser('lightblue'), {
      rgb: [ 173, 216, 230 ],
      rgba: [ 173, 216, 230, 1 ],
      hsl: [ 195, 53, 79 ],
      hsla: [ 195, 53, 79, 1 ],
      keyword: 'lightblue',
      hex: 'add8e6',
      shortHex: undefined,
      colorFormat: 'keyword'
    });
  });

  it('should parse short hex colors', () => {
    assert.deepStrictEqual(parser('#789'), {
      rgb: [ 119, 136, 153 ],
      rgba: [ 119, 136, 153, 1 ],
      hsl: [ 210, 14, 53 ],
      hsla: [ 210, 14, 53, 1 ],
      keyword: 'lightslategrey',
      hex: '778899',
      shortHex: '789',
      colorFormat: 'hex'
    });
  });

  it('should parse hex colors', () => {
    assert.deepStrictEqual(parser('#9932cc'), {
      rgb: [ 153, 50, 204 ],
      rgba: [ 153, 50, 204, 1 ],
      hsl: [ 280, 61, 50 ],
      hsla: [ 280, 61, 50, 1 ],
      keyword: 'darkorchid',
      hex: '9932cc',
      shortHex: undefined,
      colorFormat: 'hex'
    });
  });

  it('should parse rgb() colors', () => {
    assert.deepStrictEqual(parser('rgb(220,20,60)'), {
      rgb: [ 220, 20, 60 ],
      rgba: [ 220, 20, 60, 1 ],
      hsl: [ 348, 83, 47 ],
      hsla: [ 348, 83, 47, 1 ],
      keyword: 'crimson',
      hex: 'dc143c',
      shortHex: undefined,
      colorFormat: 'rgb'
    });
  });

  it('should parse rgba() colors', () => {
    assert.deepStrictEqual(parser('rgba(220,20,60,0.5)'), {
      rgb: [ 220, 20, 60 ],
      rgba: [ 220, 20, 60, 0.5 ],
      hsl: [ 348, 83, 47 ],
      hsla: [ 348, 83, 47, 0.5 ],
      keyword: 'crimson',
      hex: 'dc143c',
      shortHex: undefined,
      colorFormat: 'rgba'
    });
  });

  it('should parse hsl() colors', () => {
    assert.deepStrictEqual(parser('hsl(210,14%,53%)'), {
      rgb: [ 118, 135, 152 ],
      rgba: [ 118, 135, 152, 1 ],
      hsl: [ 210, 14, 53 ],
      hsla: [ 210, 14, 53, 1 ],
      keyword: undefined,
      hex: '768798',
      shortHex: undefined,
      colorFormat: 'hsl'
    });
  });

  it('should parse hsla() colors', () => {
    assert.deepStrictEqual(parser('hsla(280,61%,50%,0.4)'), {
      rgb: [ 153, 50, 205 ],
      rgba: [ 153, 50, 205, 0.4 ],
      hsl: [ 280, 61, 50 ],
      hsla: [ 280, 61, 50, 0.4 ],
      keyword: undefined,
      hex: '9932cd',
      shortHex: undefined,
      colorFormat: 'hsla'
    });
  });
});
