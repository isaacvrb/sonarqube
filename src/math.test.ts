import { sum } from './math';

describe('sum', () => {
  it('should return the sum of two positive numbers', () => {
    expect(sum(5, 10)).toBe(15);
  });

  it('should return the sum of two negative numbers', () => {
    expect(sum(-3, -7)).toBe(-10);
  });

  it('should return the sum when one number is zero', () => {
    expect(sum(0, 5)).toBe(5);
    expect(sum(5, 0)).toBe(5);
  });

  it('should return zero when both numbers are zero', () => {
    expect(sum(0, 0)).toBe(0);
  });
});
