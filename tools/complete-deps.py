#!/usr/bin/env python3
"""
扫描 maven-local 中所有 POM，递归补全缺失的 parent POM、BOM 和 dependencyManagement 引用。
处理 ${project.version} 变量（从 parent 继承 version）。
"""
import os, re, urllib.request
from xml.etree import ElementTree as ET

DST = os.path.expanduser("~/maven-local")
REPOS = [
    "https://maven.aliyun.com/repository/central",
    "https://maven.aliyun.com/repository/public",
    "https://repo1.maven.org/maven2",
    "https://maven.aliyun.com/repository/google",
]
NS = {"m": "http://maven.apache.org/POM/4.0.0"}

def fetch(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.read()
    except Exception:
        return None

def exists(g, a, v, ext):
    p = os.path.join(DST, g.replace(".", "/"), a, v, f"{a}-{v}.{ext}")
    return os.path.exists(p)

def download(g, a, v):
    """下载 pom + jar（如存在），返回是否成功"""
    if not g or not a or not v:
        return False
    if "${" in g or "${" in a or "${" in v:
        return False
    ok = False
    for ext in ("pom", "jar"):
        if exists(g, a, v, ext):
            ok = True
            continue
        fname = f"{a}-{v}.{ext}"
        for repo in REPOS:
            url = f"{repo}/{g.replace('.', '/')}/{a}/{v}/{fname}"
            data = fetch(url)
            if data:
                d = os.path.join(DST, g.replace(".", "/"), a, v)
                os.makedirs(d, exist_ok=True)
                with open(os.path.join(d, fname), "wb") as f:
                    f.write(data)
                ok = True
                break
    return ok

def collect_refs(pom_path):
    """从 POM 收集 parent + dependencyManagement + dependencies 中引用的 g:a:v"""
    refs = []
    try:
        root = ET.parse(pom_path).getroot()
    except Exception:
        return refs
    props = {}
    p_el = root.find("m:properties", NS)
    if p_el is not None:
        for c in p_el:
            props[c.tag.split("}")[-1]] = (c.text or "").strip()
    # parent
    parent = root.find("m:parent", NS)
    if parent is not None:
        g = parent.findtext("m:groupId", default="", namespaces=NS)
        a = parent.findtext("m:artifactId", default="", namespaces=NS)
        v = parent.findtext("m:version", default="", namespaces=NS)
        # project.version / project.groupId 从 parent 继承，这里用自身版本
        refs.append((g, a, v))
    # dependencyManagement (BOM 引用)
    dm = root.find("m:dependencyManagement/m:dependencies", NS)
    if dm is not None:
        for dep in dm.findall("m:dependency", NS):
            g = dep.findtext("m:groupId", default="", namespaces=NS)
            a = dep.findtext("m:artifactId", default="", namespaces=NS)
            v = dep.findtext("m:version", default="", namespaces=NS)
            refs.append((g, a, v))
    # dependencies
    deps = root.find("m:dependencies", NS)
    if deps is not None:
        for dep in deps.findall("m:dependency", NS):
            scope = dep.findtext("m:scope", default="compile", namespaces=NS)
            if scope in ("test", "provided", "system"):
                continue
            g = dep.findtext("m:groupId", default="", namespaces=NS)
            a = dep.findtext("m:artifactId", default="", namespaces=NS)
            v = dep.findtext("m:version", default="", namespaces=NS)
            refs.append((g, a, v))
    # 解析变量
    resolved = []
    for g, a, v in refs:
        if v == "${project.version}":
            v = root.findtext("m:version", default="", namespaces=NS)
        if g == "${project.groupId}":
            g = root.findtext("m:groupId", default="", namespaces=NS)
        resolved.append((g, a, v))
    return resolved

def main():
    # 多轮扫描，因为新下载的 POM 可能引入新引用
    for rnd in range(4):
        poms = []
        for root, dirs, files in os.walk(DST):
            for f in files:
                if f.endswith(".pom"):
                    poms.append(os.path.join(root, f))
        new_count = 0
        for pom in poms:
            for g, a, v in collect_refs(pom):
                if not g or not a or not v or "${" in v or "${" in g:
                    continue
                if not exists(g, a, v, "pom"):
                    if download(g, a, v):
                        new_count += 1
                        print(f"  +{g}:{a}:{v}")
        print(f"第{rnd+1}轮: 新下载 {new_count} 个 artifact")
        if new_count == 0:
            break
    print("补全完成")

if __name__ == "__main__":
    main()
