/**
 * Writes a color in the format the new color was given in
 * @param {Object} color is a result of the color parser
 * @return {String}
 */
module.exports = function formatColor(color) {
  switch (color.colorFormat) {
    case 'hex':
      return '#' + (color.shortHex || color.hex);
    case 'rgb':
      return `rgb(${color.rgb.join(',')})`;
    case 'rgba':
      return `rgba(${color.rgba.join(',')})`;
    case 'hsl':
      return `hsl(${color.hsl[0]},${color.hsl[1]}%,${color.hsl[2]}%)`;
    case 'hsla':
      return `hsla(${color.hsla[0]},${color.hsla[1]}%,${color.hsla[2]}%,${color.hsla[3]})`;
    default:
      return color.keyword;
  }
};
