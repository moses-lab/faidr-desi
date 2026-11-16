import { Input } from "@/components/ui/input";
import { validateTargetLen } from "./utils";
import { Alert } from "@/components/ui/alert";

export default function TargetLenPicker(props: {
  targetSequenceLen: number;
  targetLenTextState: [string, (_: string) => void];
}) {
  const {
    targetSequenceLen,
    targetLenTextState: [targetLenText, setTargetLenText],
  } = props;
  const r = validateTargetLen(targetLenText);
  const targetLenDescription =
    r.case === "err"
      ? `Please choose a different target length\n(${r.msg})`
      : r.data
        ? `The designed sequence will be ${r.data} AA long.`
        : `The designed sequence will be the same length as the input sequence (${targetSequenceLen})`;
  return (
    <div className="sm:flex-1 flex flex-col gap-2 rounded-md border border-input p-4">
      <span className="text-start text-md font-bold underline">
        Designed Sequence Length
      </span>
      <span className="text-muted-foreground">
        By default, the feature mimic algorithm assumes you want a designed
        sequence of the same length as the input sequence. If you would like to
        specify a different length for your feature mimic, use the input field
        below.
      </span>
      <Input
        className="bg-background"
        type="number"
        aria-invalid={r.case === "err"}
        placeholder="Enter a positive integer"
        value={targetLenText}
        onChange={(e) => setTargetLenText(e.target.value)}
      ></Input>

      <Alert
        variant={r.case === "err" ? "destructive" : "default"}
        className="mt-auto"
      >
        <span className="whitespace-pre-line">{targetLenDescription}</span>
      </Alert>
    </div>
  );
}
