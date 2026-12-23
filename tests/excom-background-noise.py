"""Check actual PCM output, including silence outside scheduled noise windows."""
from pathlib import Path
import json,wave
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
meta=json.loads((ROOT/'assets/excom/audio-manifest.json').read_text(encoding='utf-8'))['backgroundNoise']
def read(file):
    with wave.open(str(ROOT/'tmp/excom/neural'/file),'rb') as f:
        assert f.getnchannels()==1 and f.getsampwidth()==2
        return f.getframerate(),np.frombuffer(f.readframes(f.getnframes()),dtype='<i2').astype(float)
rate,voice=read('meeting-master.wav');other,mixed=read('meeting-noisy-master.wav')
assert rate==other and len(voice)==len(mixed)
assert meta['intervalSeconds']==30 and meta['durationSeconds']==7
assert meta['firstStartSeconds']==30 and meta['rmsAmplitudeRatio']==.5
assert abs(meta['relativeDb']+6.020599913)<1e-6
mask=np.zeros(len(voice),dtype=bool)
gain=meta['commonMixGain'];residual=mixed-voice*gain
assert [w['start'] for w in meta['windows']]==list(range(30,int(len(voice)/rate),30))
for w in meta['windows']:
    assert w['end']==min(w['start']+7,len(voice)/rate)
    a=round(w['start']*rate);b=round(w['end']*rate);mask[a:b]=True
    measured=np.sqrt(np.mean(residual[a:b]**2))/np.sqrt(np.mean((voice[a:b]*gain)**2))
    assert abs(measured-.5)<.001,(w,measured)
    assert abs(residual[a])<=.51 and abs(residual[b-1])<=.51,'Fade reaches zero at both boundaries'
assert np.max(np.abs(residual[~mask]))<=.51,'No added noise outside scheduled windows'
assert np.max(np.abs(mixed))<=round(32767*.71),'Common gain prevents clipping'
print(f'Noise: {len(meta["windows"])} bursts, 7 seconds every 30 seconds from 00:30; measured RMS ratio 0.5, zero outside windows, smooth edges and no clipping.')
