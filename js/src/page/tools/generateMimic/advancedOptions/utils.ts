import { MIN_SEQUENCE_LENGTH } from "@/lib/consts";

export function parseRngHint(rngHint: string, timestamp: number) {
  const rngHintParsed = Number.parseInt(rngHint);
  const usingTimestampForRng = Number.isNaN(rngHintParsed);
  const maxInt = 2 ** 32;
  if (usingTimestampForRng) {
    return {
      usingTimestampForRng: true as const,
      rngSeed: timestamp % maxInt,
    };
  }
  const overflow = rngHintParsed >= maxInt;
  const underflow = rngHintParsed < 0;
  const rngSeed = ((rngHintParsed % maxInt) + maxInt) % maxInt;
  return {
    usingTimestampForRng: false as const,
    rngSeed,
    overflow,
    underflow,
  };
}
export function validateTargetLen(text: string) {
  if (text.length === 0) {
    return {
      case: "ok",
      data: null,
    };
  }
  let x = null;
  try {
    x = Number(text);
  } catch (e) {
    return {
      case: "err",
      msg: `${e}`,
    };
  }
  if (!(Number.isInteger(x) && x > 0)) {
    return {
      case: "err",
      msg: "Target length is not a positive integer",
    };
  }
  if (x < MIN_SEQUENCE_LENGTH) {
    return {
      case: "err",
      msg: "Target length is too small",
    };
  }
  if (x > 65536) {
    return {
      case: "err",
      msg: "Target length is too large",
    };
  }
  return {
    case: "ok",
    data: x,
  };
}
