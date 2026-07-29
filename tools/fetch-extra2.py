#!/usr/bin/env python3
"""补充 AGP 缺失的传递依赖"""
import os, urllib.request
DST = os.path.expanduser("~/maven-local")
REPOS = ["https://maven.aliyun.com/repository/central","https://maven.aliyun.com/repository/public","https://repo1.maven.org/maven2","https://maven.aliyun.com/repository/google"]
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
 ("jakarta.xml.bind","jakarta.xml.bind-api","2.3.2"),
 ("jakarta.xml.bind","jakarta.xml.bind-api-parent","2.3.2"),
 ("org.glassfish.jaxb","txw2","2.3.2"),
 ("org.glassfish.jaxb","jaxb-runtime","2.3.2"),
 ("org.glassfish.jaxb","jaxb-core","2.3.2"),
 ("org.glassfish.jaxb","jaxb-bom","2.3.2"),
 ("com.sun.istack","istack-commons-runtime","3.0.8"),
 ("com.sun.istack","istack-commons","3.0.8"),
 ("org.jvnet.staxex","stax-ex","1.8.1"),
 ("com.sun.xml.fastinfoset","FastInfoset","1.2.16"),
 ("com.sun.xml.fastinfoset","fastinfoset-project","1.2.16"),
 ("com.google.j2objc","j2objc-annotations","3.0.0"),
 ("org.checkerframework","checker-qual","3.43.0"),
 ("org.checkerframework","checker-qual","3.12.0"),
 ("commons-codec","commons-codec","1.11"),
 ("com.google.protobuf","protobuf-java-util","3.25.5"),
 ("com.google.protobuf","protobuf-parent","3.25.5"),
 ("org.tensorflow","tensorflow-lite-metadata","0.2.0"),
 ("com.google.guava","guava","33.3.1-jre"),
 ("com.google.guava","failureaccess","1.0.2"),
 ("com.google.guava","listenablefuture","9999.0-empty-to-avoid-conflict-with-guava"),
 ("com.google.guava","guava-parent","33.3.1-jre"),
 ("com.android.tools.build","gradle-api","8.13.0"),
 ("com.android.tools.analytics-library","crash","31.13.0"),
 ("com.android.tools.analytics-library","shared","31.13.0"),
 ("com.android.tools.analytics-library","tracker","31.13.0"),
 ("com.android.tools","annotations","31.13.0"),
 ("com.android.tools.build","apksig","8.13.0"),
 ("com.android.tools.build","builder","8.13.0"),
 ("com.android.tools.build","builder-model","8.13.0"),
 ("com.android.tools.ddms","ddmlib","31.13.0"),
 ("com.android.tools.layoutlib","layoutlib-api","31.13.0"),
 ("com.android.tools","common","31.13.0"),
 ("com.android.tools","sdklib","31.13.0"),
 ("com.android.tools","repository","31.13.0"),
 ("com.android.tools","sdk-common","31.13.0"),
 ("net.sf.kxml","kxml2","2.3.0"),
 ("com.android.tools.build","manifest-merger","31.13.0"),
 ("com.android.tools.build","aaptcompiler","8.13.0"),
 ("com.android.tools.build","aapt2-proto","8.13.0"),
 ("com.android.tools.build","apkzlib","8.13.0"),
 ("com.android.tools.build","bundletool","1.17.0"),
 ("com.android.tools.build","jetifier","1.0.0-beta10"),
 ("com.android.tools.build","jetifier-processor","1.0.0-beta10"),
 ("org.ow2.asm","asm","9.6"),
 ("org.ow2.asm","asm-commons","9.6"),
 ("org.ow2.asm","asm-tree","9.6"),
 ("org.ow2.asm","asm-util","9.6"),
 ("org.jetbrains.kotlin","kotlin-stdlib","2.0.21"),
 ("org.jetbrains.kotlin","kotlin-stdlib-common","2.0.21"),
 ("org.jetbrains.kotlin","kotlin-reflect","2.0.21"),
 ("org.jetbrains.kotlin","kotlin-stdlib-jdk8","2.0.21"),
 ("org.jetbrains.kotlin","kotlin-stdlib-jdk7","2.0.21"),
 ("org.jetbrains.kotlinx","kotlinx-coroutines-core","1.8.1"),
 ("org.jetbrains.kotlinx","kotlinx-coroutines-core-jvm","1.8.1"),
]
for g,a,v in EXTRA: dl(g,a,v)
print("done")
