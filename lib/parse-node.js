const parseColor = require('parse-color');

const KEYWORD = /^[a-z]+$/i;
const HEX = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const NUMBER = /^([+-]?(?:\d+\.?\d*|\.\d+))(%|deg)?$/i;

function parseHex(word) {
  const [, digits] = word.match(HEX);
  const full = digits.length < 6 ? digits.replace(/./g, '$&$&') : digits;
  const [r, g, b, a = 255] = full.match(/../g).map(pair => parseInt(pair, 16));

  return { space: 'rgb', channels: [r, g, b], alpha: Math.round(a / 255 * 1000) / 1000 };
}

function parseFunction(node) {
  const space = node.value.toLowerCase().replace(/a$/, '');

  if (space !== 'rgb' && space !== 'hsl') {
    return undefined;
  }

  // commas, spaces and the slash before alpha only separate the arguments
  const args = node.nodes
    .filter(child => child.type === 'word')
    .map(child => child.value.match(NUMBER));

  const hasOtherNodes = node.nodes.some(child => !['word', 'space', 'div'].includes(child.type));

  if (hasOtherNodes || args.length < 3 || args.length > 4 || !args.every(Boolean)) {
    return undefined;
  }

  const channels = args.slice(0, 3).map(([, number, unit]) => (
    space === 'rgb' && unit === '%' ? Math.round(number * 2.55) : Number(number)
  ));
  const [, alpha = 1, unit] = args[3] || [];

  return { space, channels, alpha: unit === '%' ? alpha / 100 : Number(alpha) };
}

// keywords are compared by their values, so synonyms like `gray` and `grey` match too
function parseKeyword(word) {
  const name = word.toLowerCase();

  // parse-color crashes on the names of built-in object properties, like `constructor`
  if (!KEYWORD.test(name) || name in {}) {
    return undefined;
  }

  const { rgb } = parseColor(name);

  return rgb ? { space: 'rgb', channels: rgb, alpha: 1 } : undefined;
}

/**
 * Reads a color from a node of a parsed value
 * @param {Object} node
 * @param {Boolean} allowKeywords
 * @return {{space: String, channels: Number[], alpha: Number}|undefined}
 */
module.exports = function parseNode(node, allowKeywords) {
  if (node.type === 'function') {
    return parseFunction(node);
  }

  if (node.type !== 'word') {
    return undefined;
  }

  if (HEX.test(node.value)) {
    return parseHex(node.value);
  }

  return allowKeywords ? parseKeyword(node.value) : undefined;
};
