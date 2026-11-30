/**
 * Assuming two feature vectors with the same features,
 * find which features are different.
 */
export function findFeaturesDifferent(
  fvA: Record<string, number>,
  fvB: Record<string, number>,
) {
  const r = [];
  for (const [f, vA] of Object.entries(fvA)) {
    const vB = fvB[f];
    if (typeof vB !== "number") {
        throw new Error(`could not find feature ${f}, got: ${vB}`)
    }
    if (vA !== vB) {
        r.push(f);
    }
  }
  return r;
}
