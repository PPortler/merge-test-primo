import { merge } from "../src/merge";

test("merge 3 arrays correctly", () => {
  const c1 = [1, 3, 5];
  const c2 = [10, 8, 6];
  const c3 = [2, 4, 7];

  const result = merge(c1, c2, c3);

  expect(result).toEqual([1,2,3,4,5,6,7,8,10]);
});
