#!/usr/bin/env python3
"""Builds the voice-over for a lesson video (the Watch tab).

Reads   scripts/videos/<lesson id>.json   (what Ram-sey says: "say" is spoken, "cap" is the caption)
Writes  docs/videos/<lesson id>.mp3       (the voice-over)
        docs/videos/<lesson id>.json      (line timings, chapters, quiz pauses and a loudness track for lip-sync)
The animation itself is code: docs/videos/<lesson id>.js, played by docs/video.js.

Needs Piper text-to-speech and ffmpeg:
    python3 -m venv .tts && .tts/bin/pip install piper-tts
    .tts/bin/python scripts/make-video.py lesson-27-a4-3-wlan-protection
Install faster-whisper too (.tts/bin/pip install faster-whisper) and each line is checked by transcribing it,
keeping the clearest of up to 4 takes; lines that still sound unclear are flagged so their "say" can be re-spelt.
The voice model named in the script (Ram-sey: en_GB-northern_english_male-medium, CC BY-SA 4.0) downloads once to ~/.cache/studyhub-voices.
"""
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import urllib.request
import wave
from pathlib import Path

import numpy as np
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parent.parent
VOICES = {
    "en_GB-cori-high": "en/en_GB/cori/high/en_GB-cori-high",
    # Ram-sey's voice since the owner chose it: a calm Northern English man. Licence CC BY-SA 4.0 (trained on
    # OpenSLR 83, the Google crowdsourced UK and Ireland English dialect recordings), so the site credits it.
    "en_GB-northern_english_male-medium": "en/en_GB/northern_english_male/medium/en_GB-northern_english_male-medium",
}
GAP, CHAPTER_GAP, LEAD_IN, TAIL = 0.35, 0.9, 0.5, 1.2  # seconds of silence
ENV_STEP = 0.04  # the lip-sync track has one value every 40 ms
# A calm, steady delivery at the voice's natural pace (the owner picked this from samples).
STYLE = SynthesisConfig(length_scale=1.0, noise_scale=0.6, noise_w_scale=0.75)


# How Ram-sey's voice should say things that it mispronounces when read as written. Scripts are written like the
# captions (proper spellings: WPA2, VPN, SSID) and turned into speech with these. Checked by transcribing the audio.
# Acronyms read letter by letter work best as "W, P, A". A line can still give its own "say" to override.
SAY = [
    (r"\bRam-sey\b", "Ramsey"), (r"\bWPA3\b", "W, P, A, three"), (r"\bWPA2\b", "W, P, A, two"), (r"\bE2EE\b", "end to end encryption"),
    (r"\bDDR5\b", "D, D, R, five"), (r"\b2FA\b", "two factor"), (r"\bWLANs?\b", "double-you lan"), (r"\bDDoS\b", "dee doss"), (r"\bDoS\b", "doss"),
    (r"\bIoT\b", "I, O, T"), (r"\bLANs?\b", "lan"), (r"\bWANs?\b", "W, A, N"), (r"\bSANs?\b", "san"), (r"\bPANs?\b", "pan"), (r"\bIEEE\b", "I, triple E"), (r"\b802\.11\b", "eight oh two dot eleven"), (r"\b802\.3\b", "eight oh two dot three"), (r"\bNotPetya\b", "Not Pet-yah"), (r"\bMaersk\b", "Mursk"), (r"\bAPIs\b", "A, P, Is"), (r"\bIaaS\b", "I, A, A, S"), (r"\bPaaS\b", "pass"), (r"\bSaaS\b", "sass"), (r"\bRuBAC\b", "roo back"), (r"\bRBAC\b", "R, back"),
    (r"\bDAC\b", "dack"), (r"\bSQL\b", "sequel"), (r"\bOWASP\b", "oh wasp"), (r"\bNIST\b", "nist"), (r"\bTOR\b", "tor"), (r"\bPIN\b", "pin"),
    (r"\b[Cc]hecksums?\b", lambda m: m.group(0)[0] + "heck sum" + ("s" if m.group(0).endswith("s") else "")), (r"\b([Zz])ero-day\b", r"\1ero day"),
    (r"\bMAC\b", "mac"), (r"\bOR\b", "or"), (r"\bAND\b", "and"), (r"\bNOT\b", "not"), (r"\bINSIDE\b", "inside"), (r"\bBEFORE\b", "before"), (r"\bRAID\b", "raid"), (r"\bNAS\b", "nas"), (r"\bISO\b", "eye so"), (r"\bVMs\b", "V, Ms"), (r"\bPCs\b", "P, Cs"), (r"\bIDs\b", "I, Ds"),
    (r"\be\.g\.", "for example"), (r"\bi\.e\.", "that is"), (r"\bvs\.?\b", "versus"), (r"&", "and"),
    (r"£([0-9][0-9,.]*)\s*(million|billion|m|bn)?", lambda m: m.group(1) + " " + {"m": "million", "bn": "billion"}.get(m.group(2) or "", m.group(2) or "") + " pounds"),
    (r"([0-9]+)%", r"\1 percent"),
]
_ACRONYM = re.compile(r"\b([A-Z]{2,6})(s?)\b")


def spoken(text):
    for pat, rep in SAY:
        text = re.sub(pat, rep, text)
    # any other ALL-CAPS acronym (GDPR, ICO, VPN, USB, CCTV...) is read letter by letter
    text = _ACRONYM.sub(lambda m: ", ".join(m.group(1)) + (", s" if m.group(2) else "") + ",", text)
    return re.sub(r",\s*([,.?!:;)])", r"\1", text)


def voice_path(name):
    cache = Path.home() / ".cache" / "studyhub-voices"
    cache.mkdir(parents=True, exist_ok=True)
    onnx = cache / f"{name}.onnx"
    for ext in (".onnx", ".onnx.json"):
        f = cache / f"{name}{ext}"
        if not f.exists():
            url = f"https://huggingface.co/rhasspy/piper-voices/resolve/main/{VOICES[name]}{ext}"
            print("Downloading", url)
            urllib.request.urlretrieve(url, f)
    return onnx


def speak(voice, text):
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        with wave.open(tmp.name, "wb") as w:
            voice.synthesize_wav(text, w, syn_config=STYLE)
        with wave.open(tmp.name, "rb") as r:
            rate = r.getframerate()
            pcm = np.frombuffer(r.readframes(r.getnframes()), dtype=np.int16)
    # trim the silence Piper leaves at each end, so the gaps are ours to control
    loud = np.nonzero(np.abs(pcm) > 400)[0]
    if len(loud):
        pcm = pcm[max(0, loud[0] - int(rate * 0.03)): loud[-1] + int(rate * 0.06)]
    return rate, pcm


# Optional self-check: if faster-whisper is installed, each line is spoken up to TRIES times, transcribed, and the
# take that best matches its caption is kept (the voice varies slightly on every run, so a word can come out mushy).
TRIES = 4
try:
    from faster_whisper import WhisperModel
    import difflib, re
    _stt = WhisperModel("small.en", device="cpu", compute_type="int8")
    _words = lambda t: re.sub(r"[^a-z0-9 ]", " ", t.lower().replace("-", " ")).split()

    def clarity(rate, pcm, caption):
        x = pcm.astype(np.float32) / 32768
        if rate != 16000:  # whisper wants 16 kHz
            x = np.interp(np.arange(0, len(x), rate / 16000), np.arange(len(x)), x).astype(np.float32)
        heard = " ".join(seg.text for seg in _stt.transcribe(x, beam_size=5)[0]).strip()
        return difflib.SequenceMatcher(None, _words(caption), _words(heard)).ratio(), heard
except ImportError:
    clarity = None


TAKES = Path.home() / ".cache" / "studyhub-voices" / "takes"


def best_take(voice, ln, voice_name=""):
    key = hashlib.sha1(f"{voice_name}|{STYLE.length_scale}|{ln['say']}|{ln['cap']}".encode()).hexdigest()[:16]
    cached = TAKES / f"{key}.npz"
    if cached.exists():
        z = np.load(cached)
        return int(z["rate"]), z["pcm"], (None if float(z["score"]) < 0 else float(z["score"])), str(z["heard"]) if "heard" in z else ""
    take = _best_take(voice, ln)
    TAKES.mkdir(parents=True, exist_ok=True)
    np.savez(cached, rate=take[0], pcm=take[1], score=-1 if take[2] is None else take[2], heard=take[3] or "")
    return take


def _best_take(voice, ln):
    if clarity is None:
        return speak(voice, ln["say"]) + (None, None)
    best = None
    for _ in range(TRIES):
        rate, pcm = speak(voice, ln["say"])
        score, heard = clarity(rate, pcm, ln["cap"])
        if best is None or score > best[2]:
            best = (rate, pcm, score, heard)
        if score >= 0.97:
            break
    return best


def main(lesson):
    src = json.loads((ROOT / "scripts" / "videos" / f"{lesson}.json").read_text())
    scenes = None
    if "chapters" in src:  # the newer format: chapters with a scene layout and the lines said during it
        flat, scenes = [], []
        for ci, ch in enumerate(src["chapters"]):
            for li, ln in enumerate(ch["lines"]):
                ln = {"cap": ln} if isinstance(ln, str) else dict(ln)
                ln.setdefault("cap", ln.get("say", ""))
                ln.setdefault("say", spoken(ln["cap"]))
                ln["id"] = f"c{ci}l{li}"
                if li == 0:
                    ln["chapter"] = ch["title"]
                flat.append(ln)
            scenes.append({k: v for k, v in ch.items() if k != "lines"})
        # Ram-sey announces each quick check at the end of the chapter it follows
        cues = ["Time for a quick check!", "Okay, quick check! Have a go at this one.", "Quick check time!"]
        for qi, q in enumerate(src.get("questions", [])):
            if re.fullmatch(r"c\d+", q["after"]):
                ci = int(q["after"][1:])
                ids = [ln for ln in flat if ln["id"].startswith(f"c{ci}l")]
                if "quick check" not in ids[-1]["cap"].lower():
                    cue = cues[qi % len(cues)]
                    flat.insert(flat.index(ids[-1]) + 1, {"id": f"c{ci}l{len(ids)}", "cap": cue, "say": cue, "ram": "point"})
        src["lines"] = flat
        last = {}
        for ln in flat:
            last[ln["id"].split("l")[0]] = ln["id"]
        for q in src.get("questions", []):
            if re.fullmatch(r"c\d+", q["after"]):
                q["after"] = last[q["after"]]
    voice = PiperVoice.load(str(voice_path(src["voice"])))
    parts, lines, chapters, t, rate = [], [], [], LEAD_IN, None
    for i, ln in enumerate(src["lines"]):
        if i and ln.get("chapter"):
            parts.append(np.zeros(int(rate * (CHAPTER_GAP - GAP)), np.int16))
            t += CHAPTER_GAP - GAP
        r, pcm, score, heard = best_take(voice, ln, src["voice"])
        if rate is None:
            rate = r
            parts.insert(0, np.zeros(int(rate * LEAD_IN), np.int16))
        if ln.get("chapter"):
            chapters.append({"t": round(t, 2), "title": ln["chapter"]})
        d = len(pcm) / rate
        lines.append({"id": ln["id"], "t0": round(t, 2), "t1": round(t + d, 2), "cap": ln["cap"], **({"ram": ln["ram"]} if ln.get("ram") else {})})
        parts += [pcm, np.zeros(int(rate * GAP), np.int16)]
        t += d + GAP
        flag = "" if score is None else f"  clarity {score:.2f}" + (f"  <- check this line. Heard: {heard}" if score < 0.85 else "")
        print(f"{ln['id']:>5}  {d:5.1f}s  {ln['say'][:50]}{flag}")
    parts.append(np.zeros(int(rate * TAIL), np.int16))
    audio = np.concatenate(parts)
    duration = len(audio) / rate

    # Lip-sync: how loud the voice is every 40 ms, as one digit 0-9 per step
    step = int(rate * ENV_STEP)
    n = len(audio) // step
    rms = np.sqrt(np.mean(audio[: n * step].astype(np.float32).reshape(n, step) ** 2, axis=1))
    top = np.percentile(rms[rms > 0], 95) or 1
    env = "".join(str(int(min(9, v / top * 9))) for v in rms)

    out = ROOT / "docs" / "videos"
    out.mkdir(exist_ok=True)
    mp3 = out / f"{lesson}.mp3"
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        with wave.open(tmp.name, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(audio.tobytes())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp.name, "-af", "loudnorm=I=-16:TP=-1.5",
                        "-ar", "44100", "-ac", "1", "-b:a", "64k", str(mp3)], check=True)
    ver = hashlib.sha1(mp3.read_bytes()).hexdigest()[:8]
    ends = {l["id"]: l["t1"] for l in lines}
    questions = [{"at": round(ends[q["after"]] + 0.15, 2), **{k: q[k] for k in ("q", "o", "a", "e")}} for q in src.get("questions", [])]
    data = {"title": src["title"], "audio": f"videos/{lesson}.mp3?v={ver}", "duration": round(duration, 2),
            "chapters": chapters, "lines": lines, "questions": questions, "envStep": ENV_STEP, "env": env,
            **({"scenes": scenes} if scenes else {})}
    js = out / f"{lesson}.js"
    if scenes and js.exists():  # a hand-made scene file replaces the shared layouts; its hash busts the cache
        data["custom"] = hashlib.sha1(js.read_bytes()).hexdigest()[:8]
    (out / f"{lesson}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    print(f"Wrote {mp3.relative_to(ROOT)} ({duration:.0f}s, {mp3.stat().st_size // 1024} KB) and its timings")


if __name__ == "__main__":
    for name in sys.argv[1:]:
        main(name)
