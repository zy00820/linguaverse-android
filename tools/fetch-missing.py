#!/usr/bin/env python3
"""补充下载缺失的 netty 等依赖。版本已知，直接指定。"""
import os, hashlib, urllib.request

DST = os.path.expanduser("~/maven-local")
REPOS = [
    "https://maven.aliyun.com/repository/central",
    "https://maven.aliyun.com/repository/public",
    "https://repo1.maven.org/maven2",
]

# 缺失的 netty 依赖（版本 4.1.110.Final）
NETTY_VER = "4.1.110.Final"
MISSING = [
    ("io.netty", "netty-common", NETTY_VER),
    ("io.netty", "netty-buffer", NETTY_VER),
    ("io.netty", "netty-transport", NETTY_VER),
    ("io.netty", "netty-codec", NETTY_VER),
    ("io.netty", "netty-handler", NETTY_VER),
    ("io.netty", "netty-codec-http", NETTY_VER),
    ("io.netty", "netty-codec-http2", NETTY_VER),
    ("io.netty", "netty-codec-socks", NETTY_VER),
    ("io.netty", "netty-handler-proxy", NETTY_VER),
    ("io.netty", "netty-resolver", NETTY_VER),
    ("io.netty", "netty-transport-native-unix-common", NETTY_VER),
    # grpc 相关
    ("io.grpc", "grpc-netty", "1.69.1"),
    ("io.grpc", "grpc-core", "1.69.1"),
    ("io.grpc", "grpc-context", "1.69.1"),
    ("io.grpc", "grpc-util", "1.69.1"),
    # 其他可能缺失
    ("com.google.guava", "guava", "32.1.3-jre"),
    ("com.google.guava", "failureaccess", "1.0.2"),
    ("com.google.code.gson", "gson", "2.11.0"),
    ("org.apache.httpcomponents", "httpclient", "4.5.14"),
    ("org.apache.httpcomponents", "httpcore", "4.4.16"),
    ("commons-codec", "commons-codec", "1.16.0"),
    ("com.google.protobuf", "protobuf-java", "3.25.5"),
    ("io.perfmark", "perfmark-api", "0.27.0"),
]

def fetch(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.read()
    except Exception:
        return None

def download(g, a, v):
    base_dir = os.path.join(DST, g.replace(".", "/"), a, v)
    os.makedirs(base_dir, exist_ok=True)
    for ext in ("pom", "jar"):
        fname = f"{a}-{v}.{ext}"
        dest = os.path.join(base_dir, fname)
        if os.path.exists(dest):
            continue
        for repo in REPOS:
            url = f"{repo}/{g.replace('.', '/')}/{a}/{v}/{fname}"
            data = fetch(url)
            if data:
                with open(dest, "wb") as f:
                    f.write(data)
                print(f"  下载 {g}:{a}:{v} ({ext})")
                break
        else:
            if ext == "pom":
                print(f"  缺失 {g}:{a}:{v} ({ext})")

count = 0
for g, a, v in MISSING:
    download(g, a, v)
print("补充下载完成")
