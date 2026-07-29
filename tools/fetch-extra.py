#!/usr/bin/env python3
"""补充特定缺失依赖"""
import os, urllib.request
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2"]
def fetch(u):
    try:
        r=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})
        with urllib.request.urlopen(r,timeout=20) as x: return x.read()
    except: return None
def dl(g,a,v):
    for ext in ("pom","jar"):
        f=f"{a}-{v}.{ext}"
        d=os.path.join(DST,g.replace(".","/"),a,v,f)
        if os.path.exists(d): continue
        for repo in REPOS:
            data=fetch(f"{repo}/{g.replace('.','/')}/{a}/{v}/{f}")
            if data:
                os.makedirs(os.path.dirname(d),exist_ok=True)
                open(d,"wb").write(data); print(f"  +{g}:{a}:{v}.{ext}"); break
EXTRA=[
 ("org.junit","junit-bom","5.10.2"),
 ("org.bouncycastle","bcutil-jdk18on","1.79"),
 ("org.bouncycastle","bcpkix-jdk18on","1.79"),
 ("org.bouncycastle","bcprov-jdk18on","1.79"),
 ("org.bouncycastle","bctls-jdk18on","1.79"),
 ("org.apache.commons","commons-parent","69"),
]
for g,a,v in EXTRA: dl(g,a,v)
print("done")
