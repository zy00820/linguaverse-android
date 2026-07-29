#!/usr/bin/env python3
"""递归下载 Maven 依赖：解析 pom，自动下载所有传递依赖（compile/runtime scope）"""
import os
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
import re

MAVEN_LOCAL = "/root/maven-local"
BASE_URLS = [
    "https://dl.google.com/android/maven2",
    "https://repo1.maven.org/maven2",
    "https://maven.aliyun.com/repository/public",
]
NS = {"m": "http://maven.apache.org/POM/4.0.0"}

# 已访问过的依赖 (g:a:v)，避免循环
visited = set()
# 下载失败的依赖
failed = []


def maven_path(group_id, artifact_id, version):
    return os.path.join(MAVEN_LOCAL, group_id.replace(".", "/"), artifact_id, version)


def download_file(url, target):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        if data:
            os.makedirs(os.path.dirname(target), exist_ok=True)
            with open(target, "wb") as f:
                f.write(data)
            return len(data)
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
    except Exception:
        return None
    return None


def fetch_artifact(group_id, artifact_id, version, atype="jar"):
    """下载一个依赖的 pom + 主 artifact。返回 pom 内容（已下载则读本地）"""
    adir = maven_path(group_id, artifact_id, version)
    pom_file = os.path.join(adir, f"{artifact_id}-{version}.pom")
    artifact_file = os.path.join(adir, f"{artifact_id}-{version}.{atype}")
    group_path = group_id.replace(".", "/")

    # 下载 pom
    if not (os.path.exists(pom_file) and os.path.getsize(pom_file) > 0):
        downloaded = False
        for base in BASE_URLS:
            url = f"{base}/{group_path}/{artifact_id}/{version}/{os.path.basename(pom_file)}"
            if download_file(url, pom_file) is not None:
                print(f"  [POM] {url}")
                downloaded = True
                break
        if not downloaded:
            failed.append(f"{group_id}:{artifact_id}:{version} (pom)")
            print(f"  [FAIL-POM] {group_id}:{artifact_id}:{version}")
            return None

    # 下载主 artifact
    if not (os.path.exists(artifact_file) and os.path.getsize(artifact_file) > 0):
        for base in BASE_URLS:
            url = f"{base}/{group_path}/{artifact_id}/{version}/{os.path.basename(artifact_file)}"
            size = download_file(url, artifact_file)
            if size is not None:
                print(f"  [ART]  {url} ({size} bytes)")
                break
        else:
            # 可能是 pom 类型的（BOM），或者 packaging 默认为 jar 但实际是 pom
            # 尝试 .pom 作为 artifact
            pass

    with open(pom_file, "r", encoding="utf-8", errors="ignore") as f:
        return f.read()


def resolve_props(text, props):
    """递归替换 ${var} 变量"""
    pattern = re.compile(r"\$\{([^}]+)\}")
    for _ in range(10):
        if "${" not in text:
            break
        text = pattern.sub(lambda m: props.get(m.group(1), m.group(0)), text)
    return text


def parse_dependencies(pom_text):
    """解析 pom，返回 (properties_dict, dependencies_list)"""
    try:
        root = ET.fromstring(pom_text)
    except ET.ParseError:
        return {}, []

    # 去除命名空间
    for elem in root.iter():
        if "}" in elem.tag:
            elem.tag = elem.tag.split("}", 1)[1]

    props = {}
    for prop_elem in root.findall(".//properties"):
        for child in prop_elem:
            props[child.tag] = (child.text or "").strip()

    deps = []
    deps_elem = root.find(".//dependencies")
    if deps_elem is not None:
        for d in deps_elem.findall("dependency"):
            g = d.findtext("groupId", default="").strip()
            a = d.findtext("artifactId", default="").strip()
            v = d.findtext("version", default="").strip()
            scope = d.findtext("scope", default="compile").strip()
            optional = d.findtext("optional", default="false").strip()
            atype = d.findtext("type", default="jar").strip()
            if not g or not a:
                continue
            if optional == "true":
                continue
            if scope in ("test", "provided", "system"):
                continue
            deps.append((g, a, v, scope, atype))
    return props, deps


def recursive_download(group_id, artifact_id, version, depth=0):
    key = f"{group_id}:{artifact_id}:{version}"
    if key in visited or version == "":
        return
    visited.add(key)
    indent = "  " * depth
    print(f"{indent}>>> {key}")

    pom_text = fetch_artifact(group_id, artifact_id, version)
    if not pom_text:
        return

    props, deps = parse_dependencies(pom_text)
    for g, a, v, scope, atype in deps:
        v = resolve_props(v, props)
        if v == "" or "${" in v:
            continue
        recursive_download(g, a, v, depth + 1)


def main():
    # 从这些根依赖开始递归下载整个传递依赖树
    roots = [
        ("androidx.appcompat", "appcompat", "1.7.1"),
        ("androidx.core", "core-splashscreen", "1.0.1"),
        ("androidx.coordinatorlayout", "coordinatorlayout", "1.3.0"),
        ("androidx.activity", "activity", "1.11.0"),
        ("androidx.fragment", "fragment", "1.8.9"),
        ("androidx.webkit", "webkit", "1.14.0"),
        ("org.apache.cordova", "framework", "14.0.1"),
    ]
    for g, a, v in roots:
        recursive_download(g, a, v)

    print(f"\n=== 完成: 已访问 {len(visited)} 个依赖, 失败 {len(failed)} 个 ===")
    if failed:
        print("失败列表:")
        for f in failed:
            print(f"  {f}")
    return 0 if not failed else 1


if __name__ == "__main__":
    raise SystemExit(main())
