# TikTok Mini Games 激励广告接入指南

> 本文档说明如何将 TikTok 激励广告接入到本游戏中
>
> 更新日期：2026-04-25

---

## 目录

1. [SDK 文档链接](#1-sdk-文档链接)
2. [环境说明](#2-环境说明)
3. [API 对照表](#3-api-对照表)
4. [文件说明](#4-文件说明)
5. [接入步骤](#5-接入步骤)
6. [测试方法](#6-测试方法)
7. [常见问题](#7-常见问题)

---

## 1. SDK 文档链接

### 官方文档

| 文档 | 链接 |
|------|------|
| Mini Games SDK 概述 | https://developers.tiktok.com/doc/mini-games-sdk-overview |
| 应用内广告 (IAA) | https://developers.tiktok.com/doc/mini-games-sdk-iaa |

### 重要发现

**API 全局对象区别：**

| 平台 | 全局对象 | 示例 |
|------|----------|------|
| TikTok Mini Games (新版) | `TTMinis.game` | `TTMinis.game.createRewardedVideoAd()` |
| 字节跳动旧版 SDK | `tt` | `tt.createRewardedVideoAd()` |

本项目代码已添加自动检测，会根据环境自动选择正确的 API。

---

## 2. 环境说明

### TikTok Mini Games SDK 特点

1. **SDK 已预加载**：SDK 已内置在 TikTok 应用中，无需额外下载
2. **两种运行时**：
   - **HTML 运行时**：性能有限但发布快速，需要初始化
   - **Native 运行时**：性能更优，无需初始化
3. **API 调用前缀**：`TTMinis.game`

### 初始化方式

```javascript
// HTML 运行时需要初始化
TTMinis.init({
  appId: 'your_app_id'
});

// Native 运行时可直接调用
TTMinis.game.createRewardedVideoAd({ adUnitId: 'xxx' });
```

---

## 3. API 对照表

### 激励视频广告 API

| 功能 | TikTok Mini Games SDK | 旧版字节跳动 SDK |
|------|----------------------|------------------|
| 创建广告 | `TTMinis.game.createRewardedVideoAd()` | `tt.createRewardedVideoAd()` |
| 显示广告 | `ad.show()` | `ad.show()` |
| 加载广告 | `ad.load()` | `ad.load()` |
| 关闭回调 | `ad.onClose(cb)` | `ad.onClose(cb)` |
| 错误回调 | `ad.onError(cb)` | `ad.onError(cb)` |

### onClose 回调格式

```javascript
rewardedVideoAd.onClose((result) => {
  // result.isEnded: boolean - 用户是否完整观看（超过90%）
  if (result.isEnded) {
    // 用户完整观看，发放奖励
  } else {
    // 用户中途退出，不发放奖励
  }
});
```

### 错误码参考

| 错误码 | 含义 |
|--------|------|
| 11001 | 广告位 ID 为空 |
| 20000 | 客户端请求失败 |
| 30001 | 同一广告位请求过于频繁 |
| 11004 | 距上次播放时间间隔不足 |
| 11005 | 超出插屏广告播放次数限制 |

---

## 4. 文件说明

### 新建文件

| 文件路径 | 用途 |
|----------|------|
| `assets/_script/TT_Ad.js` | TikTok 广告平台实现（含激励视频、横幅、插屏等） |
| `assets/_script/TT_Ad_Data.js` | TikTok 广告位配置（ID 等） |

### 修改文件

| 文件路径 | 修改内容 |
|----------|----------|
| `assets/_script/Ad_Mgr.js` | 添加 `TT_APK` / `TT_RPK` 平台支持 |
| `assets/game/_script/ITTAd.js` | 重写支持新版 TikTok SDK |
| `assets/game/_script/TTRevardVideoAd.js` | 重写支持新版 TikTok SDK |

### 配置入口

- **平台选择**：`assets/_script/Ad_Mgr.js` 第 37 行
- **广告位配置**：`assets/_script/TT_Ad_Data.js` 第 14-20 行

---

## 5. 接入步骤

### 步骤 1：配置广告位 ID

编辑 `assets/_script/TT_Ad_Data.js`：

```javascript
// ============ 在这里配置你的 TikTok 广告位 ID ============
// 请替换为你自己在 TikTok 开发者平台申请的广告位 ID
e.app_Id = "YOUR_TIKTOK_APP_ID";                    // TikTok 应用 ID
e.banner_Id = "YOUR_BANNER_AD_UNIT_ID";             // 横幅广告 ID
e.interstitial_Id = "YOUR_INTERSTITIAL_AD_UNIT_ID"; // 插屏广告 ID
e.video_Id = "YOUR_REWARDED_VIDEO_AD_UNIT_ID";     // 激励视频广告 ID (必需)
e.video_Id_Box = "YOUR_BOX_VIDEO_AD_UNIT_ID";       // 宝箱视频广告 ID
// ========================================================
```

### 步骤 2：启用 TikTok 平台

编辑 `assets/_script/Ad_Mgr.js` 第 37 行：

```javascript
// 修改前
e.Ad_Platform = $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK;

// 修改后
e.Ad_Platform = $9Ad_Data_Base.AD_PLATFORM.TT_RPK;  // TikTok 小游戏 (H5)
// 或
e.Ad_Platform = $9Ad_Data_Base.AD_PLATFORM.TT_APK;  // TikTok 原生 APK
```

### 步骤 3：在 Cocos Creator 中构建

1. 打开 Cocos Creator 2.4.10
2. **菜单** → **项目** → **构建发布**
3. 选择 **TikTok** 平台
4. 点击 **构建**
5. 等待构建完成

### 步骤 4：上传到 TikTok 开发者平台

1. 登录 [TikTok 开发者平台](https://developers.tiktok.com/)
2. 创建应用或选择已有应用
3. 在应用管理中添加广告位
4. 获取广告位 ID
5. 将构建产物上传到平台审核

---

## 6. 测试方法

### 本地测试

在本地测试时，由于没有 TikTok SDK 环境，代码会自动降级：
- 广告调用会输出警告日志
- 不会导致游戏崩溃

### 真机测试

1. 在 TikTok 开发者平台申请测试广告位 ID
2. 将测试 ID 配置到 `TT_Ad_Data.js`
3. 安装 TikTok 测试版 App
4. 通过平台提供的测试链接加载游戏
5. 触发广告观看逻辑，检查奖励是否正确发放

### 广告回调日志

观看广告时控制台会输出：

```
TTRevardVideoAd: TikTok 创建视频广告, adUnitId: xxx
TTRevardVideoAd: TikTok 广告加载成功
TTRevardVideoAd: TikTok 广告显示成功
TTRevardVideoAd: TikTok 视频广告关闭, res: {"isEnded":true}
TTRevardVideoAd: 正常播放结束，可以下发游戏奖励
```

---

## 7. 常见问题

### Q1: 广告显示失败怎么办？

检查项：
1. 广告位 ID 是否正确配置
2. 是否已在 TikTok 开发者平台创建广告位
3. 测试模式下广告位是否有效
4. 网络连接是否正常

### Q2: 奖励没有发放？

检查项：
1. `onClose` 回调中 `res.isEnded` 是否为 `true`
2. 只有完整观看（超过90%）才会返回 `true`
3. 检查游戏内奖励发放逻辑

### Q3: 广告加载慢或失败？

可能原因：
1. 广告库存不足（高峰期常见）
2. 同一广告位请求过于频繁（错误码 30001）
3. 距上次播放时间间隔不足（错误码 11004）

建议：
- 实现广告预加载
- 添加失败重试逻辑
- 准备替代奖励机制

### Q4: 如何区分 TikTok 和其他平台？

代码已实现自动检测：
```javascript
if (typeof TTMinis !== "undefined" && TTMinis.game) {
  // TikTok Mini Games 环境
} else if (typeof tt !== "undefined") {
  // 字节跳动旧版 SDK 环境
}
```

---

## 附录：完整 API 调用示例

### 激励视频广告

```javascript
// 通过平台管理器调用
App.platform.showVideoAd('YOUR_AD_UNIT_ID', function() {
  // 成功回调 - 用户完整观看
  console.log('广告观看完成，发放奖励');
  // 添加奖励逻辑
  UserData.gold += 100;
}, function() {
  // 失败回调 - 用户中途退出
  console.log('用户中途退出，不发放奖励');
}, function(err) {
  // 错误回调
  console.log('广告加载失败', err);
});
```

### 直接调用（通过 Ad_Mgr）

```javascript
var Ad_Mgr = require('Ad_Mgr');
var Ad_Data_Base = require('Ad_Data_Base');

// 显示激励视频广告
Ad_Mgr.default.Instance.Show_Ad(Ad_Data_Base.AD_TYPE.Video, null, function() {
  // 奖励
});
```

---

## 更新记录

| 日期 | 版本 | 更新内容 |
|------|------|----------|
| 2026-04-25 | 1.0 | 初始版本，完成基础接入 |
| 2026-04-25 | 1.1 | 修复 API 对象（`tt` → `TTMinis.game`） |

---

> 如有问题，请检查 TikTok 开发者平台的最新文档或联系技术支持。
