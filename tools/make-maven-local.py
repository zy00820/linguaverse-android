#!/usr/bin/env python3
"""
将已下载的 Gradle files-2.1 缓存转换为标准 Maven 本地仓库布局，
供 Gradle 的 file:// maven 仓库使用。
布局: <group-path>/<artifact>/<version>/<artifact-version>.<ext>
"""
import os, shutil

SRC = os.path.expanduser("~/.gradle/caches/modules-2/files-2.1")
DST = os.path.expanduser("~/maven-local")

count = 0
for root, dirs, files in os.walk(SRC):
    for f in files:
        # 跳过 sha1 校验文件
        if f.endswith(".sha1") or f.endswith(".md5"):
            continue
        src = os.path.join(root, f)
        # 计算目标路径：去掉 files-2.1 和 sha1 目录层
        rel = os.path.relpath(root, SRC)
        parts = rel.split(os.sep)
        # 标准布局: group.parts/artifact/version  (不含 sha1 目录)
        if len(parts) < 3:
            continue
        # parts = [g1, g2, ..., artifact, version, sha1]
        # 去掉最后一个 sha1 目录
        maven_parts = parts[:-1]
        dst_dir = os.path.join(DST, *maven_parts)
        os.makedirs(dst_dir, exist_ok=True)
        dst = os.path.join(dst_dir, f)
        if not os.path.exists(dst):
            shutil.copy2(src, dst)
            count += 1

print(f"已复制 {count} 个文件到标准 Maven 布局: {DST}")
