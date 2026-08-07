Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Array_Util = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  _ctor.EnumToArray = function (t) {
    return Object.values(t);
  };
  _ctor.Get_Count_Of_Arr = function (t, e) {
    undefined === t && (t = []);
    var n = 0;
    for (var a = 0; a < t.length; a++) {
      t[a] == e && (n += 1);
    }
    return n;
  };
  _ctor.Is_Arr_Equal = function (t, e) {
    var n = true;
    for (var a = 0; a < t.length; a++) {
      if (t[a] != e[a]) {
        n = false;
        break;
      }
    }
    return n;
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Array_Util;