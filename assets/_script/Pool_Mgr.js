Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9UI_Mgr = require("UI_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Pool_Mgr = function () {
  function _ctor() {
    this._Max_Count = 50;
    this._Arr_Scene = [];
  }
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.init = function () {
    this._map_Pool = new Map();
    this.init_Pool();
  };
  _ctor.prototype.init_Pool = function () {
    this._Arr_Scene = [];
    for (var t = 0; t < this._Arr_Scene.length; t++) {
      this._map_Pool.set(this._Arr_Scene[t]._sceneName, new cc.NodePool());
      for (var e = 0; e < this._Max_Count; e++) {
        this._map_Pool.get(this._Arr_Scene[t]._sceneName).put($9UI_Mgr.default.Instance.Get_UI(this._Arr_Scene[t]));
      }
    }
  };
  _ctor.prototype.get_One = function (t) {
    var e = this._map_Pool.get(t._sceneName);
    if (e && e.size() > 0) {
      return e.get();
    } else {
      return $9UI_Mgr.default.Instance.Get_UI(t);
    }
  };
  _ctor.prototype.put_One = function (t, e, n) {
    undefined === n && (n = false);
    if (e) {
      var a = this._map_Pool.get(t._sceneName);
      if (a) {
        n && e.cleanup();
        a.put(e);
      }
    }
  };
  _ctor.prototype.put_Some = function (t, e, n) {
    undefined === n && (n = false);
    if (e && 0 != e.length) {
      var a = this._map_Pool.get(t._sceneName);
      a && e.forEach(function (t) {
        n && t.cleanup();
        a.put(t);
      });
    }
  };
  _ctor.instance = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Pool_Mgr;