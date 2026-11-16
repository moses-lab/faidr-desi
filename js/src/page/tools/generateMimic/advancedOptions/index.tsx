import { cn } from "@/lib/utils";
import RngPicker from "./rngPicker";
import TargetLenPicker from "./targetLenPicker";

export default function AdvancedOptions(props: {
  disabled: boolean;
  rngHintState: [string, (_: string) => void];
  rngSeed: number;
  targetSequenceLen: number;
  targetLenTextState: [string, (_: string) => void];
}) {
  const { disabled, rngHintState, rngSeed, targetSequenceLen, targetLenTextState } =
    props;
  return (
    <div
      className={cn(
        "border rounded-md p-4",
        disabled ? "border-input opacity-50" : "border-primary",
      )}
    >
      <details>
        <summary className="text-sm cursor-pointer text-muted-foreground hover:text-foreground">
          Advanced options
        </summary>
        <div className="mt-2 flex flex-col sm:flex-row gap-2">
          <RngPicker
            disabled={disabled}
            rngHintState={rngHintState}
            rngSeed={rngSeed}
          ></RngPicker>
          <TargetLenPicker
            targetSequenceLen={targetSequenceLen}
            targetLenTextState={targetLenTextState}
          ></TargetLenPicker>
        </div>
      </details>
    </div>
  );
}
