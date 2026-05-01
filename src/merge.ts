export function merge(
  c1: number[],
  c2: number[],
  c3: number[]
): number[] {

  const ArrayReverse = (arr: number[]) => {
    const result_reverse: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      result_reverse.push(arr[arr.length - 1 - i]);
    }
    return result_reverse;
  };

  const new_c2 = ArrayReverse(c2);

  const total_collections = [...c1, ...new_c2, ...c3];

  for (let i = 0; i < total_collections.length; i++) {
    for (let j = 0; j < total_collections.length - 1; j++) {
      if (total_collections[j] > total_collections[j+1]) {
        let temp = total_collections[j];
        total_collections[j] = total_collections[j+1];
        total_collections[j+1] = temp;
      }
    }
  }

  return total_collections;
}

// const result = merge(
//   [1, 3, 5],
//   [10, 8, 6],
//   [2, 4, 7]
// );

// console.log(result);