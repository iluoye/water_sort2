var i;
var n;
var a;
var r;
var s;
var c;
var l;
exports.GameSetting = undefined;
a = require("App");
i = require("ArrayUtil");
n = require("DateUtil");
s = require("NetHelper");
r = require("ConfData");
(l = function () {
  this.video_ids = ["adunit-aa7ce7f8a7e7c089"];
  this.splash_ids = ["adunit-351a2c1878458c44"];
  this.splash_show_sec = 1;
  this.splash_view = [0, 0, 1, 1];
  this.splash_ctrl = {
    open: 1,
    lv_val: 1,
    new: 1,
    count: 2
  };
  this.gm_ids = ["1"];
  this.is_new = 0;
  this.add_time_utc = 1729754858e3;
  this.share_info = null;
  this.share_time = 3;
  this.revive_times = 1;
  this.prop_first_share = 1;
  this.is_new_enter_course = 0;
  this.show_feedBack = 0;
  this.show_hand_tips = 0;
  this.pass_gold = 45;
  this.shop_gold = 100;
  this.cg_lv_list = [];
  this.cg_lv_conf_release = "release";
  this.cg_lv_conf_debug = "debug";
  this.energy_conf = {
    default_value: 5,
    recovery_mil_sec: 6e5,
    use_value: 1,
    use_gold: 180,
    free_value: 5
  };
  this.tj_reward = {
    type: 100,
    name: "体力",
    value: 1
  };
  this.is_use_energy = 1;
  this.revive_sec = 300;
  this.revive_step = 150;
  this.prop_time_sec = 120;
  this.is_enter_cg = 0;
  this.steel_empty_num = 20;
  this.steel_step = 5;
  this.steel_max = 4;
  this.steel_lv = 3;
  this.steel_conf = [{
    level: 2,
    num: 2
  }, {
    level: 4,
    num: 2
  }, {
    level: 5,
    num: 3
  }];
  this.pt_conf = {
    colors: [17, 13, 8, 8, 8, 7],
    sec: 300,
    step_count: 150
  };
  this.level_conf = {
    colors: [5, 4, 4, 4, 4, 4],
    sec: 300,
    step_count: 150,
    isDark: 0,
    l3: "",
    l4: "",
    ids: []
  };
  this.level_bottle_sp = 10;
  this.wj_conf = {
    colors: [16, 16, 8, 8, 8, 8],
    sec: 300
  };
  this.cg_show_bottle = 0;
  this.cg_show_step = 0;
  this.endless_add_time = 10;
  this.ts_num = 5;
  this.add_time_sec = 300;
  this.tz_unlock_lv = 0;
  this.pyq_openlink = "";
  this.new_map = [[1, 0, 1, 1]];
  this.challenge_map = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 0, 0, 0, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1]];
  this.level_map = [[1, 1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 0, 1, 1], [1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1]];
  this.signIn_conf = [{
    day: 1,
    type: 6,
    value: 1,
    scale: .35
  }, {
    day: 2,
    type: 4,
    value: 3,
    scale: .35
  }, {
    day: 3,
    type: 3,
    value: 5,
    scale: .35
  }, {
    day: 4,
    type: 2,
    value: 1,
    scale: .35
  }, {
    day: 5,
    type: 1,
    value: 1,
    scale: .35
  }, {
    day: 6,
    type: 4,
    value: 2,
    scale: .35
  }, {
    day: 7,
    type: 5,
    value: 1,
    scale: 1
  }];
  this.qrCodeUrl = "";
  this.qrCodeDesc = "欢迎截图，扫码加入玩家微信群，\n领取兑换码";
  this.back_show_skin = 0;
  this.collect_conf = [{
    id: 1,
    icon: "jwj1",
    name: "长岛冰茶"
  }, {
    id: 2,
    icon: "jwj2",
    name: "黄色鸟"
  }, {
    id: 3,
    icon: "jwj3",
    name: "新加坡司令"
  }, {
    id: 4,
    icon: "jwj4",
    name: "蓝色夏威夷"
  }, {
    id: 5,
    icon: "jwj5",
    name: "玛格丽塔"
  }, {
    id: 6,
    icon: "jwj6",
    name: "金汤力"
  }, {
    id: 7,
    icon: "jwj7",
    name: "大都会"
  }, {
    id: 8,
    icon: "jwj8",
    name: "曼哈顿"
  }, {
    id: 9,
    icon: "jwj9",
    name: "椰林飘香"
  }, {
    id: 10,
    icon: "jwj10",
    name: "草莓代基里"
  }, {
    id: 11,
    icon: "jwj11",
    name: "黑白俄罗斯"
  }, {
    id: 12,
    icon: "jwj12",
    name: "菠萝马天尼"
  }, {
    id: 13,
    icon: "jwj13",
    name: "法国75"
  }, {
    id: 14,
    icon: "jwj14",
    name: "柠檬马天尼"
  }, {
    id: 15,
    icon: "jwj15",
    name: "粉红莫吉托"
  }, {
    id: 16,
    icon: "jwj16",
    name: "白色佳人"
  }, {
    id: 17,
    icon: "jwj17",
    name: "蓝色玛格丽塔"
  }, {
    id: 18,
    icon: "jwj18",
    name: "月光"
  }, {
    id: 19,
    icon: "jwj19",
    name: "粉红香槟"
  }, {
    id: 20,
    icon: "jwj20",
    name: "血腥玛丽"
  }, {
    id: 21,
    icon: "jwj21",
    name: "柠檬水"
  }, {
    id: 22,
    icon: "jwj22",
    name: "天使之吻"
  }, {
    id: 23,
    icon: "jwj23",
    name: "柠檬马天尼"
  }, {
    id: 24,
    icon: "jwj24",
    name: "百加得鸡尾酒"
  }, {
    id: 25,
    icon: "jwj25",
    name: "菠萝马天尼"
  }, {
    id: 26,
    icon: "jwj26",
    name: "迈泰"
  }, {
    id: 27,
    icon: "jwj27",
    name: "阳光沙滩"
  }, {
    id: 28,
    icon: "jwj28",
    name: "柠檬石榴"
  }, {
    id: 29,
    icon: "jwj29",
    name: "柠檬莫吉托"
  }, {
    id: 30,
    icon: "jwj30",
    name: "白俄罗斯"
  }, {
    id: 31,
    icon: "jwj31",
    name: "柠檬椰子"
  }, {
    id: 32,
    icon: "jwj32",
    name: "白桑格利亚"
  }, {
    id: 33,
    icon: "jwj33",
    name: "龙舌兰日出"
  }, {
    id: 34,
    icon: "jwj34",
    name: "金酒苏打"
  }, {
    id: 35,
    icon: "jwj35",
    name: "菠萝代基里"
  }, {
    id: 36,
    icon: "jwj36",
    name: "粉红玫瑰"
  }, {
    id: 37,
    icon: "jwj37",
    name: "绿色蚱蜢"
  }, {
    id: 38,
    icon: "jwj38",
    name: "红龙"
  }, {
    id: 39,
    icon: "jwj39",
    name: "香蕉马天尼"
  }, {
    id: 40,
    icon: "jwj40",
    name: "螺丝起子"
  }, {
    id: 41,
    icon: "jwj41",
    name: "粉红桃子"
  }, {
    id: 42,
    icon: "jwj42",
    name: "柠檬莓果"
  }, {
    id: 43,
    icon: "jwj43",
    name: "内格罗尼"
  }, {
    id: 44,
    icon: "jwj44",
    name: "红粉佳人"
  }, {
    id: 45,
    icon: "jwj45",
    name: "红宝石"
  }, {
    id: 46,
    icon: "jwj46",
    name: "柠檬金汤力"
  }, {
    id: 47,
    icon: "jwj47",
    name: "黑白威士忌"
  }, {
    id: 48,
    icon: "jwj48",
    name: "红樱桃"
  }, {
    id: 49,
    icon: "jwj49",
    name: "性感沙滩"
  }, {
    id: 50,
    icon: "jwj50",
    name: "阿佩罗橙光"
  }];
  this.skin_conf1 = [{
    type: 1,
    id: 1,
    name: "瓶子1",
    icon: "pz04",
    bg: "",
    prefabs: ["bottle_item4", "next_bottle4"],
    video_num: 1,
    gold_num: 0,
    offsetX: 40
  }, {
    type: 1,
    id: 2,
    name: "瓶子2",
    icon: "pz02",
    bg: "",
    prefabs: ["bottle_item2", "next_bottle2"],
    video_num: 2,
    gold_num: 0,
    offsetX: 30
  }, {
    type: 1,
    id: 3,
    name: "瓶子3",
    icon: "pz03",
    bg: "",
    prefabs: ["bottle_item3", "next_bottle3"],
    video_num: 3,
    gold_num: 0,
    offsetX: 12
  }, {
    type: 1,
    id: 4,
    name: "瓶子4",
    icon: "pz01",
    bg: "",
    prefabs: ["bottle_item1", "next_bottle1"],
    video_num: 4,
    gold_num: 0,
    offsetX: 20
  }, {
    type: 1,
    id: 5,
    name: "瓶子5",
    icon: "pz05",
    bg: "",
    prefabs: ["bottle_item5", "next_bottle5"],
    video_num: 1,
    gold_num: 0,
    offsetX: 40
  }, {
    type: 1,
    id: 6,
    name: "瓶子6",
    icon: "pz06",
    bg: "",
    prefabs: ["bottle_item6", "next_bottle6"],
    video_num: 1,
    gold_num: 0,
    offsetX: 40
  }, {
    type: 2,
    id: 1,
    name: "主题1",
    icon: "theme01",
    bg: "bg01",
    prefabs: "",
    video_num: 1,
    gold_num: 100,
    offsetX: 0
  }, {
    type: 2,
    id: 2,
    name: "主题2",
    icon: "theme02",
    bg: "bg02",
    prefabs: "",
    video_num: 2,
    gold_num: 200,
    offsetX: 0
  }, {
    type: 2,
    id: 3,
    name: "主题3",
    icon: "theme03",
    bg: "bg03",
    prefabs: "",
    video_num: 3,
    gold_num: 300,
    offsetX: 0
  }, {
    type: 2,
    id: 4,
    name: "主题4",
    icon: "theme04",
    bg: "bg04",
    prefabs: "",
    video_num: 4,
    gold_num: 400,
    offsetX: 0
  }, {
    type: 2,
    id: 5,
    name: "主题5",
    icon: "theme05",
    bg: "bg05",
    prefabs: "",
    video_num: 1,
    gold_num: 500,
    offsetX: 0
  }, {
    type: 2,
    id: 6,
    name: "主题6",
    icon: "theme06",
    bg: "bg06",
    prefabs: "",
    video_num: 1,
    gold_num: 600,
    offsetX: 0
  }, {
    type: 2,
    id: 7,
    name: "主题7",
    icon: "theme07",
    bg: "bg07",
    prefabs: "",
    video_num: 1,
    gold_num: 700,
    offsetX: 0
  }, {
    type: 2,
    id: 8,
    name: "主题8",
    icon: "theme08",
    bg: "bg08",
    prefabs: "",
    video_num: 1,
    gold_num: 700,
    offsetX: 0
  }, {
    type: 3,
    id: 1,
    name: "颜色1",
    icon: "ys01",
    bg: "",
    prefabs: "",
    video_num: 1,
    gold_num: 0,
    offsetX: 0
  }, {
    type: 3,
    id: 2,
    name: "颜色2",
    icon: "ys02",
    bg: "",
    prefabs: "",
    video_num: 4,
    gold_num: 0,
    offsetX: 0
  }, {
    type: 3,
    id: 3,
    name: "颜色3",
    icon: "ys03",
    bg: "",
    prefabs: "",
    video_num: 1,
    gold_num: 0,
    offsetX: 0
  }];
  r.ConfData.skinConf.parse("skin_conf", this.skin_conf1);
  i.default.clone(this.cg_lv_list, r.ConfData.levelConf.lv_list);
}).prototype.parse = function (t, e) {
  for (var o in this) {
    e.hasOwnProperty(o) && (this[o] = e[o]);
  }
  e.add_time && (this.add_time_utc = 1e3 * e.add_time, n.default.compare(this.add_time_utc, Date.now())) && (a.App.track.is_new = 1);
  s.default.config == t && e.cg_lv_list && i.default.clone(e.cg_lv_list, r.ConfData.levelConf.lv_list);
  s.default.config == t && this.skin_conf1 && r.ConfData.skinConf.parse("skin_conf", this.skin_conf1);
  console.log("[ data ] >", e);
};
c = l;
exports.GameSetting = new c();