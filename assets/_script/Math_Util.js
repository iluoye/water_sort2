Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Math_Util = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  _ctor.Create_Random = function (t, e) {
    var n = Math.min(t, e);
    var a = Math.max(t, e);
    return Math.floor(Math.random() * (a - n)) + n;
  };
  _ctor.Create_Random_Except = function (t, e, n) {
    var a = Math.min(t, e);
    var o = Math.max(t, e);
    var i = Math.floor(Math.random() * (o - a)) + a;
    do {
      i = Math.floor(Math.random() * (o - a)) + a;
    } while (n.indexOf(i) >= 0);
    return i;
  };
  _ctor.Create_Random_Array_NotRepeat = function (t, e, n) {
    var a = [];
    for (var o = 0; o < n;) {
      var i = this.Create_Random(t, e);
      if (a.indexOf(i) < 0) {
        a.push(i);
        o++;
      }
    }
    return a;
  };
  _ctor.Create_Random_Array_NotRepeat_Except = function (t, e, n, a) {
    var o = [];
    for (var i = 0; i < n;) {
      var _ = this.Create_Random(t, e);
      if (o.indexOf(_) < 0 && a.indexOf(_) < 0) {
        o.push(_);
        i++;
      }
    }
    return o;
  };
  _ctor.Create_Random_Array = function (t, e, n) {
    var a = [];
    for (var o = 0; o < n;) {
      var i = this.Create_Random(t, e);
      a.push(i);
      o++;
    }
    return a;
  };
  _ctor.Is_Probability = function (t, e) {
    return this.Create_Random(t, e) <= t;
  };
  _ctor.Get_Distance = function (t, e) {
    var n = cc.v2(e.x - t.x, e.y - t.y);
    return Math.sqrt(n.x * n.x + n.y * n.y);
  };
  _ctor.Rad_To_Angle = function (t) {
    return 180 * t / Math.PI;
  };
  _ctor.Angle_To_Rad = function (t) {
    return t * Math.PI / 180;
  };
  _ctor.Get_Radian = function (t, e) {
    return Math.atan2(e.y - t.y, e.x - t.x);
  };
  _ctor.Get_Angle = function (t, e) {
    var n = this.Get_Radian(t, e);
    return this.Rad_To_Angle(n);
  };
  _ctor.Get_Pos = function (t, e, n) {
    return cc.v3(t.x + Math.cos(e) * n, t.y + Math.sin(e) * n);
  };
  _ctor.Get_Reflect = function (t, e) {
    return t.sub(e.mul(2 * cc.Vec3.dot(t, e)));
  };
  _ctor.Get_Reflect_V2 = function (t, e) {
    return t.sub(e.mul(2 * cc.Vec2.dot(t, e)));
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Math_Util;