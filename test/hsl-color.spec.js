const assert = require('node:assert/strict');
const { it } = require('node:test');
const process = require('./utils/process');

it('should alter hsl colors', () => {
  const source = `
div {
  color: hsl(0,0%,0%);
}
`;

  return process(source, {from: 'black', to: 'hsl(0,100%,50%)'})
    .then(result => assert.equal(result, `
div {
  color: hsl(0,100%,50%);
}
`));
});

it('should alter hsl color in a complex value', () => {
  const source = `
div {
  color: hsl(0,0%,0%);
  border: 1px solid hsl(0,0%,100%);
  outline: 1px solid hsl(0,0%,0%);
}
`;

  return process(source, {from: 'black', to: 'hsl(0,100%,50%)'})
    .then(result => assert.equal(result, `
div {
  color: hsl(0,100%,50%);
  border: 1px solid hsl(0,0%,100%);
  outline: 1px solid hsl(0,100%,50%);
}
`));
});
