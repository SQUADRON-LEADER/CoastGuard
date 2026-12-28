/** A report can be verified only when its four ratings average at least 3 of 5 */
export const canVerify = (ratings: number[]) =>
  ratings.length === 4 && ratings.every(r => r >= 1) && ratings.reduce((a, b) => a + b, 0) / 4 >= 3;
