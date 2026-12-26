const process = require('./utils/process');

it('should leave color functions with variables', () => {
  const source = 'a{color:rgba(var(--rgb), 0.5);border-color:rgba(var(--rgb), var(--alpha, 1));fill:rgb(var(--r), 0, 0);stroke:hsl(var(--h),25%,25%)}';

  return process(source, {from: 'black', to: '#f00'})
    .then(css => expect(css).toBe('a{color:rgba(var(--rgb),0.5);border-color:rgba(var(--rgb),var(--alpha, 1));fill:rgb(var(--r),0,0);stroke:hsl(var(--h),25%,25%)}'));
});
