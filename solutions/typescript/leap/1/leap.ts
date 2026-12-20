export function isLeap(year: number): boolean {
  if (isDivisibleBy(year, 400)) {
    return true;
  }

  if (isDivisibleBy(year, 100)) {
    return false;
  }

  return isDivisibleBy(year, 4);
}

const isDivisibleBy = (num: number, divisor: number): boolean => {
  return num % divisor === 0;
};