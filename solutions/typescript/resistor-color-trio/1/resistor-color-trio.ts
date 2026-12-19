export function decodedResistorValue(colorBands: string[]): string {
  const colorCodeMap: Record<string, number> = {
    black: 0,
    brown: 1,
    red: 2,
    orange: 3,
    yellow: 4,
    green: 5,
    blue: 6,
    violet: 7,
    grey: 8,
    white: 9
  };

  const firstDigit = colorCodeMap[colorBands[0]];
  const secondDigit = colorCodeMap[colorBands[1]];
  const exponent = colorCodeMap[colorBands[2]];

  const resistanceInOhms =
    (firstDigit * 10 + secondDigit) * 10 ** exponent;

  if (resistanceInOhms >= 1_000_000_000) {
    return `${resistanceInOhms / 1_000_000_000} gigaohms`;
  } else if (resistanceInOhms >= 1_000_000) {
    return `${resistanceInOhms / 1_000_000} megaohms`;
  } else if (resistanceInOhms >= 1_000) {
    return `${resistanceInOhms / 1_000} kiloohms`;
  } else {
    return `${resistanceInOhms} ohms`;
  }
}