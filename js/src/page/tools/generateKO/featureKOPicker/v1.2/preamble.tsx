export default function Preamble() {
  return (
    <div className="flex flex-col text-justify text-muted-foreground gap-2">
      Click each of the features you want to "knock out" (change the value of).
      The greedy optimizer will try and preserve all the other features which
      say "no change".
    </div>
  );
}
