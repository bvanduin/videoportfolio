#!/usr/bin/env bash
# Usage: scripts/compress.sh _source/my-edit.mp4 fragments-of-memory [thumbnail-second]
# Makes a small web copy + a thumbnail. Your original is never touched.
set -e
in="$1"; slug="$2"; ts="${3:-1}"
if [ -z "$in" ] || [ -z "$slug" ]; then echo "Usage: $0 <original-file> <project-slug>"; exit 1; fi
out="assets/video/previews/${slug}.mp4"
ffmpeg -y -i "$in" -vf "scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':-2" -c:v libx264 -crf 24 -preset slow \
  -c:a aac -b:a 128k -movflags +faststart "$out"
ffmpeg -y -ss "$ts" -i "$in" -frames:v 1 -vf "scale='min(640,iw)':-2" "assets/images/thumbnails/${slug}.jpg"
ffmpeg -y -ss "$ts" -i "$in" -frames:v 1 -vf "scale=640:360:force_original_aspect_ratio=increase,crop=640:360" "assets/images/thumbnails/${slug}-wide.jpg"
size=$(wc -c < "$out")
echo "Created $out ($((size/1024/1024)) MB)"
if [ "$size" -gt 30000000 ]; then echo "Note: over 30 MB. Try a higher -crf (26-28) or trim the clip."; fi
if [ "$size" -gt 100000000 ]; then echo "STOP: over 100 MB, GitHub will reject this file."; fi
