"""Vorher/Nachher-Tafeln für docs/bilder/phase-11: python3 sandbox/figur-11/tafeln.py"""
import subprocess
S='/Volumes/FinanzNeo-Arbeit/renders/figur-11/stills/'; D='docs/bilder/phase-11/'
def reihe(alt, crops, neu, aus):
    n=len(crops); p='scale=-2:720,setsar=1,pad=iw+%d:ih:0:0:white'; f=f'[0]split={n}'+''.join(f'[o{i}]' for i in range(n))+';'
    for i,c in enumerate(crops): f+=f'[o{i}]crop={c},{p%(60 if i==n-1 else 12)}[v{i}];'
    for i in range(len(neu)): f+=f'[{i+1}]{p%12}[v{n+i}];'
    m=n+len(neu); f+=''.join(f'[v{i}]' for i in range(m))+f'hstack={m}'
    return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-i',alt,*sum((['-i',S+x+'.png'] for x in neu),[]),'-filter_complex',f,'-frames:v','1','-q:v','3',D+aus])
j=[reihe('docs/bilder/phase-08/A-erbe-folge.jpg',['540:958:550:0','540:958:1100:0'],['schluessel-%03d'%i for i in (42,70,84,92,125,165)],'A-schluessel.jpg'),
   reihe('docs/bilder/phase-09c2/C1-automat-bildfolge.jpg',['300:533:600:0','300:533:300:533'],['automat-%03d'%i for i in (20,38,64,74,95,130)],'B-automat.jpg')]
r=['raten-%03d'%i for i in (20,78,122,160,172,225)]
f=''.join(f'[{i}]scale=800:-2,setsar=1[v{i}];' for i in range(6))+'[v0][v1][v2]hstack=3[x];[v3][v4][v5]hstack=3[y];[x][y]vstack'
j.append(subprocess.Popen(['ffmpeg','-y','-loglevel','error',*sum((['-i',S+x+'.png'] for x in r),[]),'-filter_complex',f,'-frames:v','1','-q:v','3',D+'C-raten.jpg']))
assert not any(x.wait() for x in j)
