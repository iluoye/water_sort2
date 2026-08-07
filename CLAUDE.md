# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个 **Cocos Creator 2.4.x** 开发的水瓶倒水排序游戏（仿精明的开局）。项目使用 JavaScript 编写，采用 Cocos2d-x JS 引擎。

## 项目结构

```
├── assets/
│   ├── game/
│   │   ├── _script/          # 核心游戏脚本
│   │   ├── conf/             # 配置文件 (如 levelConf.json 关卡数据)
│   │   ├── prefabs/          # 预制体文件
│   │   ├── res/              # 资源文件 (图片/spine动画/字体)
│   │   └── audios/           # 音效文件
│   ├── scene/                # Cocos 场景文件
│   └── zyh_AD/               # 广告相关场景
├── settings/                 # 项目设置
└── project.json              # Cocos 项目配置 (版本 2.4.10)
```

## 启动入口

- **主场景**: `assets/zyh_AD/Main_LandScape.fire`
- 启动配置: `settings/从 Main_LandScape.fire 启动.txt`

## 核心架构

### 全局管理器 (App.js)
```
App.event    - 事件管理器 (EventMgr)
App.sound    - 声音管理器 (SoundMgr)
App.storage  - 存储管理器 (StorageMgr)
App.gui      - UI管理器 (UIMgr)
App.res      - 资源管理器 (ResMgr)
App.http     - 网络请求 (HttpNet)
App.platform - 平台API (PlatformMgr)
App.track    - 数据埋点 (TrackEnums)
```

### 游戏核心模块

| 模块 | 文件 | 职责 |
|------|------|------|
| 游戏控制器 | `GameCtrl.js` | 核心游戏逻辑、关卡管理、状态控制 |
| 游戏界面 | `GameView.js` | UI表现层、触摸事件处理 |
| 水瓶组件 | `BottleItem.js` | 单个水瓶的渲染和交互逻辑 |
| 关卡配置 | `LevelConf.js` | 关卡数据解析与生成 |
| 常量定义 | `GameConst.js` | 颜色映射、水瓶尺寸、游戏参数 |
| 枚举定义 | `GameEnums.js` | 游戏模式、道具类型、颜色类型 |

### 游戏模式 (GameMode)
- `Course` (1) - 教程模式
- `Normal` (2) - 普通模式
- `Endless` (3) - 无限模式
- `Level` (4) - 关卡模式

### 关键游戏参数 (GameConst.js)
- `BottleWidth = 97`, `BottleHeight = 240` - 水瓶尺寸
- `BottleAngles` - 水瓶倾斜角度数组
- `WaterMaxY` - 水位最大高度数组
- `colorMap` - 颜色配置映射表

### 关卡数据结构 (levelConf.json)
每个关卡配置包含:
- `position` - 水瓶位置 {x, y}
- `colors` - 水瓶内颜色数组
- `isVideo` - 是否需要视频解锁
- `isLock` - 是否锁定
- `lockColor` / `lockNums` - 锁定相关配置
- `whNums` - 乌云数量

## 开发注意事项

1. **脚本目录**: 所有核心逻辑在 `assets/game/_script/` 下
2. **模块引用**: 使用 `require("ModuleName")` 方式引用其他脚本
3. **Cocos组件**: 使用 `@ccclass` 装饰器和 `@property` 声明组件属性
4. **场景编辑**: `.fire` 文件是 JSON 格式的场景定义
5. **资源路径**: 资源加载通过 `ResUtils` 或 `AssetMgr` 管理

## 修改建议

- 核心逻辑集中在 `GameCtrl.js` 和 `GameView.js`
- 添加新功能先从对应的 `_script` 模块开始
- 配置文件 (`levelConf.json`) 可直接编辑修改关卡
- 预制体 (`prefabs/`) 包含游戏对象的预设配置
## 启动画面 (Splash Screen) 处理

已修改 \settings/builder.json\ 添加了 \splashScreen\ 配置：
- \displayWatermark: false\ — 关闭 Cocos 水印
- \ase64\ 设置为全透明 PNG — 启动时不显示任何 logo
- 当前构建产物 \uild/web-mobile/\ 也已同步修改（CSS 移除背景图、HTML 标题改为 \water\）

> 如果重新构建，需要再在构建面板中手动去除启动图，或确保 \settings/builder.json\ 中的 \splashScreen\ 配置不被覆盖。

