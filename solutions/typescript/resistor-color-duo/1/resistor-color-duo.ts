export function decodedValue(colors: string[]): number {
  const colorMap: Record<string, number> = {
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

  const color1 = colorMap[colors[0]];
  const color2 = colorMap[colors[1]];

  return color1 * 10 + color2;
}
