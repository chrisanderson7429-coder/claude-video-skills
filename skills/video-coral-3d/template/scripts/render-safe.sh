#!/bin/bash
# Render bản cuối không bị khung lỗi: chia video thành nhiều phần, mỗi phần một trình duyệt CHỈ MỘT TAB (--concurrency=1), rồi nối lại và ghép tiếng.
# Render nhiều tab trong một trình duyệt (--concurrency=4) hay chụp lúc tab vẽ dở: mất vật hoặc bị cắt ngang đúng 1 khung.
# Usage: bash scripts/render-safe.sh <CompositionId> <ra.mp4> <thư mục bundle> [trình duyệt] [số phần=4]
set -euo pipefail
ID=$1; OUT=$2; BUNDLE=$3; BROWSER=${4:-}; N=${5:-4}
B=(); [ -n "$BROWSER" ] && B=(--browser-executable="$BROWSER")
T=$(mktemp -d "$(dirname "$OUT")/render-XXXXXX")
TOTAL=$(npx remotion compositions "$BUNDLE" "${B[@]}" 2>/dev/null | awk -v id="$ID" '$1==id{print $4}')
[[ "$TOTAL" =~ ^[0-9]+$ ]] || { echo "Không đọc được số khung của $ID (nhận: '$TOTAL')"; exit 1; }
pids=()
for ((i = 0; i < N; i++)); do
  a=$((TOTAL * i / N)); b=$((TOTAL * (i + 1) / N - 1))
  npx remotion render "$BUNDLE" "$ID" "$T/p$i.mp4" --frames=$a-$b --concurrency=1 --crf=18 --muted --log=error "${B[@]}" > "$T/p$i.log" 2>&1 & pids+=($!)
  echo "file 'p$i.mp4'" >> "$T/list.txt"
done
npx remotion render "$BUNDLE" "$ID" "$T/a.wav" --codec=wav --log=error "${B[@]}" > "$T/a.log" 2>&1 & pids+=($!)
for p in "${pids[@]}"; do wait "$p" || { echo "Một phần render lỗi, xem $T/*.log"; exit 1; }; done
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -i "$T/a.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "$OUT"
GOT=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$OUT" | tr -d ,)
[ "$GOT" = "$TOTAL" ] || { echo "Thiếu khung: $GOT/$TOTAL"; exit 1; }
rm -r "$T"; echo "Xong $OUT: $GOT khung"
