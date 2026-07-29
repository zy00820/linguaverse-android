#!/usr/bin/env python3
"""批量下载缺失的 androidx 依赖到本地 Maven 仓库"""
import os
import urllib.request
import urllib.error

BASE_URLS = [
    "https://dl.google.com/android/maven2",  # Google 官方 (androidx)
    "https://repo1.maven.org/maven2",         # Maven Central (kotlinx)
    "https://maven.aliyun.com/repository/public",  # 阿里云镜像
]

MAVEN_LOCAL = "/root/maven-local"

# (groupId, artifactId, version, type)
# type: .aar / .jar
DEPS = [
    ("androidx.versionedparcelable", "versionedparcelable", "1.1.1", "aar"),
    ("androidx.arch.core", "core-common", "2.2.0", "jar"),
    ("androidx.arch.core", "core-runtime", "2.2.0", "aar"),
    ("androidx.concurrent", "concurrent-futures", "1.1.0", "jar"),
    ("androidx.lifecycle", "lifecycle-livedata", "2.0.0", "aar"),
    ("androidx.lifecycle", "lifecycle-livedata-core", "2.0.0", "aar"),
    ("androidx.lifecycle", "lifecycle-viewmodel-savedstate", "2.6.1", "aar"),
    ("androidx.lifecycle", "lifecycle-viewmodel", "2.6.1", "aar"),
    ("androidx.lifecycle", "lifecycle-common", "2.6.2", "jar"),
    ("androidx.lifecycle", "lifecycle-runtime", "2.6.2", "aar"),
    ("androidx.lifecycle", "lifecycle-process", "2.6.2", "aar"),
    ("androidx.lifecycle", "lifecycle-livedata-core", "2.6.1", "aar"),
    ("androidx.lifecycle", "lifecycle-runtime", "2.6.1", "aar"),
    ("androidx.lifecycle", "lifecycle-common", "2.6.1", "jar"),
    ("androidx.lifecycle", "lifecycle-viewmodel", "2.6.1", "aar"),
    ("androidx.savedstate", "savedstate", "1.2.1", "aar"),
    ("androidx.savedstate", "savedstate-ktx", "1.2.1", "aar"),
    ("androidx.collection", "collection", "1.1.0", "jar"),
    ("androidx.collection", "collection", "1.0.0", "jar"),
    ("androidx.annotation", "annotation", "1.1.0", "jar"),
    ("androidx.annotation", "annotation", "1.5.1", "jar"),
    ("androidx.annotation", "annotation-experimental", "1.4.1", "aar"),
    ("androidx.core", "core", "1.0.0", "aar"),
    ("androidx.core", "core-common", "2.2.0", "jar"),
    ("androidx.profileinstaller", "profileinstaller", "1.4.0", "aar"),
    ("androidx.startup", "startup-runtime", "1.1.1", "aar"),
    ("androidx.tracing", "tracing", "1.2.0", "aar"),
    ("androidx.appcompat", "appcompat-resources", "1.7.1", "aar"),
    ("androidx.vectordrawable", "vectordrawable", "1.2.0", "aar"),
    ("androidx.vectordrawable", "vectordrawable-animated", "1.2.0", "aar"),
    ("androidx.interpolator", "interpolator", "1.0.0", "aar"),
    ("androidx.cursoradapter", "cursoradapter", "1.0.0", "aar"),
    ("androidx.drawerlayout", "drawerlayout", "1.0.0", "aar"),
    ("androidx.customview", "customview", "1.0.0", "aar"),
    ("androidx.fragment", "fragment", "1.0.0", "aar"),
    ("androidx.loader", "loader", "1.0.0", "aar"),
    ("androidx.activity", "activity", "1.0.0", "aar"),
    ("androidx.viewpager", "viewpager", "1.0.0", "aar"),
    ("androidx.ccordview", "ccordview", "1.0.0", "aar"),
    ("androidx.cardview", "cardview", "1.0.0", "aar"),
    ("org.jetbrains.kotlinx", "kotlinx-coroutines-android", "1.6.4", "jar"),
    ("org.jetbrains.kotlinx", "kotlinx-coroutines-core-jvm", "1.6.4", "jar"),
    ("org.jetbrains.kotlinx", "kotlinx-coroutines-core", "1.6.4", "jar"),
    ("org.jetbrains.kotlin", "kotlin-stdlib", "1.8.0", "jar"),
    ("org.jetbrains.kotlin", "kotlin-stdlib-common", "1.8.0", "jar"),
    ("org.jetbrains.kotlin", "kotlin-stdlib-jdk7", "1.8.0", "jar"),
    ("org.jetbrains.kotlin", "kotlin-stdlib-jdk8", "1.8.0", "jar"),
    ("com.google.guava", "listenablefuture", "1.0", "jar"),
    ("androidx.concurrent", "concurrent-futures", "1.0.0", "jar"),
    ("androidx.constraintlayout", "constraintlayout", "2.1.4", "aar"),
    ("androidx.constraintlayout", "constraintlayout-solver", "2.1.4", "jar"),
]


def download(group_id, artifact_id, version, atype):
    """下载一个依赖的 pom + 主 artifact 到本地 Maven 仓库"""
    group_path = group_id.replace(".", "/")
    artifact_dir = os.path.join(MAVEN_LOCAL, group_path, artifact_id, version)
    os.makedirs(artifact_dir, exist_ok=True)

    files_to_download = [
        (f"{artifact_id}-{version}.pom", "pom"),
        (f"{artifact_id}-{version}.{atype}", atype),
    ]

    all_ok = True
    for fname, ext in files_to_download:
        target = os.path.join(artifact_dir, fname)
        if os.path.exists(target) and os.path.getsize(target) > 0:
            print(f"  [SKIP] {group_id}:{artifact_id}:{version} {ext}")
            continue

        downloaded = False
        for base in BASE_URLS:
            url = f"{base}/{group_path}/{artifact_id}/{version}/{fname}"
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = resp.read()
                if data and len(data) > 0:
                    with open(target, "wb") as f:
                        f.write(data)
                    print(f"  [OK]   {url} ({len(data)} bytes)")
                    downloaded = True
                    break
            except urllib.error.HTTPError as e:
                if e.code == 404:
                    continue
                print(f"  [ERR]  {url}: {e}")
            except Exception as e:
                print(f"  [ERR]  {url}: {e}")

        if not downloaded:
            print(f"  [FAIL] {group_id}:{artifact_id}:{version} {ext}")
            all_ok = False

    return all_ok


def main():
    print(f"=== 下载 {len(DEPS)} 个依赖到 {MAVEN_LOCAL} ===\n")
    ok_count = 0
    fail_count = 0
    for group_id, artifact_id, version, atype in DEPS:
        print(f">>> {group_id}:{artifact_id}:{version} ({atype})")
        if download(group_id, artifact_id, version, atype):
            ok_count += 1
        else:
            fail_count += 1
        print()

    print(f"=== 完成: 成功 {ok_count}, 失败 {fail_count} ===")
    return 0 if fail_count == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
