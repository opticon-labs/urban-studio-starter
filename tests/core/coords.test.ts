import { expect, test } from 'vitest';
import { localToThree, threeToLocal } from '../../src/core/geo/coords';

test('로컬(E,N,높이) → three(x,y,z)', () => {
  expect(localToThree([1, 2, 3])).toEqual([1, 3, -2]);
});

test('왕복', () => {
  expect(threeToLocal(localToThree([5, -7, 2]))).toEqual([5, -7, 2]);
});
