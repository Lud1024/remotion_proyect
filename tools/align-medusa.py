"""Optional local transcription. Produces review candidate only; does not modify the edit."""
import json, pathlib, re, unicodedata, difflib
from faster_whisper import WhisperModel
root=pathlib.Path("src/episodes/medusa")
data=json.loads((root/"captions.json").read_text(encoding="utf-8"))
def norm(s):
    return re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",s.lower()))
model=WhisperModel("small",device="cpu",compute_type="int8")
segments,_=model.transcribe("public/audio/medusa/narration.mp3",language="es",word_timestamps=True,vad_filter=False)
rec=[dict(text=w.word.strip(),startMs=round(w.start*1000),endMs=round(w.end*1000)) for s in segments for w in s.words if w.word.strip()]
expected=data["words"]
match=difflib.SequenceMatcher(a=[norm(w["text"]) for w in expected],b=[norm(w["text"]) for w in rec],autojunk=False)
candidate=[dict(w,recognized=False) for w in expected]
for block in match.get_matching_blocks():
    for i in range(block.size):
        a,b=block.a+i,block.b+i
        candidate[a].update(startMs=rec[b]["startMs"],endMs=rec[b]["endMs"],recognized=True)
pathlib.Path("qa/medusa-caption-candidate.json").write_text(json.dumps(dict(method="faster-whisper small",verifiedPhonetic=False,sourceSha=data["sourceSha"],words=candidate,recognizedWords=rec),ensure_ascii=False,indent=2),encoding="utf-8")
print("Coincidencias:",sum(w["recognized"] for w in candidate),"/",len(expected),"; revisar antes de modificar el montaje.")
