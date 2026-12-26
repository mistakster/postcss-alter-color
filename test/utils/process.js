const postcss = require('postcss');
const alterColorPlugin = require('../../lib/index');

/**
 * Process input css with options passed
 * @param {String} css
 * @param {Object} options
 * @return {Promise<String>}
 */
module.exports = function (css, options) {
  return postcss([alterColorPlugin(options)])
    .process(css, {from: undefined})
    .then(result => result.css);
};
