Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TIME_FORMAT = exports.COUNT_DOWN_TYPE = undefined;
var a;
var o;
var $9Date_Mgr = require("Date_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (t) {
  t[t.DAOJISHI = 1] = "DAOJISHI";
  t[t.ZHENGJISHI = 2] = "ZHENGJISHI";
})(a = exports.COUNT_DOWN_TYPE || (exports.COUNT_DOWN_TYPE = {}));
(function (t) {
  t[t.TIME = 1] = "TIME";
  t[t.TIME_M = 2] = "TIME_M";
  t[t.NUMBER = 3] = "NUMBER";
})(o = exports.TIME_FORMAT || (exports.TIME_FORMAT = {}));
var def_Count_Down = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.lbl_CountDown = null;
    e._Id = 0;
    e._Time_S = 0;
    e._fun_TimeEnd = null;
    e._fun_TimeRun = null;
    e._Count_Down_Type = a.DAOJISHI;
    e._Time_Format = o.NUMBER;
    e._Arr_Str = [];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.start = function () {};
  _ctor.prototype.Time_Begin = function (t, e, n, a, o) {
    undefined === t && (t = 0);
    undefined === e && (e = 0);
    undefined === n && (n = 1);
    undefined === a && (a = null);
    undefined === o && (o = null);
    this.unschedule(this.Time_CountDown);
    this._Id = t;
    this._Time_S = e;
    this._fun_TimeEnd = a;
    this._fun_TimeRun = o;
    this.Show_LblCountDown();
    this.schedule(this.Time_CountDown, n);
  };
  _ctor.prototype.Time_CountDown = function () {
    switch (this._Count_Down_Type) {
      case a.ZHENGJISHI:
        this._Time_S += 1;
        break;
      default:
        this._Time_S -= 1;
    }
    this.Show_LblCountDown();
    this._fun_TimeRun && this._fun_TimeRun();
    if (this._Arr_Str.length > 0) {
      this._Time_S < 0 && this.Time_End();
    } else {
      this._Time_S <= 0 && this.Time_End();
    }
  };
  _ctor.prototype.Time_End = function () {
    this.unschedule(this.Time_CountDown);
    if (this._fun_TimeEnd) {
      console.log("this._fun_TimeEnd -> ", this._fun_TimeEnd);
      this._fun_TimeEnd(this._Id);
    }
  };
  _ctor.prototype.Show_LblCountDown = function () {
    if (this._Arr_Str.length > 0) {
      this.lbl_CountDown.getComponent(cc.Label).string = this._Arr_Str[this._Arr_Str.length - this._Time_S - 1] + "";
    } else {
      switch (this._Time_Format) {
        case o.TIME:
          this.lbl_CountDown.getComponent(cc.Label).string = $9Date_Mgr.default.Instance.toTimeString(this._Time_S);
          break;
        case o.TIME_M:
          var t = $9Date_Mgr.default.Instance.toTimeString(this._Time_S);
          this.lbl_CountDown.getComponent(cc.Label).string = t.substring(3);
          break;
        default:
          this.lbl_CountDown.getComponent(cc.Label).string = this._Time_S + "";
      }
    }
  };
  _ctor.prototype.Time_Pause = function () {
    this.unschedule(this.Time_CountDown);
  };
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "lbl_CountDown", undefined);
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Count_Down;