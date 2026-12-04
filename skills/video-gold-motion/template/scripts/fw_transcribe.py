# Nhận dạng giọng bằng faster-whisper (dự phòng khi whisper.cpp không tải được), xuất JSON giống whisper.cpp cho scripts/align.mjs.
# Usage: python -I scripts/fw_transcribe.py <modelDir> <voice-16k-mono.wav> <whisper-raw.json> <whisper.txt>
import json, sys, wave
import numpy as np
from faster_whisper import WhisperModel

model_dir, wav, out_json, out_txt = sys.argv[1:5]
model = WhisperModel(model_dir, device="cpu", compute_type="int8")
w_ = wave.open(wav)
audio = np.frombuffer(w_.readframes(w_.getnframes()), np.int16).astype(np.float32) / 32768.0
segments, info = model.transcribe(audio, language="vi", word_timestamps=True, beam_size=5,
                                  vad_filter=False, condition_on_previous_text=True)
out, lines = [], []
for seg in segments:
    toks = [{"text": " " + w.word.strip(),
             "offsets": {"from": int(w.start * 1000), "to": int(w.end * 1000)}}
            for w in (seg.words or []) if w.word.strip()]
    out.append({"text": seg.text, "offsets": {"from": int(seg.start * 1000), "to": int(seg.end * 1000)}, "tokens": toks})
    lines.append(f"[{seg.start:7.2f}-{seg.end:7.2f}] {seg.text.strip()}")
    print(lines[-1], flush=True)
json.dump({"transcription": out}, open(out_json, "w", encoding="utf8"), ensure_ascii=False, indent=1)
open(out_txt, "w", encoding="utf8").write("\n".join(lines))
print("segments:", len(out))
