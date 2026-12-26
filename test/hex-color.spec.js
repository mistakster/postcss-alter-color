const assert = require('node:assert/strict');
const { it } = require('node:test');
const process = require('./utils/process');

it('should alter short hex colors', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: '#f00'})
    .then(result => assert.equal(result, `
div {
  color: #f00;
}
`));
});

it('should replace a short hex with full hex color', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: '#ff3fe0'})
    .then(result => assert.equal(result, `
div {
  color: #ff3fe0;
}
`));
});

it('should replace a short hex color in a complex value', () => {
  const source = `
div {
  color: #000;
  border: 1px solid #fff;
  outline: 1px solid #000
}
`;

  return process(source, {from: 'black', to: '#f00'})
    .then(result => assert.equal(result, `
div {
  color: #f00;
  border: 1px solid #fff;
  outline: 1px solid #f00
}
`));
});

it('should alter full hex colors', () => {
  const source = `
div {
  color: #000000;
}
`;

  return process(source, {from: 'black', to: '#ff3fe0'})
    .then(result => assert.equal(result, `
div {
  color: #ff3fe0;
}
`));
});

it('should alter a full hex color in a complex value', () => {
  const source = `
div {
  color: #000000;
  border: 1px solid #ffffff;
  outline: 1px solid #000000;
}`;

  return process(source, {from: 'black', to: '#ff3fe0'})
    .then(result => assert.equal(result, `
div {
  color: #ff3fe0;
  border: 1px solid #ffffff;
  outline: 1px solid #ff3fe0;
}`));
});

it('should use shorter value if it’s possible', () => {
  const source = `
div {
  color: #000000;
}
`;

  return process(source, {from: 'black', to: '#ff0000'})
    .then(result => assert.equal(result, `
div {
  color: #f00;
}
`));
});

it('should replace a hex color with rgb() function', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: 'rgb(55,55,55)'})
    .then(result => assert.equal(result, `
div {
  color: rgb(55,55,55);
}
`));
});

it('should replace a hex color with rgba() function', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: 'rgba(55,55,55,0.5)'})
    .then(result => assert.equal(result, `
div {
  color: rgba(55,55,55,0.5);
}
`));
});

it('should replace a hex color with hsl() function', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: 'hsl(30,67%,17%)'})
    .then(result => assert.equal(result, `
div {
  color: hsl(30,67%,17%);
}
`));
});

it('should replace a hex color with hsla() function', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: 'hsla(30,67%,17%,0.5)'})
    .then(result => assert.equal(result, `
div {
  color: hsla(30,67%,17%,0.5);
}
`));
});

it('should replace a hex color with a keyword', () => {
  const source = `
div {
  color: #000;
}
`;

  return process(source, {from: 'black', to: 'red'})
    .then(result => assert.equal(result, `
div {
  color: red;
}
`));
});
