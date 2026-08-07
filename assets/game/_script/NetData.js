var i;
var n;
var a;
var r;
var s;
exports.NetData = undefined;
n = require("App");
i = require("EventTypes");
r = require("NetHelper");
s = function () {
  this._gameData = null;
  this._inviteList = [];
  this._helpList = [];
  this._rankList1 = [];
  this._rankList2 = [];
  this._rankList3 = [];
  this._tzNum = 0;
  this.province = "";
  this.isAdd = false;
  this.initData();
};
Object.defineProperty(s.prototype, "gameData", {
  get: function () {
    return this._gameData;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "inviteList", {
  get: function () {
    return this._inviteList;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "rankList1", {
  get: function () {
    return this._rankList1;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "rankList2", {
  get: function () {
    return this._rankList2;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "rankList3", {
  get: function () {
    return this._rankList3;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "helpList", {
  get: function () {
    return this._helpList;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(s.prototype, "tzNum", {
  get: function () {
    return this._tzNum;
  },
  enumerable: false,
  configurable: true
});
s.prototype.addTzNum = function (t) {
  if (!this.isAdd) {
    this.isAdd = true;
    this._tzNum += t;
  }
};
s.prototype.parse = function (t, e) {
  if (t == r.default.getData) {
    this._gameData = null == e ? undefined : e.gamedata;
    console.log("[ 远程游戏数据： ] >", this._gameData);
  }
  if (t == r.default.getInviterInfo) {
    this._inviteList = e.list;
    console.log("[ 邀请列表 ] >", e);
  }
  if (t == r.default.getAssistList) {
    this._helpList = e || [];
    console.log("[ 助力 ] >", e);
  }
  if (t == r.default.getCustoms) {
    this._tzNum = (null == e ? undefined : e.num) || 0;
    console.log("[ 挑战通关 ] >", e);
    n.App.event.emit(i.default.On_Tz_Num_Update);
  }
};
s.prototype.setRankData = function (t, e) {
  if (1 == t) {
    this._rankList3 = e;
  } else if (3 == t) {
    this._rankList2 = e;
  } else {
    4 == t && (this._rankList1 = e);
  }
  console.log("[ 排行榜 ] >", t, e);
  n.App.event.emit(i.default.On_Rank_Data_Update, t);
};
s.prototype.initData = function () {
  this._inviteList = [{
    id: 1,
    nickname: "",
    avatarurl: "",
    ip_city: "",
    p_level: 1,
    s_level: 1,
    uid: 2
  }, {
    id: 2,
    nickname: "曲终人不散",
    avatarurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/AB3601472246A81291208F53018B434A/100",
    ip_city: "西藏",
    p_level: 6,
    s_level: 2,
    uid: 3
  }];
  this._rankList1 = [{
    nickname: "",
    headimgurl: "",
    val: 1e3,
    openid: ""
  }, {
    nickname: "曲终人不散",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/AB3601472246A81291208F53018B434A/100",
    val: 800,
    openid: ""
  }, {
    nickname: "拾玖い",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 700,
    openid: ""
  }, {
    nickname: "画中人",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 600,
    openid: ""
  }, {
    nickname: "世俗",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 500,
    openid: ""
  }, {
    nickname: "鸢时十二",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 400,
    openid: ""
  }];
  this._rankList2 = [{
    nickname: "曲终人不散",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/AB3601472246A81291208F53018B434A/100",
    val: 800,
    openid: ""
  }, {
    nickname: "拾玖い",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 700,
    openid: ""
  }, {
    nickname: "画中人",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 600,
    openid: ""
  }, {
    nickname: "世俗",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 500,
    openid: ""
  }, {
    nickname: "鸢时十二",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 400,
    openid: ""
  }];
  this._rankList3 = [{
    nickname: "世俗",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 500,
    openid: ""
  }, {
    nickname: "鸢时十二",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/780B13E7B6946C0CB4FD7E4472189326/100",
    val: 400,
    openid: ""
  }, {
    nickname: "曲终人不散曲终人不散",
    headimgurl: "https://thirdqq.qlogo.cn/qqapp/1110439699/AB3601472246A81291208F53018B434A/100",
    val: 100,
    openid: ""
  }];
};
a = s;
exports.NetData = new a();