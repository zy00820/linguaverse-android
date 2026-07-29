#!/usr/bin/env bash
# LinguaVerse Android 构建脚本
# 生成支持 Android 16 (API 36) 的 APK
#
# 使用方法：
#   1. 确保已安装 JDK 17+ 和 Android SDK (API 36, Build-Tools 36.0.0)
#   2. 设置 ANDROID_HOME 环境变量指向 Android SDK
#   3. 运行: ./build-android.sh
#
# 产物：
#   android/app/build/outputs/apk/debug/app-debug.apk  (调试版，可直接安装)
#   android/app/build/outputs/apk/release/app-release-unsigned.apk (发布版，需签名)

set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT_DIR"

echo "================================================"
echo "  LinguaVerse Android 16 构建脚本"
echo "================================================"

# 1. 同步最新 Web 资源到 Android
echo ""
echo "[1/4] 同步 Web 资源到 Android 项目..."
npx cap sync android

# 2. 检查环境
echo ""
echo "[2/4] 检查构建环境..."
if [ -z "$ANDROID_HOME" ]; then
  echo "错误：未设置 ANDROID_HOME 环境变量"
  echo "请安装 Android SDK 并设置：export ANDROID_HOME=/path/to/android-sdk"
  exit 1
fi
echo "  ANDROID_HOME = $ANDROID_HOME"

if ! command -v java >/dev/null 2>&1; then
  echo "错误：未找到 java，请安装 JDK 17+"
  exit 1
fi
java -version 2>&1 | head -1

# 3. 构建
echo ""
echo "[3/4] 构建 Debug APK..."
cd android
if [ -f "./gradlew" ]; then
  chmod +x ./gradlew
  ./gradlew assembleDebug --no-daemon
else
  gradle assembleDebug --no-daemon
fi

# 4. 输出产物
echo ""
echo "[4/4] 构建完成！"
APK="app/build/outputs/apk/debug/app-debug.apk"
if [ -f "$APK" ]; then
  echo ""
  echo "================================================"
  echo "  ✅ APK 生成成功"
  echo "================================================"
  echo "  路径: $(pwd)/$APK"
  echo "  大小: $(du -h "$APK" | cut -f1)"
  echo ""
  echo "  安装到设备: adb install $APK"
  echo "================================================"
else
  echo "错误：APK 未生成，请查看上方构建日志"
  exit 1
fi
