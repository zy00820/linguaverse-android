#!/usr/bin/env python3
import os, urllib.request
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/google","https://dl.google.com/dl/android/maven2","https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2"]
def fetch(u):
    try:
        r=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})
        with urllib.request.urlopen(r,timeout=20) as x: return x.read()
    except: return None
def dl(g,a,v):
    for ext in ("pom","aar","jar"):
        f=f"{a}-{v}.{ext}"; d=os.path.join(DST,g.replace(".","/"),a,v,f)
        if os.path.exists(d): continue
        for repo in REPOS:
            data=fetch(f"{repo}/{g.replace('.','/')}/{a}/{v}/{f}")
            if data: os.makedirs(os.path.dirname(d),exist_ok=True); open(d,"wb").write(data); print(f"  +{g}:{a}:{v}.{ext}"); break
DEPS=[
 ("androidx.drawerlayout","drawerlayout","1.0.0"),
 ("androidx.emoji2","emoji2","1.3.0"),
 ("androidx.emoji2","emoji2-views-helper","1.2.0"),
 ("androidx.emoji2","emoji2-bom","1.3.0"),
 ("androidx.lifecycle","lifecycle-runtime","2.6.2"),
 ("androidx.lifecycle","lifecycle-common","2.6.2"),
 ("androidx.lifecycle","lifecycle-viewmodel","2.6.2"),
 ("androidx.lifecycle","lifecycle-livedata-core","2.6.2"),
 ("androidx.profileinstaller","profileinstaller","1.4.0"),
 ("androidx.resourceinspection","resourceinspection-annotation","1.0.1"),
 ("androidx.savedstate","savedstate","1.2.1"),
 ("org.jspecify","jspecify","1.0.0"),
 ("androidx.customview","customview","1.0.0"),
 ("androidx.vectordrawable","vectordrawable","1.1.0"),
 ("androidx.vectordrawable","vectordrawable-animated","1.1.0"),
 ("androidx.collection","collection-jvm","1.4.2"),
 ("androidx.annotation","annotation-jvm","1.8.1"),
 ("androidx.core","core-viewtree","1.0.0"),
 ("com.google.guava","listenablefuture","1.0"),
 ("androidx.lifecycle","lifecycle-process","2.6.2"),
 ("androidx.lifecycle","lifecycle-service","2.6.2"),
 ("androidx.startup","startup-runtime","1.1.1"),
 ("androidx.tracing","tracing","1.1.0"),
 ("androidx.constraintlayout","constraintlayout","2.1.4"),
]
for g,a,v in DEPS: dl(g,a,v)
print("done")
