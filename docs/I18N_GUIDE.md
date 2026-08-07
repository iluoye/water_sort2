# 游戏国际化 (i18n) 接入指南

> 本文档说明如何为游戏添加中英文切换功能
>
> 更新日期：2026-04-25

---

## 目录

1. [概述](#1-概述)
2. [语言配置](#2-语言配置)
3. [API 使用方式](#3-api-使用方式)
4. [修改文件列表](#4-修改文件列表)
5. [新增文本](#5-新增文本)
6. [后续扩展](#6-后续扩展)

---

## 1. 概述

### 功能特点

- 支持中文 (zh_CN) 和英文 (en_US) 两种语言
- 可根据系统语言自动检测
- 支持手动切换语言
- 使用 `require("GameStrings")` 获取文本

### 文件位置

- 语言配置：`assets/game/_script/GameStrings.js`

---

## 2. 语言配置

### 游戏字符串文件

```javascript
// assets/game/_script/GameStrings.js

// 使用方式
var str = require("GameStrings");
str.get("key");                    // 获取文本
str.get("key", { 0: "param" });   // 带参数替换
str.setLang("en_US");              // 设置语言
str.getCurrentLang();              // 获取当前语言
str.autoSetLang();                 // 自动检测系统语言
```

### 语言切换 API

| 方法 | 说明 |
|------|------|
| `get(key, params?)` | 获取文本，支持参数替换 |
| `setLang(lang)` | 设置语言 |
| `getCurrentLang()` | 获取当前语言 |
| `autoSetLang()` | 自动检测并设置语言 |
| `getSupportedLangs()` | 获取支持的语言列表 |

---

## 3. API 使用方式

### 基本用法

```javascript
var K = require("GameStrings");

// 简单文本
var text = K.default.get("ok");  // "确定" 或 "OK"

// 带参数替换
var text = K.default.get("level_pattern", { 0: 5 });
// 中文: "- 第 5 关 -"
// 英文: "- Level 5 -"

// 多参数
var text = K.default.get("score", { 0: 1000 });
// 中文: "得分：1000"
// 英文: "Score: 1000"
```

### 参数格式

支持两种参数格式：

1. **数组格式**（旧式）
```javascript
K.default.get("level", [5]);  // "第 5 关"
```

2. **对象格式**（推荐）
```javascript
K.default.get("level", { 0: 5 });  // "第 5 关"
// 或
K.default.get("add_time", { 0: 3 });  // "增加3分钟游戏时间"
```

### 自动语言检测

```javascript
// 游戏启动时自动检测
K.default.autoSetLang();

// 根据系统语言设置
var lang = K.default.detectSystemLang();  // "zh_CN" 或 "en_US"
```

### 语言持久化

```javascript
// 保存用户语言选择
var LocalData = require("LocalData");
LocalData.setValue("language", "en_US");

// 加载时恢复
var savedLang = LocalData.getValue("language") || "zh_CN";
K.default.setLang(savedLang);
```

---

## 4. 修改文件列表

### 已修改的文件

| 文件 | 修改内容 |
|------|----------|
| `assets/game/_script/HomeView.js` | 主界面文本国际化 |
| `assets/game/_script/SettingView.js` | 设置界面文本国际化 |
| `assets/game/_script/ReviveView.js` | 复活界面文本国际化 |

### 新增文件

| 文件 | 用途 |
|------|------|
| `assets/game/_script/GameStrings.js` | 语言配置模块 |

---

## 5. 新增文本

### 文本格式规范

```javascript
// 中文
"key": "中文文本{0}参数"

// 英文
"key": "English text {0} param"
```

### 已定义文本

#### 通用文本
```javascript
version:      "版本号：v{0}" / "Version: v{0}"
level:        "第 {0} 关" / "Level {0}"
unlock_at_level: "通关第{0}关开放" / "Unlocks at Level {0}"
```

#### 主界面
```javascript
new_game:     "新游戏" / "New Game"
normal_mode:  "普通模式" / "Normal Mode"
endless_mode: "无尽模式" / "Endless Mode"
daily_reward:"每日奖励" / "Daily Reward"
skin:         "皮肤" / "Skins"
```

#### 设置界面
```javascript
sound_on:     "音效开" / "Sound On"
sound_off:    "音效关" / "Sound Off"
music_on:      "音乐开" / "Music On"
music_off:     "音乐关" / "Music Off"
replay:       "重玩" / "Replay"
back_home:    "返回主页" / "Back to Home"
player_id:    "ID:" / "ID:"
```

#### 游戏内
```javascript
pause:        "暂停" / "Pause"
resume:       "继续" / "Resume"
level_complete:"通关成功" / "Level Complete"
```

#### 复活界面
```javascript
add_time:     "时间到了\n增加{0}分钟游戏时间" / "Time's up\nWatch ad to add {0} minutes"
add_steps:    "观看广告可以增加{0}步" / "Watch ad to add {0} steps"
watch_ad:     "观看广告" / "Watch Ad"
give_up:      "算了" / "Give Up"
```

---

## 6. 后续扩展

### 添加新的翻译文本

编辑 `assets/game/_script/GameStrings.js`，在 `zh_CN` 和 `en_US` 对象中添加新的键值对：

```javascript
var zh_CN = {
  // ... 现有文本 ...
  my_new_key: "我的新文本",
};

var en_US = {
  // ... 现有文本 ...
  my_new_key: "My new text",
};
```

### 在代码中使用

```javascript
var K = require("GameStrings");

// 显示提示
this.tipsLabel.string = K.default.get("my_new_key");

// 带参数
this.scoreLabel.string = K.default.get("score", { 0: 100 });
```

### 在 Prefab 中使用

在 Cocos Creator 中，可以通过脚本组件动态设置文本：

```javascript
// 在组件脚本中添加
var K = require("GameStrings");

updateLabel() {
    this.myLabel.string = K.default.get("my_text");
}
```

### 语言切换按钮

在设置界面添加语言切换按钮：

```javascript
onBtnLanguageClick: function() {
    var currentLang = K.default.getCurrentLang();
    var newLang = currentLang === "zh_CN" ? "en_US" : "zh_CN";
    K.default.setLang(newLang);

    // 保存选择
    LocalData.setValue("language", newLang);

    // 刷新界面
    this.updateView();
}
```

---

## 更新记录

| 日期 | 版本 | 更新内容 |
|------|------|----------|
| 2026-04-25 | 1.0 | 初始版本，添加 GameStrings 模块 |
| 2026-04-25 | 1.1 | 更新 HomeView, SettingView, ReviveView |

---

> 如需添加更多文本或语言，请编辑 `GameStrings.js` 文件。