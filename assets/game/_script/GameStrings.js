// 游戏语言配置文件 - 中英文对照
// 使用方式: var str = require("GameStrings"); str.get("home_level");

var def_GameStrings;

(function () {
  // 中文文本
  var zh_CN = {
    // ========== 通用 ==========
    version: "版本号：v{0}",
    level: "第 {0} 关",
    level_pattern: "- 第 {0} 关 -",
    unlock_at_level: "通关第{0}关开放",
    no_energy: "体力不足",
    no_enough: "不足",
    ok: "确定",
    cancel: "取消",
    close: "关闭",
    confirm: "确认",
    tip: "提示",
    loading: "加载中...",

    // ========== 主界面 ==========
    new_game: "新游戏",
    normal_mode: "普通模式",
    endless_mode: "无尽模式",
    daily_reward: "每日奖励",
    invite: "邀请",
    skin: "皮肤",
    rank: "排行",
    collect: "收藏",
    share: "分享",
    feedback: "反馈",
    sound_settings: "声音设置",

    // ========== 设置界面 ==========
    sound_on: "音效开",
    sound_off: "音效关",
    music_on: "音乐开",
    music_off: "音乐关",
    vibrate_on: "震动开",
    vibrate_off: "震动关",
    replay: "重玩",
    back_home: "返回主页",
    player_id: "ID:",

    // ========== 游戏内 ==========
    pause: "暂停",
    resume: "继续",
    restart: "重新开始",
    exit: "退出",
    level_complete: "通关成功",
    level_fail: "通关失败",
    next_level: "下一关",
    retry: "重试",

    // ========== 复活界面 ==========
    revive_title: "游戏结束",
    add_time: "时间到了\n增加{0}分钟游戏时间",
    add_steps: "观看广告可以增加{0}步",
    watch_ad: "观看广告",
    give_up: "算了",

    // ========== 胜利界面 ==========
    victory: "胜利",
    score: "得分：{0}",
    continue_game: "继续游戏",
    back_to_home: "返回主页",

    // ========== 失败界面 ==========
    failed: "失败",
    try_again: "再试一次",

    // ========== 皮肤界面 ==========
    skin_shop: "皮肤商店",
    use: "使用",
    using: "使用中",
    lock: "未解锁",
    unlock: "解锁",
    watch_to_unlock: "观看广告解锁",

    // ========== 每日签到 ==========
    sign_in: "每日签到",
    sign_day: "第{0}天",
    signed: "已签到",
    sign_success: "签到成功",
    come_tomorrow: "明天再来",

    // ========== 体力 ==========
    energy: "体力",
    energy_full: "体力已满",
    energy_recovery: "体力恢复中",
    get_energy: "获得体力",
    watch_ad_get_energy: "观看广告获得体力",

    // ========== 广告相关 ==========
    ad_loading: "广告加载中...",
    ad_not_ready: "广告未准备好",
    ad_fail: "广告加载失败",
    reward_received: "奖励已发放",
    reward_canceled: "未获得奖励",

    // ========== 提示信息 ==========
    network_error: "网络异常",
    data_error: "数据异常",
    operation_fail: "操作失败",
    operation_success: "操作成功",

    // ========== 关卡相关 ==========
    level_locked: "关卡已锁定",
    level_unlocked: "关卡已解锁",
    max_level: "已通关全部关卡",

    // ========== 其他 ==========
    setting: "设置",
    language: "语言",
    chinese: "中文",
    english: "English",
  };

  // 英文文本
  var en_US = {
    // ========== 通用 ==========
    version: "Version: v{0}",
    level: "Level {0}",
    level_pattern: "- Level {0} -",
    unlock_at_level: "Unlocks at Level {0}",
    no_energy: "Not enough energy",
    no_enough: "Not enough",
    ok: "OK",
    cancel: "Cancel",
    close: "Close",
    confirm: "Confirm",
    tip: "Tip",
    loading: "Loading...",

    // ========== 主界面 ==========
    new_game: "New Game",
    normal_mode: "Normal Mode",
    endless_mode: "Endless Mode",
    daily_reward: "Daily Reward",
    invite: "Invite",
    skin: "Skins",
    rank: "Ranking",
    collect: "Collection",
    share: "Share",
    feedback: "Feedback",
    sound_settings: "Sound Settings",

    // ========== 设置界面 ==========
    sound_on: "Sound On",
    sound_off: "Sound Off",
    music_on: "Music On",
    music_off: "Music Off",
    vibrate_on: "Vibration On",
    vibrate_off: "Vibration Off",
    replay: "Replay",
    back_home: "Back to Home",
    player_id: "ID:",

    // ========== 游戏内 ==========
    pause: "Pause",
    resume: "Resume",
    restart: "Restart",
    exit: "Exit",
    level_complete: "Level Complete",
    level_fail: "Level Failed",
    next_level: "Next Level",
    retry: "Retry",

    // ========== 复活界面 ==========
    revive_title: "Game Over",
    add_time: "Time's up\nWatch ad to add {0} minutes",
    add_steps: "Watch ad to add {0} steps",
    watch_ad: "Watch Ad",
    give_up: "Give Up",

    // ========== 胜利界面 ==========
    victory: "Victory",
    score: "Score: {0}",
    continue_game: "Continue",
    back_to_home: "Back to Home",

    // ========== 失败界面 ==========
    failed: "Failed",
    try_again: "Try Again",

    // ========== 皮肤界面 ==========
    skin_shop: "Skin Shop",
    use: "Use",
    using: "In Use",
    lock: "Locked",
    unlock: "Unlock",
    watch_to_unlock: "Watch Ad to Unlock",

    // ========== 每日签到 ==========
    sign_in: "Daily Sign-in",
    sign_day: "Day {0}",
    signed: "Signed In",
    sign_success: "Sign-in Success",
    come_tomorrow: "Come back tomorrow",

    // ========== 体力 ==========
    energy: "Energy",
    energy_full: "Energy Full",
    energy_recovery: "Recovering energy...",
    get_energy: "Get Energy",
    watch_ad_get_energy: "Watch Ad for Energy",

    // ========== 广告相关 ==========
    ad_loading: "Loading ad...",
    ad_not_ready: "Ad not ready",
    ad_fail: "Ad load failed",
    reward_received: "Reward received",
    reward_canceled: "Reward canceled",

    // ========== 提示信息 ==========
    network_error: "Network error",
    data_error: "Data error",
    operation_fail: "Operation failed",
    operation_success: "Operation success",

    // ========== 关卡相关 ==========
    level_locked: "Level locked",
    level_unlocked: "Level unlocked",
    max_level: "All levels completed",

    // ========== 其他 ==========
    setting: "Settings",
    language: "Language",
    chinese: "中文",
    english: "English",
  };

  // 语言映射
  var langMap = {
    "zh_CN": zh_CN,
    "zh": zh_CN,
    "en_US": en_US,
    "en": en_US,
    "default": zh_CN,
  };

  def_GameStrings = {
    // 当前语言 (默认英文)
    _currentLang: "en_US",

    // 获取文本
    get: function (key, params) {
      var langData = langMap[this._currentLang] || langMap["zh_CN"];
      var text = langData[key] || langMap["zh_CN"][key] || key;

      // 替换参数 {0}, {1}, ...
      if (params) {
        if (typeof params === "object" && !Array.isArray(params)) {
          // 对象参数 {level: 1}
          for (var k in params) {
            text = text.replace(new RegExp("\\{" + k + "\\}", "g"), params[k]);
          }
        } else {
          // 数组或直接参数
          var args = Array.isArray(params) ? params : [params];
          for (var i = 0; i < args.length; i++) {
            text = text.replace(new RegExp("\\{" + i + "\\}", "g"), args[i]);
          }
        }
      }
      return text;
    },

    // 获取当前语言
    getCurrentLang: function () {
      return this._currentLang;
    },

    // 设置语言
    setLang: function (lang) {
      if (langMap[lang]) {
        this._currentLang = lang;
        // 持久化保存
        try {
          cc.sys.localStorage.setItem("game_language", lang);
        } catch (e) {}
        return true;
      }
      return false;
    },

    // 切换到另一种语言
    toggleLang: function () {
      var newLang = this._currentLang === "zh_CN" ? "en_US" : "zh_CN";
      this.setLang(newLang);
      return newLang;
    },

    // 从存储加载语言设置
    loadLang: function () {
      try {
        var savedLang = cc.sys.localStorage.getItem("game_language");
        if (savedLang && langMap[savedLang]) {
          this._currentLang = savedLang;
        }
      } catch (e) {}
    },

    // 获取所有支持的语言
    getSupportedLangs: function () {
      return Object.keys(langMap).filter(function (k) { return k !== "default"; });
    },

    // 自动检测语言（根据系统语言）
    detectSystemLang: function () {
      var sysLang = (navigator.language || navigator.userLanguage || "zh_CN").toLowerCase();
      if (sysLang.indexOf("en") === 0) {
        return "en_US";
      }
      return "zh_CN";
    },

    // 自动设置语言
    autoSetLang: function () {
      var lang = this.detectSystemLang();
      this.setLang(lang);
      return lang;
    },

    // 获取语言显示名称
    getLangDisplayName: function (lang) {
      var names = {
        "zh_CN": "简体中文",
        "en_US": "English"
      };
      return names[lang] || lang;
    },
  };
})();

exports.default = def_GameStrings;
exports.GameStrings = def_GameStrings;
