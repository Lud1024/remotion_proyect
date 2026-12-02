"""Optional recognition-based refinement. Requires faster-whisper and FFmpeg.
Run from repo root: python tools/align-captions.py
Does not overwrite the production timeline automatically: generates a review candidate.
"""
import json, re, unicodedata, difflib, pathlib
from faster_whisper import WhisperModel
root = pathlib.Path("src/episodes/alejandria")
story = json.loads((root / "story.json").read_text(encoding="utf-8"))
captions = json.loads((root / "captions.json").read_text(encoding="utf-8"))
def norm(s):
    return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()))
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe("public/audio/alejandria/narration.mp3", language="es", word_timestamps=True, vad_filter=False)
recognized = [dict(text=w.word.strip(), startMs=round(w.start*1000), endMs=round(w.end*1000)) for s in segments for w in s.words if w.word.strip()]
expected = captions["words"]
matcher = difflib.SequenceMatcher(a=[norm(w["text"]) for w in expected], b=[norm(w["text"]) for w in recognized], autojunk=False)
matches = {}
for block in matcher.get_matching_blocks():
    for i in range(block.size):
        matches[block.a+i] = recognized[block.b+i]
candidate = []
for i,w in enumerate(expected):
    if i not in matches:
        candidate.append({**w, "recognized": False})
    else:
        m=matches[i]
        candidate.append({**w, "startMs":m["startMs"],"endMs":m["endMs"], "recognized": True})
report = {"method":"faster-whisper small; lexical matching; requires manual review", "sourceSha":captions["sourceSha"], "verifiedPhonetic":False, "matched":len(matches),"total":len(expected),"words":candidate,"recognizedWords":recognized}
for i in range(len(story)):
    ww=[w for w in candidate if w["scene"]==i and w["recognized"]]
    if ww:
        print(i,story[i][3],ww[0]["startMs"]/1000,ww[-1]["endMs"]/1000)
pathlib.Path("qa/caption-candidate.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print("Matched",len(matches),"/",len(expected),"; review qa/caption-candidate.json before replacing captions or cuts.")
