export function format(name: unknown, number: unknown): string {
  const customerNumber = Number(number);
  const suffix = getOrdinalSuffix(customerNumber);

  return `${name}, you are the ${customerNumber}${suffix} customer we serve today. Thank you!`;
}

const getOrdinalSuffix = (num: number): string => {
  const lastDigit = num % 10;
  const lastTwoDigits = num % 100;

  if ([11, 12, 13].includes(lastTwoDigits)) {
    return "th";
  }

  const suffixMap: Record<number, string> = {
    1: "st",
    2: "nd",
    3: "rd"
  };

  return suffixMap[lastDigit] ?? "th";
};