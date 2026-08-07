Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Res_Data = require("Res_Data");
var $9Asset_Mgr = require("Asset_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Res_Mgr = function () {
  function _ctor() {
    this.arrDir = [];
    this.resIndex = 0;
    this._callBack = null;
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
  _ctor.prototype.Get_ResDir = function (t) {
    t || (t = false);
    var e = [];
    Object.values($9Res_Data.default.RESOURCES_PATH).map(function (n) {
      if (t) {
        n.indexOf("subpackage") >= 0 && e.push(n.split("/")[1]);
      } else {
        n.indexOf("subpackage") < 0 && e.push(n);
      }
    });
    return e;
  };
  _ctor.prototype.Get_Bundle_Dir = function () {
    var t = [];
    Object.values($9Res_Data.default.BUNDLE_NAME).map(function (e) {
      t.push(e);
    });
    return t;
  };
  _ctor.prototype.Is_Sub = function (t) {
    return t.indexOf("subpackage") >= 0;
  };
  _ctor.prototype.Load_AllRes = function (t) {
    undefined === t && (t = null);
    this._callBack = t;
    this.arrDir = this.Get_ResDir();
    console.info("---> resources 中的子文件", this.arrDir);
    this.mapPaths = new Map();
    this.resIndex = 0;
    this.StartLoadRes();
  };
  _ctor.prototype.StartLoadRes = function () {
    var t = this;
    if (this.resIndex <= this.arrDir.length - 1) {
      var e = this.arrDir[this.resIndex];
      cc.resources.loadDir(e, function () {
        t.LoadResOK(e);
      });
    } else {
      this._callBack && this._callBack();
    }
  };
  _ctor.prototype.LoadResOK = function (t) {
    var e = this;
    cc.resources.getDirWithPath(t).map(function (t) {
      var n = t.path;
      var a = n.split("/");
      e.mapPaths.set(e.arrDir[e.resIndex] + "_" + a[a.length - 1], n);
    });
    this.resIndex++;
    this.StartLoadRes();
  };
  _ctor.prototype.LoadResAsync = function (t, n, a) {
    var o;
    cc.resources.load(t, n, function (n, i) {
      if (n) {
        cc.warn("res path: " + t + " not exist");
      } else {
        o = i;
        if (a) {
          a(n, i), a = null;
        }
        e.Instance.Add_PathToMap(t);
      }
    });
    cc.log("LoadResAsync _res -> ", o);
  };
  _ctor.prototype.LoadRes_Async = function (t, n) {
    return new Promise(function (a, o) {
      cc.resources.load(t, n, function (n, i) {
        if (n) {
          return o(new Error("res path: " + t + " not exist"));
        }
        e.Instance.Add_PathToMap(t);
        a(i);
      });
    });
  };
  _ctor.prototype.Add_PathToMap = function (t) {
    var e = t.split("/");
    var n = e[e.length - 2] + "_" + e[e.length - 1];
    this.Is_ResExist(n) || this.mapPaths.set(n, t);
  };
  _ctor.prototype.Is_ResExist = function (t) {
    return this.mapPaths.has(t);
  };
  _ctor.prototype.Get_Res = function (t, e) {
    var n = cc.resources.get(this.mapPaths.get(t), e);
    n || cc.warn("res path: " + t + " not exist");
    return n;
  };
  _ctor.prototype.Get_Preb = function (t, e) {
    if (e && "" != e) {
      return $9Asset_Mgr.default.Instance.Get_Res(e, $9Res_Data.default.PATH._PREFAB + "_" + t, cc.Prefab);
    }
    var n = $9Res_Data.default.PATH._PREFAB + "_" + t;
    return this.Get_Res(n, cc.Prefab);
  };
  _ctor.prototype.Get_Img = function (t) {
    return this.Get_Res(t, cc.SpriteFrame);
  };
  _ctor.prototype.Get_Img_From_List = function (t, e) {
    return this.Get_Res(t, cc.SpriteAtlas).getSpriteFrame(e);
  };
  _ctor.prototype.GetJson = function (t, e) {
    var n;
    if (e && "" != e) {
      n = $9Asset_Mgr.default.Instance.Get_Res(e, $9Res_Data.default.PATH._JSON + "_" + t, cc.JsonAsset);
    } else {
      var i = $9Res_Data.default.PATH._JSON + "_" + t;
      n = this.Get_Res(i, cc.JsonAsset);
    }
    if (n.json) {
      return n.json;
    } else {
      return {};
    }
  };
  _ctor.prototype.Get_DragonBones_Asset = function (t) {
    return this.Get_Res(t, dragonBones.DragonBonesAsset);
  };
  _ctor.prototype.Get_DragonBones_AtlasAsset = function (t) {
    return this.Get_Res(t, dragonBones.DragonBonesAtlasAsset);
  };
  _ctor.prototype.Get_Audio = function (t, e) {
    t = $9Res_Data.default.PATH._AUDIO + "_" + t;
    return this.Get_Res(t, e);
  };
  _ctor.instance = new e();
  return e = __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Res_Mgr;