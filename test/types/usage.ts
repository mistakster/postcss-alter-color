import postcss = require('postcss');
import alterColor = require('../..');

postcss([alterColor({ from: 'black', to: 'red', preserveAlphaChannel: true })]);

// @ts-expect-error both colors are required
alterColor({ from: 'black' });
