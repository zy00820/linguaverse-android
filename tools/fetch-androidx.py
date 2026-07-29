#!/usr/bin/env python3
"""下载 androidx 及相关 AAR 依赖"""
import os, urllib.request
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/google","https://dl.google.com/dl/android/maven2","https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2"]
def fetch(u):
    try:
        r=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})
        with urllib.request.urlopen(r,timeout=25) as x: return x.read()
    except: return None
def dl(g,a,v):
    # androidx 通常是 aar，也下载 pom 和可能的 jar
    for ext in ("pom","aar","jar"):
        f=f"{a}-{v}.{ext}"
        d=os.path.join(DST,g.replace(".","/"),a,v,f)
        if os.path.exists(d): continue
        for repo in REPOS:
            data=fetch(f"{repo}/{g.replace('.','/')}/{a}/{v}/{f}")
            if data:
                os.makedirs(os.path.dirname(d),exist_ok=True)
                open(d,"wb").write(data); print(f"  +{g}:{a}:{v}.{ext}"); break
DEPS=[
 ("androidx.appcompat","appcompat","1.7.1"),
 ("androidx.appcompat","appcompat-resources","1.7.1"),
 ("androidx.coordinatorlayout","coordinatorlayout","1.3.0"),
 ("androidx.core","core","1.17.0"),
 ("androidx.core","core-ktx","1.17.0"),
 ("androidx.core","core-splashscreen","1.2.0"),
 ("androidx.activity","activity","1.11.0"),
 ("androidx.activity","activity-ktx","1.11.0"),
 ("androidx.fragment","fragment","1.8.9"),
 ("androidx.fragment","fragment-ktx","1.8.9"),
 ("androidx.webkit","webkit","1.14.0"),
 ("androidx.annotation","annotation","1.9.1"),
 ("androidx.annotation","annotation-experimental","1.5.0"),
 ("androidx.collection","collection","1.5.0"),
 ("androidx.collection","collection-ktx","1.5.0"),
 ("androidx.lifecycle","lifecycle-runtime","2.8.7"),
 ("androidx.lifecycle","lifecycle-runtime-ktx","2.8.7"),
 ("androidx.lifecycle","lifecycle-viewmodel","2.8.7"),
 ("androidx.lifecycle","lifecycle-viewmodel-ktx","2.8.7"),
 ("androidx.lifecycle","lifecycle-livedata","2.8.7"),
 ("androidx.lifecycle","lifecycle-livedata-core","2.8.7"),
 ("androidx.lifecycle","lifecycle-common","2.8.7"),
 ("androidx.savedstate","savedstate","1.3.0"),
 ("androidx.startup","startup-runtime","1.2.0"),
 ("androidx.tracing","tracing","1.2.0"),
 ("androidx.vectordrawable","vectordrawable","1.2.0"),
 ("androidx.vectordrawable","vectordrawable-animated","1.2.0"),
 ("androidx.interpolator","interpolator","1.0.0"),
 ("androidx.cursoradapter","cursoradapter","1.0.0"),
 ("androidx.drawerlayout","drawerlayout","1.2.0"),
 ("androidx.customview","customview","1.1.0"),
 ("androidx.swiperefreshlayout","swiperefreshlayout","1.1.0"),
 ("androidx.versionedparcelable","versionedparcelable","1.2.0"),
 ("org.apache.cordova","framework","14.0.1"),
 ("org.jetbrains.kotlin","kotlin-stdlib","2.0.21"),
]
for g,a,v in DEPS: dl(g,a,v)
print("done")
