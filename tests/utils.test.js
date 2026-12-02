const { capitalize, sum } = require('../src/utils');

describe('capitalize', () => {
  test('делает первую букву заглавной, остальные строчными', () => {
    expect(capitalize('hELLO')).toBe('Hello');
  });

  test('возвращает пустую строку для пустого ввода', () => {
    expect(capitalize('')).toBe('');
  });
});

describe('sum', () => {
  test('складывает два числа', () => {
    expect(sum(2, 3)).toBe(6);
  });
});