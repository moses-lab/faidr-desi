import { compareStrings } from "@/lib/utils";
import FeatureCard from "./featureCard";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import type { IDRome } from "@/lib/consts";

export default function FeatureKOList(props: {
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
  const [search, setSearch] = useState("");
  const stdSearch = search.trim().toLowerCase();
  const featureIDsAll = useMemo(
    () => Object.keys(featureVector).toSorted(compareStrings),
    [featureVector],
  );
  const featureIDsFiltered = useMemo(
    () =>
      stdSearch.length > 0
        ? featureIDsAll.filter((f) => f.toLowerCase().includes(stdSearch))
        : featureIDsAll,
    [featureIDsAll, stdSearch],
  );

  return (
    <div className="flex flex-col">
      <Input
        placeholder="Search"
        className="rounded-none focus-visible:ring-0 focus-visible:border-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="not-sm:flex not-sm:flex-col sm:grid sm:grid-cols-2 max-h-50 border p-1.5 gap-1 overflow-y-scroll">
        {featureIDsFiltered.map((f) => (
          <li key={f}>
            <FeatureCard
              disabled={disabled}
              featureID={f}
              inputFValue={featureVector[f]}
              extremumFValues={featureExtremums[f]}
              targetFValueState={[
                featureTargets[f],
                (value) =>
                  setFeatureTargets({
                    ...featureTargets,
                    [f]: value,
                  }),
              ]}
              idrome={idrome}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
