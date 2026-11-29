import wave,numpy as np,json,sys
def stille(f,th=-38):
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;x=x.reshape(-1,w.getnchannels()).mean(1)
    n=int(sr*.01);e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1));db=20*np.log10(e+1e-6);q=db<th;i=0;S=[]
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=6:S.append((round(i*.01,2),round(j*.01,2)))
            i=j
        else:i+=1
    return len(x)/sr,S
L,S=stille(sys.argv[1]);d=json.load(open(sys.argv[2]));print(round(L,2))
for k,z in enumerate(d['zeilen']):
    g=min(S,key=lambda g:abs(g[1]-z['s']));print(k,round(z['s'],2),g,round(g[1]-z['s'],2))
print([g for g in S if 33<g[0]<41])
