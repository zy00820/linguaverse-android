#!/usr/bin/env python3
"""
递归下载 Gradle 依赖到本地 maven 缓存目录，使用 Gradle 实际的 files-2.1 布局：
  <group-path>/<artifact>/<version>/<sha1_of_content>/<filename>
这样 Gradle --offline 可直接识别。
"""
import os, sys, hashlib
import urllib.request, urllib.error
from xml.etree import ElementTree as ET

GRADLE_CACHE = os.path.expanduser("~/.gradle/caches/modules-2/files-2.1")
REPOS = [
    "https://maven.aliyun.com/repository/google",
    "https://maven.aliyun.com/repository/public",
    "https://maven.aliyun.com/repository/central",
    "https://repo1.maven.org/maven2",
    "https://dl.google.com/dl/android/maven2",
]
NS = {"m": "http://maven.apache.org/POM/4.0.0"}

ROOTS = [("com.android.tools.build", "gradle", "8.13.0")]

visited = set()
downloaded = 0
failed = []

def cache_paths(g, a, v, fname, content):
    """返回并写入 Gradle 期望的布局，content 的 sha1 作为子目录"""
    sha1 = hashlib.sha1(content).hexdigest()
    base = os.path.join(GRADLE_CACHE, g.replace(".", "/"), a, v, sha1)
    return os.path.join(base, fname)

def fetch_url(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.read()
    except Exception:
        return None

def fetch_artifact(g, a, v, want_jar=True):
    global downloaded
    key = f"{g}:{a}:{v}"
    if key in visited:
        return
    visited.add(key)

    # 下载 POM
    pom_content = None
    pom_fname = f"{a}-{v}.pom"
    # 检查是否已存在
    existing = find_existing(g, a, v, pom_fname)
    if existing:
        with open(existing, "rb") as f:
            pom_content = f.read()
    else:
        for repo in REPOS:
            url = f"{repo}/{g.replace('.', '/')}/{a}/{v}/{pom_fname}"
            data = fetch_url(url)
            if data:
                pom_content = data
                dest = cache_paths(g, a, v, pom_fname, data)
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                with open(dest, "wb") as f:
                    f.write(data)
                downloaded += 1
                # sha1 校验文件
                sha1_data = fetch_url(url + ".sha1")
                if sha1_data:
                    sdest = cache_paths(g, a, v, pom_fname + ".sha1", sha1_data)
                    os.makedirs(os.path.dirname(sdest), exist_ok=True)
                    with open(sdest, "wb") as f:
                        f.write(sha1_data)
                break
        if not pom_content:
            failed.append(f"{key} pom")
            return

    # 下载 JAR（如需要且存在）
    if want_jar:
        jar_fname = f"{a}-{v}.jar"
        if not find_existing(g, a, v, jar_fname):
            for repo in REPOS:
                url = f"{repo}/{g.replace('.', '/')}/{a}/{v}/{jar_fname}"
                data = fetch_url(url)
                if data:
                    dest = cache_paths(g, a, v, jar_fname, data)
                    os.makedirs(os.path.dirname(dest), exist_ok=True)
                    with open(dest, "wb") as f:
                        f.write(data)
                    downloaded += 1
                    sha1_data = fetch_url(url + ".sha1")
                    if sha1_data:
                        sdest = cache_paths(g, a, v, jar_fname + ".sha1", sha1_data)
                        os.makedirs(os.path.dirname(sdest), exist_ok=True)
                        with open(sdest, "wb") as f:
                            f.write(sha1_data)
                    break

    # 递归解析 POM 依赖
    parse_pom_content(pom_content)

def find_existing(g, a, v, fname):
    """在缓存中查找已存在的文件（任意 hash 子目录）"""
    base = os.path.join(GRADLE_CACHE, g.replace(".", "/"), a, v)
    if not os.path.isdir(base):
        return None
    for h in os.listdir(base):
        p = os.path.join(base, h, fname)
        if os.path.exists(p) and os.path.getsize(p) > 0:
            return p
    return None

def parse_pom_content(content):
    try:
        root = ET.fromstring(content)
    except Exception:
        return
    props = {}
    p_el = root.find("m:properties", NS)
    if p_el is not None:
        for child in p_el:
            tag = child.tag.split("}")[-1]
            props[tag] = (child.text or "").strip()
    # 父 POM
    parent = root.find("m:parent", NS)
    if parent is not None:
        pg = parent.findtext("m:groupId", default="", namespaces=NS)
        pa = parent.findtext("m:artifactId", default="", namespaces=NS)
        pv = parent.findtext("m:version", default="", namespaces=NS)
        pg, pv = resolve_vars(pg, props), resolve_vars(pv, props)
        if pg and pa and pv:
            fetch_artifact(pg, pa, pv, want_jar=False)
    # 依赖管理 & 依赖
    deps_el = root.find("m:dependencies", NS)
    if deps_el is not None:
        for dep in deps_el.findall("m:dependency", NS):
            scope = dep.findtext("m:scope", default="compile", namespaces=NS)
            if scope in ("test", "provided", "system"):
                continue
            g = dep.findtext("m:groupId", default="", namespaces=NS)
            a = dep.findtext("m:artifactId", default="", namespaces=NS)
            v = dep.findtext("m:version", default="", namespaces=NS)
            g, v = resolve_vars(g, props), resolve_vars(v, props)
            if not g or not a or not v:
                continue
            fetch_artifact(g, a, v, want_jar=True)

def resolve_vars(s, props):
    if s and s.startswith("${") and s.endswith("}"):
        return props.get(s[2:-1], s)
    return s

def main():
    print("递归下载 Gradle 依赖 (Gradle files-2.1 布局)...")
    for g, a, v in ROOTS:
        fetch_artifact(g, a, v, want_jar=True)
    print(f"完成: 下载 {downloaded} 文件, 处理 {len(visited)} artifact, 失败 {len(failed)}")
    if failed:
        print("失败:", failed[:10])

if __name__ == "__main__":
    main()
