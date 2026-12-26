const assert = require('node:assert/strict');
const { it } = require('node:test');
const process = require('./utils/process');

it('should alter a color keyword in a single property', () => {
  const source = `
div {
  color: black
}
`;

  return process(source, {from: 'black', to: 'red'})
    .then(result => assert.equal(result, `
div {
  color: red
}
`));
});

it('should replace a color keyword with hex color', () => {
  const source =`
div {
  color: black
}
`;

  return process(source, {from: 'black', to: '#fffeee'})
    .then(result => assert.equal(result, `
div {
  color: #fffeee
}
`));
});

it('should replace a color keyword with short hex color', () => {
  const source = `
div {
  color: black
}
`;

  return process(source, {from: 'black', to: '#79b'})
    .then(result => assert.equal(result, `
div {
  color: #79b
}
`));
});

it('should replace a color keyword with rgb() function', () => {
  const source = `
div {
  color: black;
}
`;

  return process(source, {from: 'black', to: 'rgb(55,55,55)'})
    .then(result => assert.equal(result, `
div {
  color: rgb(55,55,55);
}
`));
});

it('should replace a color keyword with rgba() function', () => {
  const source = `
div {
  color: black;
}
`;

  return process(source, {from: 'black', to: 'rgba(55,55,55,0.5)'})
    .then(result => assert.equal(result, `
div {
  color: rgba(55,55,55,0.5);
}
`));
});

it('should replace a color keyword with hsl() function', () => {
  const source = `
div {
  color: black;
}
`;

  return process(source, {from: 'black', to: 'hsl(30,67%,17%)'})
    .then(result => assert.equal(result, `
div {
  color: hsl(30,67%,17%);
}
`));
});

it('should replace a color keyword with hsla() function', () => {
  const source = `
div {
  color: black;
}
`;

  return process(source, {from: 'black', to: 'hsla(30,67%,17%,0.5)'})
    .then(result => assert.equal(result, `
div {
  color: hsla(30,67%,17%,0.5);
}
`));
});

it('should alter a color keyword in a single property and don’t touch others', () => {
  const source = `
div {
  color: black;
  border: none;
  width: 100%;
  height: 50px;
}
`;

  return process(source, {from: 'black', to: 'red'})
    .then(result => assert.equal(result, `
div {
  color: red;
  border: none;
  width: 100%;
  height: 50px;
}
`));
});

it('should alter a color keyword in the complex values', () => {
  const source = `
div {
  color: black;
  border: 1px solid white;
  outline: 1px solid black
}
`;

  return process(source, {from: 'black', to: 'red'})
    .then(result => assert.equal(result, `
div {
  color: red;
  border: 1px solid white;
  outline: 1px solid red
}
`));
});
