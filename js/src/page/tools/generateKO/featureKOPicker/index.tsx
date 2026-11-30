import { cn, compareStrings, findFeaturesDifferent } from "@/lib/utils";
import { useState } from "react";
import FeatureKOPickerV1_0 from "./v1.0";
import FeatureKOPickerV1_2 from "./v1.2";
import type { FeatureCardData } from "@/types/generateKO";
import { FEATURE_EXTREMUMS, type IDRome } from "@/lib/consts";
import { Switch } from "@/components/ui/switch";

export default function FeatureKOPicker(props: {
  disabled: boolean;
  featureVector: Record<string, number>;
  featureTargetsState: [
    Record<string, number>,
    (_: Record<string, number>) => void,
  ];
  idrome: IDRome;
}) {
  const {
    disabled,
    featureVector,
    featureTargetsState: [featureTargets, setFeatureTargets],
    idrome,
  } = props;
  const [componentVer, setComponentVer] = useState<1.0 | 1.2>(1.2);
  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-4 border rounded-md",
        disabled ? "border-input opacity-50" : "border-primary",
      )}
    >
      <div className="flex flex-row gap-2 items-center">
        <p className="flex-1 text-left text-foreground text-md font-bold underline">
          Pick features to knockout
        </p>
        <p className="text-right text-muted-foreground text-sm">
          {componentVer === 1.0
            ? "Using old feature knockout UI"
            : "Use old feature knockout UI"}
        </p>
        <Switch
          className="data-checked:bg-muted-foreground data-unchecked:bg-muted-foreground"
          disabled={disabled}
          onCheckedChange={(checked) => {
            setFeatureTargets(featureVector);
            setComponentVer(checked ? 1.0 : 1.2);
          }}
        ></Switch>
      </div>
      {componentVer === 1.0 && (
        <FeatureKOPickerV1_0_StateWrapper
          disabled={disabled}
          featureVector={featureVector}
          featureTargetsState={[featureTargets, setFeatureTargets]}
        ></FeatureKOPickerV1_0_StateWrapper>
      )}
      {componentVer === 1.2 && (
        <FeatureKOPickerV1_2
          disabled={disabled}
          featureVector={featureVector}
          featureExtremums={FEATURE_EXTREMUMS[idrome]}
          featureTargetsState={[featureTargets, setFeatureTargets]}
          idrome={idrome}
        ></FeatureKOPickerV1_2>
      )}
    </div>
  );
}
function FeatureKOPickerV1_0_StateWrapper(props: {
  disabled: boolean;
  featureVector: Record<string, number>;
  featureTargetsState: [
    Record<string, number>,
    (_: Record<string, number>) => void,
  ];
}) {
  const {
    disabled,
    featureVector,
    featureTargetsState: [featureTargets, setFeatureTargets],
  } = props;
  const featuresDifferent =
    (featureVector &&
      featureTargets &&
      findFeaturesDifferent(featureVector, featureTargets)) ||
    [];
  const KOFeatureTargets = featureTargets
    ? Object.fromEntries(
        featuresDifferent.map((featName) => [
          featName,
          featureTargets[featName],
        ]),
      )
    : {};
  const [defaultList, setDefaultList] = useState(() =>
    Object.entries(featureVector)
      .map(([featureID, value]) => ({
        selected: false,
        propKey: featureID,
        searchKey: featureID,
        value,
      }))
      .sort((a, b) => compareStrings(a.searchKey, b.searchKey)),
  );
  const [KOList, setKOList_] = useState<FeatureCardData[]>([]);
  const setKOList = (l: FeatureCardData[]) => {
    const KOFeatures = new Set(KOList.map((i) => i.propKey));
    const newFeatureTargets = Object.fromEntries(
      Object.entries(featureVector).map(([id, val]) => [
        id,
        KOFeatures.has(id) ? KOFeatureTargets[id] : val,
      ]),
    );
    setFeatureTargets(newFeatureTargets);
    setKOList_(l);
  };
  return (
    <FeatureKOPickerV1_0
      disabled={disabled}
      defaultListState={[defaultList, setDefaultList]}
      KOListState={[KOList, setKOList]}
      KOFeatureTargets={KOFeatureTargets}
      featureVector={featureVector}
    ></FeatureKOPickerV1_0>
  );
}
