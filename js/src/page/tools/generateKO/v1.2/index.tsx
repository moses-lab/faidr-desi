import { useMemo, useState } from "react";
import useFeaturizeEndpoint from "@/backend/apis/featurize";
import { type IDRome } from "@/lib/consts";
import { checkAllFeatures } from "@/lib/utils";
import { NormalError, UnexpectedError } from "@/components/errors";
import Loading from "@/components/loading";
import IdromePicker from "@/components/idromePicker";
import Header from "../v1.0/header";
import GenerateKOActiveJob from "../v1.0/activeJob";
import FeatureKOPicker from "./featureKOPicker";
import { Button } from "@/components/ui/button";
import Faqs from "../v1.0/faqs";
import { findFeaturesDifferent } from "./utils";

export default function GenerateKOArea(props: {
  sequence: string;
  featureConfiguration: unknown;
  featureWeights: Record<string, number>;
  featureExtremums: Record<string, { min: number; max: number }>;
  freezeInputsState: [boolean, (_: boolean) => void];
  idromeState: [IDRome, (_: IDRome) => void];
}) {
  const {
    sequence,
    featureConfiguration,
    featureWeights,
    featureExtremums,
    freezeInputsState: [freezeInputs, setFreezeInputs],
    idromeState: [idrome, setIDRome],
  } = props;
  const { featurizationError, featurized } = useFeaturizeEndpoint({
    sequence,
    featureConfiguration,
  });
  const { featureVector, checkError } = useMemo(
    () => checkAllFeatures(featurized),
    [featurized],
  );
  const [featureTargets, setFeatureTargets] =
    useState<typeof featureVector>(null);
  const [prevFeatureVector, setPrevFeatureVector] = useState(featureVector);

  if (prevFeatureVector !== featureVector) {
    setPrevFeatureVector(featureVector);
    setFeatureTargets(featureVector);
  }
  const [reqTimestamp, setReqTimestamp] = useState(() => Date.now());
  const featuresDifferent =
    (featureVector &&
      featureTargets &&
      findFeaturesDifferent(featureVector, featureTargets)) ||
    [];
  const numFeaturesKO = featuresDifferent.length;
  const KOFeatureTargets = featureTargets
    ? Object.fromEntries(
        featuresDifferent.map((featName) => [
          featName,
          featureTargets[featName],
        ]),
      )
    : {};

  const hasActiveJob = freezeInputs;
  const setActiveJob = setFreezeInputs;
  if (featurizationError) {
    return (
      <UnexpectedError
        while="computing sequence features of your input sequence"
        error={featurizationError}
      />
    );
  }
  if (checkError) {
    return (
      <NormalError
        title="We're sorry! We cannot design knockouts of your inputted sequence."
        message={`Some sequence features could not be computed: ${checkError}`}
      />
    );
  }
  if (featureTargets === null || featureVector === null) {
    return (
      <div className="flex flex-col gap-2">
        <Header />
        <Faqs />
        <Loading>Computing input sequence's features</Loading>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <Header />
      <IdromePicker
        disabled={freezeInputs}
        forKO={true}
        idromeState={[idrome, setIDRome]}
      ></IdromePicker>
      <FeatureKOPicker
        featureVector={featureVector}
        featureExtremums={featureExtremums}
        disabled={freezeInputs}
        featureTargetsState={[featureTargets, setFeatureTargets]}
        idrome={idrome}
      ></FeatureKOPicker>
      <div className="flex flex-col gap-2 p-4 border rounded-md border-primary">
        <p className="font-bold underline">Submit your design job</p>
        <p className="text-muted-foreground">
          Once you have selected your IDRome, input sequence, and features to
          knockout, click the button below to get your designed knockout
          sequence.
        </p>
        <Button
          onClick={() => {
            setActiveJob(true);
            setReqTimestamp(Date.now());
          }}
          disabled={numFeaturesKO === 0 || freezeInputs}
        >
          Click to design
        </Button>
        {hasActiveJob && (
          <Button onClick={() => setActiveJob(false)}>
            Change your design job (go back)
          </Button>
        )}
      </div>
      {hasActiveJob ? (
        <GenerateKOActiveJob
          sequence={sequence}
          featureConfiguration={featureConfiguration}
          initialFeatureVector={featureVector}
          KOFeatureTargets={KOFeatureTargets}
          featureWeights={featureWeights}
          featureTargets={featureTargets}
          reqTimestamp={reqTimestamp}
          idrome={idrome}
        ></GenerateKOActiveJob>
      ) : (
        <div className="p-4 border rounded-md border-input text-muted-foreground">
          {numFeaturesKO > 0
            ? "Click the button above and design results will be displayed here."
            : "Design results will be displayed here once you choose some features to knockout."}
        </div>
      )}
      <Faqs />
    </div>
  );
}
