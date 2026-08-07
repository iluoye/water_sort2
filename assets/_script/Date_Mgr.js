Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Date_Mgr = function () {
  function _ctor() {}
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Now_Time", {
    get: function () {
      return new Date().getTime();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Convert_StringToDate = function (t) {
    return new Date(Date.parse(t));
  };
  _ctor.prototype.get_time = function (t) {
    undefined === t && (t = null);
    var e = null == t ? new Date() : t;
    var n = e.getFullYear();
    var a = e.getMonth() + 1;
    var o = e.getDate();
    var i = e.getHours();
    var _ = e.getMinutes();
    var s = e.getSeconds();
    var c = e.getTime();
    console.log("时间： %s 年  %s月   %s日   %s时   %s分   %s秒", n, a, o, i, _, s);
    return {
      Year: n,
      Month: a,
      Day: o,
      Hour: i,
      Minute: _,
      Second: s,
      Timestap: c
    };
  };
  _ctor.prototype.toTimeString = function (t) {
    if (t <= 0) {
      return "00:00:00";
    }
    t = Math.floor(t);
    var e = Math.floor(t / 3600);
    t -= 3600 * e;
    var n = Math.floor(t / 60);
    var a = "";
    a += e > 0 ? e < 10 ? "0" + e : e : "00";
    a += ":";
    a += n > 0 ? n < 10 ? "0" + n : n : "00";
    return (a += ":") + ((t -= 60 * n) > 0 ? t < 10 ? "0" + t : t : "00");
  };
  _ctor.prototype.Check_Time = function (t) {
    return !!t && this.Now_Time >= t.getTime();
  };
  _ctor.prototype.Time_Diff = function (t, e) {
    return Math.abs(t - e) / 1e3;
  };
  _ctor.instance = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Date_Mgr;