import { Alert } from "@/components/ui/alert";
import type { FeatureCardData } from "@/types/generateKO";
import Preamble from "./preamble";
import FeatureKOLists from "./featureKOLists";
import { useFeatureMetadataScroller } from "@/contexts/featureMetadataSectionContext";

export default function FeatureKOPicker(props: {
  disabled: boolean;
  featureVector: Record<string, number>;
  KOFeatureTargets: Record<string, number>;
  defaultListState: [FeatureCardData[], (_: FeatureCardData[]) => void];
  KOListState: [FeatureCardData[], (_: FeatureCardData[]) => void];
}) {
  const {
    disabled,
    featureVector,
    KOFeatureTargets,
    defaultListState: [defaultList, setDefaultList],
    KOListState: [KOList, setKOList],
  } = props;
  const scrollToFeatureMetadata = useFeatureMetadataScroller();
  const numFeaturesKO = KOList.length;
  // Nov 30th, 2026
  // --------------
  // (v1.2)
  // used to be div border, but the div with border lives in featureKOPicker top level
  // to allow me to put my version picker in the div
  // now this just returns unbounded react fragments (<></>)
  return (
    <>
      <Preamble />
      <FeatureKOLists
        disabled={disabled}
        defaultListState={[defaultList, setDefaultList]}
        KOListState={[KOList, setKOList]}
        featureVector={featureVector}
        KOFeatureTargets={KOFeatureTargets}
      ></FeatureKOLists>
      <span
        className="text-sm text-muted-foreground hover:underline hover:-translate-y-px"
        onClick={scrollToFeatureMetadata}
      >
        What are these feature names?
      </span>
      <Alert>
        {numFeaturesKO > 0
          ? `Setting ${numFeaturesKO} feature${numFeaturesKO > 1 ? "s" : ""} to IDRome minimum`
          : "Please choose at least one feature to knockout (set to IDRome minimum)"}
      </Alert>
    </>
  );
}
