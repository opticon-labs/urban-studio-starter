import { describe, expect, test } from 'vitest';
import { extrudeFootprint } from '../../src/shared/extrude';

describe('extrudeFootprint', () => {
  test('구멍 있는 사각형을 바닥·천장·옆면으로 압출한다', () => {
    const outer = [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]];
    const hole = [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]];
    const m = extrudeFootprint({ type: 'Polygon', coordinates: [outer, hole] }, 5, 3);
    // 바닥+천장: 사각형-구멍 = 8삼각형 × 2 = 16, 옆면: (4+4)변 × 2 = 16 → 32 삼각형
    expect(m.indices.length).toBe(32 * 3);
    const ys = new Set<number>();
    for (let i = 1; i < m.positions.length; i += 3) ys.add(Math.round(m.positions[i] * 1000) / 1000);
    expect([...ys].sort()).toEqual([5, 8]);
    // three 좌표: x=E, z=-N → 북쪽 정점(N=10)은 z=-10
    let minZ = Infinity;
    for (let i = 2; i < m.positions.length; i += 3) minZ = Math.min(minZ, m.positions[i]);
    expect(minZ).toBe(-10);
  });

  test('MultiPolygon은 각 폴리곤을 합친다', () => {
    const sq = (dx: number) => [[dx, 0], [dx + 1, 0], [dx + 1, 1], [dx, 1], [dx, 0]];
    const m = extrudeFootprint({ type: 'MultiPolygon', coordinates: [[sq(0)], [sq(5)]] }, 0, 1);
    expect(m.indices.length).toBe(2 * (2 + 2 + 8) * 3);
  });
});
