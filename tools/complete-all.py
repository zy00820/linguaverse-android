#!/usr/bin/env python3
import os, urllib.request
from xml.etree import ElementTree as ET
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/google","https://dl.google.com/dl/android/maven2","https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2"]
NS = {"m":"http://maven.apache.org/POM/4.0.0"}
def fetch(u):
    try:
        r=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})
        with urllib.request.urlopen(r,timeout=20) as x: return x.read()
    except: return None
def exists(g,a,v,ext):
    return os.path.exists(os.path.join(DST,g.replace(".","/"),a,v,f"{a}-{v}.{ext}"))
def dl(g,a,v):
    if not g or not a or not v or "${" in v or "${" in g: return False
    for ext in ("pom","aar","jar"):
        if exists(g,a,v,ext): continue
        f=f"{a}-{v}.{ext}"
        d=os.path.join(DST,g.replace(".","/"),a,v,f)
        for repo in REPOS:
            data=fetch(f"{repo}/{g.replace('.','/')}/{a}/{v}/{f}")
            if data:
                os.makedirs(os.path.dirname(d),exist_ok=True)
                open(d,"wb").write(data); break
    return exists(g,a,v,"pom")
def collect(pom):
    refs=[]
    try: root=ET.parse(pom).getroot()
    except: return refs
    props={}
    p=root.find("m:properties",NS)
    if p is not None:
        for c in p: props[c.tag.split("}")[-1]]=(c.text or "").strip()
    parent=root.find("m:parent",NS)
    if parent is not None:
        refs.append((parent.findtext("m:groupId","",NS),parent.findtext("m:artifactId","",NS),parent.findtext("m:version","",NS)))
    dm=root.find("m:dependencyManagement/m:dependencies",NS)
    if dm is not None:
        for d in dm.findall("m:dependency",NS):
            refs.append((d.findtext("m:groupId","",NS),d.findtext("m:artifactId","",NS),d.findtext("m:version","",NS)))
    deps=root.find("m:dependencies",NS)
    if deps is not None:
        for d in deps.findall("m:dependency",NS):
            if d.findtext("m:scope","compile",NS) in ("test","provided","system"): continue
            refs.append((d.findtext("m:groupId","",NS),d.findtext("m:artifactId","",NS),d.findtext("m:version","",NS)))
    out=[]
    for g,a,v in refs:
        if v=="${project.version}": v=root.findtext("m:version","",NS)
        if g=="${project.groupId}": g=root.findtext("m:groupId","",NS)
        out.append((g,a,v))
    return out
for rnd in range(5):
    poms=[]
    for r,_,fs in os.walk(DST):
        for f in fs:
            if f.endswith(".pom"): poms.append(os.path.join(r,f))
    new=0
    for p in poms:
        for g,a,v in collect(p):
            if not g or not a or not v or "${" in v or "${" in g: continue
            if not exists(g,a,v,"pom"):
                if dl(g,a,v): new+=1; print(f"  +{g}:{a}:{v}")
    print(f"round {rnd+1}: +{new}")
    if new==0: break
print("done")
