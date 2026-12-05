"""Extrae loops de 4 compases de los MIDIs de Luis Fader -> luisdata.js
Uso: python3 -I extract.py <carpeta Midis> <salida.js>
"""
import mido, glob, os, re, sys, json, collections, statistics, unicodedata

ROOT, OUT = sys.argv[1], sys.argv[2]
KP=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]
KM=[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17]
def corr(a,b):
    ma=sum(a)/12; mb=sum(b)/12
    n=sum((x-ma)*(y-mb) for x,y in zip(a,b)); da=sum((x-ma)**2 for x in a)**.5; db=sum((y-mb)**2 for y in b)**.5
    return n/(da*db+1e-9)
def est_key(h):
    best=None
    for t in range(12):
        for m,prof in (('min',KM),('maj',KP)):
            c=corr([h[(i+t)%12] for i in range(12)],prof)
            if not best or c>best[0]: best=(c,t,m)
    return best[1],best[2]

def clean_title(fn):
    s=os.path.splitext(os.path.basename(fn))[0]
    s=re.sub(r'^\d+_?','',s)
    s=re.sub(r'(?i)luis[_ ]?fader[_ -]*','',s)
    s=re.sub(r'(?i)^luis_fade_','',s)
    s=s.replace('_',' ').replace('-',' ').strip()
    s=re.sub(r'\s+',' ',s)
    s=re.sub(r'(?i)\b(xg|gs)\b','',s).strip()
    if not s: s='Luis Fader'
    return s[0].upper()+s[1:]
def clean_album(d):
    s=re.sub(r'^\d+_+','',d).replace('_',' ').strip()
    return s[0].upper()+s[1:]

DRUM_LANE={35:'K',36:'K',38:'S',40:'S',37:'S',39:'S',42:'H',44:'H',46:'O',49:'Cr',57:'Cr',55:'Cr',52:'Cr',
           51:'Y',59:'Y',53:'Y',41:'T',43:'T',45:'T',47:'M',48:'M',50:'M',54:'H',69:'H',70:'H',82:'H'}
PADS=set(range(48,56))|set(range(88,96))|{16,17,18,19,20,89,90}
ARPISH=set(range(0,16))|{24,25,26,27,46,80,81}
PERC={47,116,117,118}
MIN_N={'drums':10,'perc':4,'bass':4,'comp':5,'pad':2,'mel':6,'arp':12}

files=sorted(glob.glob(ROOT+'/**/*.[mM][iI][dD]',recursive=True))
songs=[]; loops=[]; sections=[]
albums=[]
for f in files:
    try: mf=mido.MidiFile(f,clip=True)
    except Exception as e: print('skip',f,e,file=sys.stderr); continue
    tpb=mf.ticks_per_beat; step=tpb/4
    t=0; prog=[0]*16; on={}; notes=collections.defaultdict(list); tempo=None
    for m in mido.merge_tracks(mf.tracks):
        t+=m.time
        if m.type=='set_tempo' and tempo is None: tempo=mido.tempo2bpm(m.tempo)
        elif m.type=='program_change': prog[m.channel]=m.program
        elif m.type=='note_on' and m.velocity>0: on[(m.channel,m.note)]=(t,m.velocity,prog[m.channel])
        elif m.type in('note_off','note_on'):
            k=(m.channel,m.note)
            if k in on:
                st,v,p=on.pop(k); notes[m.channel].append((st,t-st,m.note,v,p))
    if not notes: continue
    hist=[0]*12
    for c,ns in notes.items():
        if c==9: continue
        for st,d,p,v,pr in ns: hist[p%12]+=min(d,tpb*2)
    if sum(hist)==0: continue
    tonic,mode=est_key(hist)
    shift=((9 if mode=='min' else 0)-tonic)%12
    if shift>6: shift-=12
    # cuantizar
    Q=collections.defaultdict(list)
    for c,ns in notes.items():
        for st,d,p,v,pr in ns:
            s=int(round(st/step)); dd=max(1,int(round(d/step)))
            Q[c].append((s,dd,p+(0 if c==9 else shift),v,pr))
    total=max(s+d for ns in Q.values() for s,d,*_ in ns)
    nwin=max(1,total//64)
    # rol por canal
    roles={}
    for c,ns in Q.items():
        if c==9: roles[c]='drums'; continue
        pr=collections.Counter(n[4] for n in ns).most_common(1)[0][0]
        on_steps=collections.Counter(n[0] for n in ns)
        poly=len(ns)/len(on_steps)
        med=statistics.median(n[2] for n in ns); avgd=statistics.mean(n[1] for n in ns)
        if pr in PERC: r='perc'
        elif 32<=pr<=39 or (med<50 and poly<1.3): r='bass'
        elif poly>=1.7: r='pad' if (pr in PADS or avgd>=8) else 'comp'
        elif pr in (29,30) and med<57: r='comp'
        elif pr in PADS and avgd>=6: r='pad'
        elif avgd<=2.2 and pr in ARPISH and len(ns)>=40: r='arp'
        else: r='mel'
        roles[c]=(r,pr)
    album=clean_album(os.path.basename(os.path.dirname(f)))
    if album not in albums: albums.append(album)
    si=len(songs)
    songs.append({'t':clean_title(f),'a':albums.index(album),'b':round(tempo or 120)})
    def win_notes(c,w):
        a=w*64; return [n for n in Q[c] if a<=n[0]<a+64]
    def harm(w):
        res=[]
        for b in range(4):
            a=w*64+b*16; wt=[0]*12
            for c,ns in Q.items():
                if c==9 or roles[c][0]=='perc': continue
                isb=roles[c][0]=='bass'
                for s,d,p,v,pr in ns:
                    lo,hi=max(s,a),min(s+d,a+16)
                    if hi>lo: wt[p%12]+=(hi-lo)*(3 if isb else 1)*(1.5 if s==a else 1)
            if sum(wt)==0: res.append(None); continue
            best=None
            for r in range(12):
                for q,iv in (('M',4),('m',3)):
                    sc=wt[r]*1.3+wt[(r+iv)%12]+wt[(r+7)%12]*.8-.5*sum(wt[x] for x in range(12) if x not in(r,(r+iv)%12,(r+7)%12))
                    if not best or sc>best[0]: best=(sc,r,q)
            res.append([best[1],best[2]])
        # rellenar compases vacíos
        for i in range(4):
            if res[i] is None: res[i]=next((x for x in res if x),[9,'m'])
        return res
    # candidatos por rol
    cand=collections.defaultdict(list)
    for w in range(nwin):
        H=harm(w)
        sec={'s':si,'w':w,'h':H,'L':{}}
        byrole=collections.defaultdict(list)
        for c in Q:
            ns=win_notes(c,w)
            if not ns: continue
            r=roles[c] if c==9 else roles[c][0]
            if r in('mel','arp','bass'):
                ons=collections.defaultdict(list)
                for n_ in ns: ons[n_[0]].append(n_)
                pw=len(ns)/len(ons)
                if r!='bass' and pw>=1.6:
                    r='pad' if statistics.mean(n_[1] for n_ in ns)>=8 else 'comp'
                else:  # una sola voz: la de arriba (melodía) o la de abajo (bajo)
                    ns=[(min if r=='bass' else max)(g,key=lambda z:z[2]) for g in ons.values()]
            if len(ns)<MIN_N[r]: continue
            byrole[r].append((len(ns),c,ns))
        for r,lst in byrole.items():
            lst.sort(reverse=True); n,c,ns=lst[0]
            a=w*64
            if r=='drums':
                ev=sorted({(s-a,DRUM_LANE[p],v) for s,d,p,v,pr in ns if p in DRUM_LANE})
                if len(ev)<MIN_N[r]: continue
                fp=tuple((s,l) for s,l,v in ev); data=[x for e in ev for x in e]; gm=0
            elif r=='perc':
                ps=sorted(n_[2] for n_ in ns); md=ps[len(ps)//2]
                ev=sorted({(s-a,'T' if p<=md else 'M',v) for s,d,p,v,pr in ns})
                fp=tuple((s,l) for s,l,v in ev); data=[x for e in ev for x in e]; gm=roles[c][1]
            else:
                ev=sorted((s-a,min(d,64-(s-a)),p,v) for s,d,p,v,pr in ns)
                fp=tuple((s,p) for s,d,p,v in ev); data=[x for e in ev for x in e]; gm=roles[c][1]
            cand[r].append({'fp':fp,'w':w,'data':data,'gm':gm,'h':H,'n':len(ev)})
            sec['L'][r]=fp
        if len(sec['L'])>=3: sections.append(sec)
    # elegir los mejores por rol (los que se repiten = temas)
    chosen={}
    for r,lst in cand.items():
        cnt=collections.Counter(x['fp'] for x in lst)
        seen=set(); ranked=[]
        for x in lst:
            if x['fp'] in seen: continue
            seen.add(x['fp'])
            var=len(set(e[1] for e in x['fp'])) if r not in('drums','perc') else len(set(e[1] for e in x['fp']))
            score=cnt[x['fp']]*2+min(x['n'],48)/16+min(var,8)/4
            ranked.append((score,x))
        ranked.sort(key=lambda z:-z[0])
        keep=[]
        lim={'mel':3,'drums':2,'perc':1,'bass':2,'comp':2,'pad':2,'arp':2}[r]
        for sc,x in ranked:
            a=set(x['fp'])
            if any(len(a&set(k['fp']))/max(1,len(a|set(k['fp'])))>.6 for k in keep): continue
            keep.append(x)
            if len(keep)>=lim: break
        for x in keep:
            x['id']=len(loops)
            loops.append({'s':si,'r':r,'g':x['gm'],'h':x['h'],'w':x['w'],'d':x['data']})
            chosen[(r,x['fp'])]=x['id']
    # secciones: solo las que usan loops elegidos
    for sec in [s for s in sections if s['s']==si]:
        sec['ids']={r:chosen[(r,fp)] for r,fp in sec['L'].items() if (r,fp) in chosen}
    sections=[s for s in sections if s['s']!=si or len(s.get('ids',{}))>=3]

# secciones: dejar 2 por canción (las de más pistas)
bys=collections.defaultdict(list)
for s in sections: bys[s['s']].append(s)
secs=[]
for si,lst in bys.items():
    lst.sort(key=lambda s:-len(s['ids']))
    used=set()
    for s in lst:
        key=tuple(sorted(s['ids'].values()))
        if key in used: continue
        used.add(key); secs.append({'s':si,'h':s['h'],'ids':s['ids']})
        if len([x for x in secs if x['s']==si])>=3: break

data={'albums':albums,'songs':songs,'loops':loops,'sections':secs}
c=collections.Counter(l['r'] for l in loops)
print('songs',len(songs),'loops',len(loops),dict(c),'sections',len(secs),file=sys.stderr)
js=json.dumps(data,separators=(',',':'),ensure_ascii=False)
open(OUT,'w').write("/* Material de Luis Fader (sus MIDIs 2002–2014): loops de 4 compases normalizados a La menor / Do mayor.\n   Generado con extract.py. r: drums perc bass comp pad mel arp · d: [paso,dur,nota,vel]… (batería: [paso,golpe,vel]…) */\nconst LUIS="+js+";\n")
print(len(js)//1024,'KB',file=sys.stderr)
