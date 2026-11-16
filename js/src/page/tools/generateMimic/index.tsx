import { useMemo, useState } from "react";
import { checkAllFeatures, cn } from "@/lib/utils";
import { NormalError, UnexpectedError } from "@/components/errors";
import { FEATURE_CONFIGURATION, type IDRome } from "@/lib/consts";
import useFeaturizeEndpoint from "@/backend/apis/featurize";
import IdromePicker from "@/components/idromePicker";
import Header from "./header";
import { parseRngHint, validateTargetLen } from "./advancedOptions/utils";
import GenerateMimicActiveJob from "./activeJob";
import { Button } from "@/components/ui/button";
import Faqs from "./faqs";
import AdvancedOptions from "./advancedOptions";

export default function GenerateMimic(props: {
  sequence: string;
  featureConfiguration: unknown;
  featureWeights: Record<string, number>;
  freezeInputsState: [boolean, (_: boolean) => void];
  idromeState: [IDRome, (_: IDRome) => void];
}) {
  const {
    sequence,
    featureConfiguration,
    featureWeights,
    freezeInputsState: [freezeInputs, setFreezeInputs],
    idromeState,
  } = props;
  const [reqTimestamp, setReqTimestamp] = useState(() => Date.now());
  const [rngHint, setRngHint] = useState("");
  const [targetLenText, setTargetLenText] = useState("");
  const rngInfo = parseRngHint(rngHint, reqTimestamp);
  const { rngSeed } = rngInfo;
  const rng = { seed: rngSeed };
  const { featurizationError, featurized } = useFeaturizeEndpoint({
    sequence,
    featureConfiguration: FEATURE_CONFIGURATION,
  });
  const { checkError } = useMemo(
    () => checkAllFeatures(featurized),
    [featurized],
  );
  if (featurizationError) {
    return (
      <UnexpectedError
        while="computing sequence features of your input sequence"
        error={featurizationError}
      ></UnexpectedError>
    );
  }
  if (checkError) {
    return (
      <NormalError
        title="We're sorry! We cannot design mimics of your inputted sequence."
        message={`Some sequence features could not be computed: ${checkError}`}
      />
    );
  }
  const targetLenR = validateTargetLen(targetLenText);
  const inputError = targetLenR.case === "err" ? `Please choose a different target length\n(${targetLenR.msg})` : null;
  const hasActiveJob = freezeInputs;
  const setActiveJob = setFreezeInputs;
  return (
    <div className="flex flex-col gap-2">
      <Header />
      <IdromePicker
        disabled={freezeInputs}
        forKO={false}
        idromeState={idromeState}
      ></IdromePicker>
      <AdvancedOptions
        disabled={freezeInputs}
        rngHintState={[rngHint, setRngHint]}
        rngSeed={rngSeed}
        targetSequenceLen={sequence.length}
        targetLenTextState={[targetLenText, setTargetLenText]}
      ></AdvancedOptions>
      <div className="flex flex-col gap-2 p-4 border rounded-md border-primary">
        <p className="font-bold underline">Submit your design job</p>
        <p className="text-muted-foreground">
          Once you have selected your IDRome and input sequence, click the
          button below to get your designed feature mimic sequence.
        </p>
        <Button
          onClick={() => {
            setActiveJob(true);
            setReqTimestamp(Date.now());
          }}
          disabled={freezeInputs || targetLenR.case === "err"}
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
        <GenerateMimicActiveJob
          sequence={sequence}
          featureConfiguration={featureConfiguration}
          featureWeights={featureWeights}
          rng={rng}
          targetLen={targetLenR.data!}
          reqTimestamp={reqTimestamp}
        ></GenerateMimicActiveJob>
      ) : (
        <div
          className={cn(
            "p-4 border rounded-md border-input text-muted-foreground whitespace-pre-line",
            inputError && "text-destructive",
          )}
        >
          {inputError || "Click the button above and design results will be displayed here."}
        </div>
      )}
      <Faqs />
    </div>
  );
}
