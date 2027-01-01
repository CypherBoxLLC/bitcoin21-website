// English words for the market data. src/data/markets.json is rewritten by scripts/fetch-markets.mjs
// before every build, so the English lines live here, keyed by the stock symbol.
// A symbol missing here stops the build, so no Arabic slips onto an English page.

const stockNotes: Record<string, string> = {
  MSTR: 'Largest corporate holder of Bitcoin',
  COIN: 'US exchange',
  XYZ: "Jack Dorsey's payments company",
  MARA: 'Mining',
  RIOT: 'Mining',
  CLSK: 'Mining',
  HUT: 'Mining and infrastructure',
  GLXY: 'Financial services and mining',
  '3350.T': 'Bitcoin treasury in Japan',
  XXI: 'US Bitcoin treasury',
};

export const stockNote = (symbol: string) => {
  const note = stockNotes[symbol];
  if (!note) throw new Error(`No English note for the stock ${symbol} in src/data/markets-en.ts`);
  return note;
};
