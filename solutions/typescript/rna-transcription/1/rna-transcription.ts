export function toRna(dnaName: string): string {
  const dnaMap: Record<string, string> = {
    G: "C",
    C: "G",
    T: "A",
    A: "U"
  };

  let result = "";

  for (const dna of dnaName) {
    const rnaCode = dnaMap[dna];

    if (rnaCode === undefined) {
      throw new Error("Invalid input DNA.");
    }

    result += rnaCode;
  }

  return result;
}