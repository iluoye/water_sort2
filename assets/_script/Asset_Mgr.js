Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Res_Mgr = require("Res_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Asset_Mgr = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.map_Bundles = new Map();
    e.resIndex = 0;
    e._callBack = null;
    e._arr_Sub = [];
    return e;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Load_Subpackage = function (t) {
    undefined === t && (t = null);
    this.mapPaths = new Map();
    this._callBack = t;
    this.resIndex = 0;
    this._arr_Sub = $9Res_Mgr.default.Instance.Get_Bundle_Dir();
    this.Start_Load();
  };
  _ctor.prototype.Start_Load = function () {
    return __awaiter(this, undefined, undefined, function () {
      var t;
      return __generator(this, function (e) {
        switch (e.label) {
          case 0:
            if (this.resIndex <= this._arr_Sub.length - 1) {
              return t = this._arr_Sub[this.resIndex], console.info("分包 name : " + t), [4, this.Load_Bundle(t)];
            } else {
              return [3, 2];
            }
          case 1:
            e.sent();
            console.log("分包 " + t + " 加载成功--------------");
            this.resIndex++;
            this.Start_Load();
            return [3, 3];
          case 2:
            this._callBack && this._callBack();
            e.label = 3;
          case 3:
            return [2];
        }
      });
    });
  };
  _ctor.prototype.Load_Bundle = function (t) {
    var e = this;
    return new Promise(function (n, a) {
      cc.assetManager.loadBundle(t, function (o, i) {
        if (o) {
          return a(new Error("res name: " + t + " not exist"));
        }
        i.getDirWithPath("./").map(function (n) {
          var a = n.path;
          i.loadDir(a);
          var o = a.split("/");
          if (t.indexOf("images") >= 0 || t.indexOf("audio") >= 0 || t.indexOf("animations") >= 0 || a.indexOf("images") >= 0 || a.indexOf("audio") >= 0 || a.indexOf("animations") >= 0) {
            e.mapPaths.set(t + "_" + a, a);
          } else if (o.length > 1) {
            e.mapPaths.set(t + "_" + o[0] + "_" + o[o.length - 1], a);
          } else {
            1 == o.length && e.mapPaths.set(t + "_" + o[0], a);
          }
        });
        e.map_Bundles.set(i.name, i);
        n(i);
      });
    });
  };
  _ctor.prototype.Get_Bundle = function (t) {
    return cc.assetManager.getBundle(t);
  };
  _ctor.prototype.Get_Res = function (t, e, n) {
    var a = this.Get_Bundle(t);
    var o = t + "_" + e;
    if (a) {
      var i = this.mapPaths.get(o);
      var _ = a.get(i, n);
      if (_) {
        return _;
      }
      console.error("Get_Res  asset = null ");
    } else {
      new Error("bundle: " + t + " not exist");
    }
  };
  _ctor._ins = new n();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Asset_Mgr;