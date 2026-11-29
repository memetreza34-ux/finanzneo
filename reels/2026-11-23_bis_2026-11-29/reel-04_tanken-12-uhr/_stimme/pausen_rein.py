# Pausen vor Pointen einsetzen (leisester Punkt im Fenster), Zeiten mitziehen
import wave,numpy as np,json
w=wave.open('voiceover.wav');sr,ch=w.getframerate(),w.getnchannels();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float).reshape(-1,ch)
d=json.load(open('../timing-a.json'));W=d['worte']
for a in W:  # Whisper-Korrekturen nach der Lautstärke-Kurve
    if a['zeile']==11 and a['w']=='Früher': a['s']=25.72
    if a['zeile']==11 and a['w']=='änderte': a['s']=26.02
    if a['zeile']==14 and a['w']=='Und': a['s']=36.12; a['e']=36.3
    if a['zeile']==1 and a['w']=='Kurz': a['s']=2.54
wo=[((2.2,2.56),.25),((14.85,15.1),.35),((30.88,31.02),.3),((35.9,36.2),.38),((39.74,39.82),.3),((46.8,47.03),.35)]
n=int(sr*.008);P=[]
for (a,b),dauer in wo:
    best=min(np.arange(a,b,.004),key=lambda t:(x[int(t*sr)-n:int(t*sr)+n]**2).mean());P.append((best,dauer));print(round(best,3),round(20*np.log10(np.sqrt((x[int(best*sr)-n:int(best*sr)+n]**2).mean())/32768+1e-9),1))
teile=[];pos=0;f=int(sr*.006)
for t0,dd in P:
    i=int(t0*sr);seg=x[pos:i].copy();seg[-f:]*=np.linspace(1,0,f)[:,None];teile+= [seg,np.zeros((int(dd*sr),ch))];pos=i
    x[pos:pos+f]*=np.linspace(0,1,f)[:,None]
teile.append(x[pos:]);o=np.concatenate(teile)
neu=lambda t:t+sum(dd for t0,dd in P if t>=t0-.06)
for a in W:
    a['s'],a['e']=round(neu(a['s']),3),round(neu(a['e'])if neu(a['e'])-neu(a['s'])<1 else neu(a['s'])+.3,3)
d['zeilen']=[{'s':min(a['s'] for a in W if a['zeile']==i),'e':max(a['e'] for a in W if a['zeile']==i)} for i in range(len(d['zeilen']))];d['ende']=max(a['e'] for a in W)
import os
ziel='../../../../public/reels/tanken-12-uhr/voiceover.wav'
v=wave.open(ziel,'wb');v.setnchannels(ch);v.setsampwidth(2);v.setframerate(sr);v.writeframes(np.clip(o,-32768,32767).astype('<i2').tobytes());v.close()
json.dump(d,open('../timing.json','w'),ensure_ascii=False,indent=1);print(len(o)/sr,d['ende'])
