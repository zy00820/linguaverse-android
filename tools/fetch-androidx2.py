#!/usr/bin/env python3
import os, urllib.request
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/google","https://dl.google.com/dl/android/maven2","https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2"]
def fetch(u):
    try:
        r=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})
        with urllib.request.urlopen(r,timeout=25) as x: return x.read()
    except: return None
def dl(g,a,v):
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
 ("androidx.annotation","annotation","1.8.1"),
 ("androidx.annotation","annotation-experimental","1.4.1"),
 ("androidx.collection","collection","1.4.2"),
 ("androidx.collection","collection-ktx","1.4.2"),
 ("androidx.core","core-ktx","1.13.0"),
 ("androidx.core","core","1.13.0"),
 ("androidx.lifecycle","lifecycle-livedata-core","2.6.1"),
 ("androidx.lifecycle","lifecycle-viewmodel-savedstate","2.6.1"),
 ("androidx.lifecycle","lifecycle-livedata","2.6.1"),
 ("androidx.lifecycle","lifecycle-runtime","2.6.1"),
 ("androidx.lifecycle","lifecycle-common","2.6.1"),
 ("androidx.lifecycle","lifecycle-viewmodel","2.6.1"),
 ("androidx.loader","loader","1.0.0"),
 ("androidx.viewpager","viewpager","1.0.0"),
 ("androidx.core","core","1.8.0"),
 ("androidx.annotation","annotation","1.5.0"),
 ("androidx.annotation","annotation","1.6.0"),
 ("androidx.collection","collection","1.1.0"),
 ("androidx.lifecycle","lifecycle-common","2.5.1"),
 ("androidx.lifecycle","lifecycle-livedata-core","2.5.1"),
 ("androidx.lifecycle","lifecycle-viewmodel","2.5.1"),
 ("androidx.lifecycle","lifecycle-runtime","2.5.1"),
 ("androidx.savedstate","savedstate","1.2.0"),
 ("androidx.core","core","1.9.0"),
 ("androidx.activity","activity","1.8.0"),
 ("androidx.fragment","fragment","1.6.2"),
 ("com.google.android.material","material","1.12.0"),
 ("androidx.transition","transition","1.5.0"),
 ("androidx.cardview","cardview","1.0.0"),
 ("androidx.recyclerview","recyclerview","1.3.2"),
]
for g,a,v in DEPS: dl(g,a,v)
print("done")
