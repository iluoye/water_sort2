Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GAME_TYPE = exports.MODE = undefined;
var a;
var o;
var $9Event_Mgr = require("Event_Mgr");
var $9Common_Data = require("Common_Data");
var $9Event_Data = require("Event_Data");
var $9Game_Data = require("Game_Data");
(function (t) {
  t[t.Normal = 1] = "Normal";
  t[t.JiNan = 2] = "JiNan";
  t[t.ChouJiang = 3] = "ChouJiang";
  t[t.MoRi = 4] = "MoRi";
  t[t.JiangShi = 5] = "JiangShi";
})(a = exports.MODE || (exports.MODE = {}));
(function (t) {
  t.NingMeng = "NingMeng";
  t.WenZi = "WenZi";
})(o = exports.GAME_TYPE || (exports.GAME_TYPE = {}));
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_My_Data = function () {
  function _ctor() {
    this._Select_Mode = a.Normal;
    this._Select_Game_Type = o.NingMeng;
    this.Game_Title = new Map([[o.NingMeng, "柠檬"], [o.WenZi, "蚊子"]]);
    this._Cur_Map_Id = 1;
    this.Max_Level = 10;
    this.Cur_Level_Id = 1;
    this.Select_Level = 1;
    this.Select_Level_Id = 1;
    this._Min_Game_Camera_ZoomRatio = .2;
    this._Game_Play_Time_S = 0;
    this._Is_First_Play_Game = true;
    this._Cut_NiMeng_Count = 0;
    this.My_Game_Data = {
      Energy: 0,
      Coin: 0
    };
  }
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.init = function () {};
  Object.defineProperty(_ctor.prototype, "Energy", {
    get: function () {
      return this.My_Game_Data.Energy;
    },
    set: function (t) {
      if (this.My_Game_Data.Energy != t) {
        this.My_Game_Data.Energy = t;
        $9Event_Mgr.default.Instacne.emit($9Event_Data.default.TYPE.Energy);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Coin", {
    get: function () {
      return this.My_Game_Data.Coin;
    },
    set: function (t) {
      if (this.My_Game_Data.Coin != t) {
        this.My_Game_Data.Coin = t;
        $9Event_Mgr.default.Instacne.emit($9Event_Data.default.TYPE.Coin);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Sound", {
    get: function () {
      return {
        Bgm: "Bgm",
        Button: "Button",
        Success: "Success",
        Failed: "Failed"
      };
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.clear = function () {
    $9Game_Data.default.Instance.Game_Result = $9Common_Data.GAME_RESULT.NULL;
    this._Cut_NiMeng_Count = 0;
  };
  _ctor._ins = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_My_Data;