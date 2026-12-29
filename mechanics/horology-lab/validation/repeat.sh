#!/bin/sh
# Run in horology-lab. Supply an empty directory for the large traces.
set -eu
out=${1:?supply output directory}
mkdir "$out"
c++ -std=c++17 -O3 -ffp-contract=off validation/long-m3.cpp -o "$out/m3"
node validation/seed.mjs > "$out/start"
for scale in 1 2 4
do
  case "$scale" in
    1) id=s1 ;;
    2) id=s2 ;;
    4) id=s3 ;;
  esac
  TRACE="$out/$id.csv" "$out/m3" 691200 "$scale" "$out/$id.bin" < "$out/start" > "$out/$id.jsonl"
done
TIGHT=1 TRACE="$out/s4.csv" "$out/m3" 691200 4 < "$out/start" > "$out/s4.jsonl"
python3 validation/compare.py "$out" > "$out/compare.jsonl"
"$out/m3" 710000 4 "$out/s3.bin" extend < "$out/start" > "$out/extend.jsonl"
node validation/floor.mjs "$out/extend.jsonl" > "$out/floor.txt"
