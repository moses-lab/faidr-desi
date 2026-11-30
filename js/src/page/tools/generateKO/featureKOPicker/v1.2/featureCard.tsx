import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { IDRome } from "@/lib/consts";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function FeatureCard(props: {
  disabled: boolean;
  featureID: string;
  inputFValue: number;
  extremumFValues: { min: number; max: number };
  targetFValueState: [number, (_: number) => void];
  idrome: IDRome;
}) {
  const {
    disabled,
    featureID,
    inputFValue,
    extremumFValues: { min: refMin, max: refMax },
    targetFValueState: [targetFValue, setTargetFValue],
    idrome,
  } = props;
  const selectedForKO = inputFValue !== targetFValue;
  const [customTargetText, setCustomTargetText] = useState("");
  const customTargetR = validateCustomTarget(customTargetText);
  const canUseCustomTarget =
    customTargetR.case === "ok" && customTargetR.data !== null;
  return (
    <Popover>
      <PopoverTrigger className="w-full">
        <div
          className={cn(
            "items-center flex flex-row text-sm rounded-sm px-1.5 hover:-translate-y-px",
            selectedForKO
              ? "text-background bg-primary border-primary"
              : "bg-card border-card",
            disabled && "opacity-70",
          )}
        >
          <div className="flex-1 items-start flex flex-row">
            <span
              className={cn(
                "rounded-sm truncate font-medium text-left px-2 shadow-sm border",
                selectedForKO
                  ? "bg-primary border-accent text-background"
                  : "text-muted-foreground bg-accent",
              )}
            >
              {featureID}
            </span>
          </div>
          <div className="shrink-0 text-xs opacity-70 flex flex-col gap-1 text-right self-right py-1">
            <div>{inputFValue.toPrecision(3)}</div>
            {selectedForKO ? (
              <>
                {"(setting to "}
                {targetFValue.toPrecision(3)}
                {")"}
              </>
            ) : (
              "(no change)"
            )}
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-fit">
        <div className="flex flex-col gap-2">
          <div className="text-center font-semibold">
            Target value for {featureID}
          </div>
          <div className="flex flex-col gap-2 bg-accent p-2 rounded-md">
            <div className="text-center">
              Set to extreme values from {idrome} IDRome
            </div>
            <div className="flex flex-row gap-2 w-full">
              <Button
                className="flex-1 text-xs rounded-sm"
                variant={
                  inputFValue !== refMin && targetFValue === refMin
                    ? "default"
                    : "outline"
                }
                disabled={inputFValue === refMin}
                onClick={() => setTargetFValue(refMin)}
              >
                IDRome min (
                {inputFValue === refMin ? "no change" : refMin.toPrecision(3)})
              </Button>
              <Button
                className="flex-1 text-xs rounded-sm"
                variant={
                  inputFValue !== refMax && targetFValue === refMax
                    ? "default"
                    : "outline"
                }
                disabled={inputFValue === refMax}
                onClick={() => setTargetFValue(refMax)}
              >
                IDRome max (
                {inputFValue === refMax ? "no change" : refMax.toPrecision(3)})
              </Button>
            </div>
            <div className="text-center">OR</div>
            <div className="flex flex-row gap-2 w-full">
              <Input
                className="bg-background rounded-sm"
                type="number"
                aria-invalid={customTargetR.case === "err"}
                aria-errormessage={
                  (customTargetR.case === "err" &&
                    "Please provide valid number") ||
                  undefined
                }
                placeholder="Enter feature value"
                value={customTargetText}
                onChange={(e) => setCustomTargetText(e.target.value)}
              ></Input>
              <Button
                className="text-xs rounded-sm"
                disabled={!canUseCustomTarget}
                variant={canUseCustomTarget ? "default" : "outline"}
                onClick={() => {
                  if (typeof customTargetR.data === "number") {
                    setTargetFValue(customTargetR.data);
                    setCustomTargetText("");
                  }
                }}
              >
                Use custom value
              </Button>
            </div>
          </div>
          <Button
            disabled={!selectedForKO}
            className="text-xs rounded-sm"
            variant="destructive"
            onClick={() => setTargetFValue(inputFValue)}
          >
            Reset to original value
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function validateCustomTarget(customTargetText: string) {
  if (customTargetText.length === 0) {
    return {
      case: "ok",
      data: null,
    };
  }
  let x: number;
  try {
    x = Number(customTargetText);
  } catch (_) {
    return {
      case: "err",
    };
  }
  if (!Number.isFinite(x)) {
    return {
      case: "err",
    };
  }
  return {
    case: "ok",
    data: x,
  };
}
