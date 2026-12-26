const valueParser = require('postcss-value-parser');
const parser = require('./parser');
const parseNode = require('./parse-node');
const formatColor = require('./helpers/format-color');
const setAlphaChannel = require('./helpers/set-alpha-channel');

// in these properties a word which looks like a color is a name of something else
const NAMED_PROPERTIES = /^(-\w+-)?(animation|animation-name|font|font-family|grid(-.*)?|will-change)$/i;

// arguments of these functions are never colors
const OPAQUE_FUNCTIONS = /^(url|local|format)$/i;

// before every `#` which isn't escaped
const HEX_BOUNDARY = /(?<!\\)(?=#)/;

/**
 * @param {Object} options
 * @param {String} options.from is the color to replace
 * @param {String} options.to is the new color
 * @param {Boolean} [options.preserveAlphaChannel] replaces translucent colors too and keeps their alpha
 */
module.exports = options => {
  if (!options || !options.from || !options.to) {
    throw new Error('Required options is missing');
  }

  const { preserveAlphaChannel } = options;
  const initialColor = parser(options.from);
  const finalColor = parser(options.to);
  // `transparent`, `currentColor` and the like have no channels, so they are matched by name
  const initialName = initialColor.rgb ? null : options.from.toLowerCase();

  function matches(color) {
    const channels = initialColor[color.space];

    return Boolean(channels) &&
      color.channels.every((channel, i) => channel === channels[i]) &&
      (preserveAlphaChannel || Math.abs(color.alpha - initialColor.rgba[3]) < 0.003);
  }

  function getReplacement(color) {
    return formatColor(color && preserveAlphaChannel ? setAlphaChannel(finalColor, color.alpha) : finalColor);
  }

  function processValue(value, allowKeywords) {
    const parsed = valueParser(value);
    let changed = false;

    parsed.walk(node => {
      if (node.type === 'function' && OPAQUE_FUNCTIONS.test(node.value)) {
        return false;
      }

      // minified CSS may glue a hex color to the previous word, like `solid#000`
      const parts = node.type === 'word' ? node.value.split(HEX_BOUNDARY) : [node.value];
      let found = false;

      const replaced = parts.map(part => {
        const color = parseNode(node.type === 'word' ? { type: 'word', value: part } : node, allowKeywords);

        const sameName = allowKeywords && node.type === 'word' && part.toLowerCase() === initialName;

        if (sameName || (color && matches(color))) {
          found = true;

          return getReplacement(color);
        }

        return part;
      });

      if (found) {
        node.type = 'word';
        node.value = replaced.join('');
        changed = true;

        return false;
      }
    });

    return changed ? parsed.toString() : value;
  }

  return {
    postcssPlugin: 'alter-color',
    Once(root) {
      root.walkDecls(decl => {
        const value = processValue(decl.value, !NAMED_PROPERTIES.test(decl.prop));

        if (value !== decl.value) {
          decl.value = value;
        }
      });
    }
  };
};

module.exports.postcss = true;
