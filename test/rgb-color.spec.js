const assert = require('node:assert/strict');
const { it } = require('node:test');
const process = require('./utils/process');

it('should alter rgb colors', () => {
  const source = `
div {
  color: rgb(0,0,0);
}
`;

  return process(source, {from: 'black', to: 'rgb(255,0,0)'})
    .then(result => assert.equal(result, `
div {
  color: rgb(255,0,0);
}
`));
});

it('should replace an rgb color with the keyword', () => {
  const source = `
div {
  color: rgb(0,0,0);
}
`;

  return process(source, {from: 'black', to: 'red'})
    .then(result => assert.equal(result, `
div {
  color: red;
}
`));
});

it('should replace an rgb color with the short hex color', () => {
  const source = `
div {
  color: rgb(0,0,0);
}
`;

  return process(source, {from: 'black', to: '#f00'})
    .then(result => assert.equal(result, `
div {
  color: #f00;
}
`));
});

it('should replace an rgb color with the full hex color', () => {
  const source = `
div {
  color: rgb(0,0,0);
}
`;

  return process(source, {from: 'black', to: '#ff3fe0'})
    .then(result => assert.equal(result, `
div {
  color: #ff3fe0;
}
`));
});

it('should replace an rgb color with the hsl color', () => {
  const source = `
div {
  color: rgb(0,0,0);
}
`;

  return process(source, {from: 'black', to: 'hsl(0,100%,50%)'})
    .then(result => assert.equal(result, `
div {
  color: hsl(0,100%,50%);
}
`));
});
