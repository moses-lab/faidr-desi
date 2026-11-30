import { FEATURE_MINIMUMS, FEATURE_WEIGHTS, type IDRome } from "@/lib/consts";
import GenerateKOAreaV1_0 from "./v1.0";

export default function GenerateKOArea(props: {
  sequence: string;
  featureConfiguration: unknown;
  freezeInputsState: [boolean, (_: boolean) => void];
  idromeState: [IDRome, (_: IDRome) => void];
}) {
  const {
    sequence,
    featureConfiguration,
    freezeInputsState,
    idromeState: [idrome, setIDRome],
  } = props;
  return (
    <GenerateKOAreaV1_0
      sequence={sequence}
      featureConfiguration={featureConfiguration}
      freezeInputsState={freezeInputsState}
      idromeState={[idrome, setIDRome]}
      KOFeatureTargets={FEATURE_MINIMUMS[idrome]}
      featureWeights={FEATURE_WEIGHTS[idrome]}
    />
  );
}
