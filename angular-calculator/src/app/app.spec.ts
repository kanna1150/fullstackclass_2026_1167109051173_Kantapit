import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  function run(a: string, operator: string, b: string) {
    const app = TestBed.createComponent(App).componentInstance;
    app.number1.set(a);
    app.operator.set(operator);
    app.number2.set(b);
    app.calculate();
    return app;
  }

  it('should calculate all operators', () => {
    expect(run('1', '+', '1').histories()).toEqual(['1 + 1 = 2']);
    expect(run('5', '-', '8').histories()).toEqual(['5 - 8 = -3']);
    expect(run('4', '*', '2.5').histories()).toEqual(['4 * 2.5 = 10']);
    expect(run('9', '/', '2').histories()).toEqual(['9 / 2 = 4.5']);
    expect(run('0.1', '+', '0.2').histories()).toEqual(['0.1 + 0.2 = 0.3']);
  });

  it('should reject invalid input', () => {
    for (const app of [
      run('', '+', '1'),
      run('abc', '+', '1'),
      run('1', '%', '1'),
      run('1', '/', '0'),
    ]) {
      expect(app.histories()).toEqual([]);
      expect(app.errorMessage()).not.toBe('');
    }
  });
});
