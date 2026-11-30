import { Alert } from "@/components/ui/alert";
import Preamble from "./preamble";
import FeatureKOList from "./featureKOList";
import { useFeatureMetadataScroller } from "@/contexts/featureMetadataSectionContext";
import { findFeaturesDifferent } from "@/lib/utils";
import type { IDRome } from "@/lib/consts";

export default function FeatureKOPicker(props: {
  disabled: boolean;
  featureVector: Record<string, number>;
  featureExtremums: Record<string, { min: number; max: number }>;
  featureTargetsState: [
    Record<string, number>,
    (_: Record<string, number>) => void,
  ];
  idrome: IDRome;
}) {
  const {
    disabled,
    featureVector,
    featureExtremums,
    featureTargetsState: [featureTargets, setFeatureTargets],
    idrome,
  } = props;
  const scrollToFeatureMetadata = useFeatureMetadataScroller();
  const featuresDifferent = featureTargets
    ? findFeaturesDifferent(featureVector, featureTargets)
    : [];
  const numFeaturesKO = featuresDifferent.length;
  // Nov 30th, 2026
  // --------------
  // (v1.2)
  // used to be div border, but the div with border lives in featureKOPicker top level
  // to allow me to put my version picker in the div
  // now this just returns unbounded react fragments (<></>)
  return (
    <>
      <Preamble />
      <FeatureKOList
        disabled={disabled}
        featureVector={featureVector}
        featureExtremums={featureExtremums}
        featureTargetsState={[featureTargets, setFeatureTargets]}
        idrome={idrome}
      ></FeatureKOList>
      <span
        className="text-sm text-muted-foreground hover:underline hover:-translate-y-px"
        onClick={scrollToFeatureMetadata}
      >
        What are these feature names?
      </span>
      <Alert>
        {numFeaturesKO > 0
          ? `Changing ${numFeaturesKO} feature${numFeaturesKO > 1 ? "s" : ""} in input sequence`
          : "Please choose at least one feature to knockout (change the value of)"}
      </Alert>
    </>
  );
}
