Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var $9Scene_Data = require("Scene_Data");
var $9Res_Mgr = require("Res_Mgr");
var $9Scene_Mgr = require("Scene_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_UI_Mgr = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._is_Print_End = true;
    e.n = 0;
    e._msg = "";
    e._callBack = null;
    e._isEnd = false;
    return e;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Get_UI = function (t, e) {
    if (null != t) {
      var n = "";
      t instanceof $9Scene_Base.default && (n = t._sceneName);
      return cc.instantiate($9Res_Mgr.default.Instance.Get_Preb(n, e));
    }
  };
  _ctor.prototype.Get_UI_By_Name = function (t, e) {
    return cc.instantiate($9Res_Mgr.default.Instance.Get_Preb(t, e));
  };
  _ctor.prototype.Get_UI_By_Prefab = function (t) {
    return cc.instantiate(t);
  };
  _ctor.prototype.Get_UI_Handler = function (t, e) {
    return t.getComponent(e._sceneName);
  };
  _ctor.prototype.Show_Toast = function () {};
  _ctor.prototype.Show_UI_Animation = function (t, e, n, a) {
    var i = this.Get_UI($9Scene_Data.default.UI._Animation);
    $9Scene_Mgr.default.Instance.Layer_TOP.addChild(i);
    i.getComponent($9Scene_Data.default.UI._Animation._sceneName).show_Ani(t, e, n, a);
  };
  _ctor.prototype.Remove_All_Layer_Top = function () {
    $9Scene_Mgr.default.Instance.Layer_TOP.removeAllChildren();
  };
  _ctor.prototype.Node_Hide = function (t, e, n, a) {
    undefined === t && (t = null);
    undefined === e && (e = 1);
    undefined === n && (n = 1);
    t && cc.tween(t).delay(n).to(e, {
      opacity: 0
    }).call(function () {
      t.opacity = 255;
      t.active = false;
      a && a();
    }).start();
  };
  _ctor.prototype.Node_Scale_Hide = function (t, e) {
    undefined === t && (t = null);
    t && cc.tween(t).to(1, {
      scale: 1.2,
      opacity: 0
    }).call(function () {
      e && e();
    }).start();
  };
  _ctor.prototype.Node_To_Height = function (t, e, n) {
    undefined === t && (t = null);
    undefined === e && (e = null);
    if (t && e) {
      var a = t.height;
      t.height = 0;
      e.opacity = 0;
      cc.tween(t).to(.5, {
        height: a
      }).call(function () {
        e.opacity = 255;
        n && n();
      }).start();
    }
  };
  _ctor.prototype.Node_Scale = function (t, e, n, a, o, i, _) {
    var s = this;
    undefined === t && (t = null);
    undefined === e && (e = true);
    undefined === n && (n = .3);
    undefined === a && (a = 1);
    undefined === o && (o = 1.3);
    undefined === i && (i = 0);
    if (t) {
      var c = t.scaleX;
      var r = t.scaleY;
      if (!e) {
        this._Tween_Node_Scale && this._Tween_Node_Scale.stop();
        return void (t.scale = 1);
      }
      var d = cc.tween(t).to(n, {
        scale: o
      });
      var l = cc.tween(t).to(n, {
        scale: a
      });
      if (c > 0 && r > 0) {
        ;
      } else if (c < 0 && r < 0) {
        d = cc.tween(t).to(n, {
          scale: -1 * o
        });
        l = cc.tween(t).to(n, {
          scale: -1 * a
        });
      } else {
        var u = c > 0 ? 1 : -1;
        var f = r > 0 ? 1 : -1;
        d = cc.tween(t).to(n, {
          scaleX: o * u,
          scaleY: o * f
        });
        l = cc.tween(t).to(n, {
          scaleX: a * u,
          scaleY: a * f
        });
      }
      0 == i && (this._Tween_Node_Scale = cc.tween(t).sequence(d, l).repeatForever().start());
      0 != i && (this._Tween_Node_Scale = cc.tween(t).sequence(d, l).repeat(i).call(function () {
        s._Tween_Node_Scale && s._Tween_Node_Scale.stop();
        t.scale = 1;
        _ && _();
      }).start());
    }
  };
  _ctor.prototype.Node_Scale_Y = function (t, e, n, a, o) {
    undefined === t && (t = null);
    undefined === e && (e = true);
    undefined === n && (n = .3);
    undefined === a && (a = 1);
    undefined === o && (o = 1.3);
    if (t) {
      var i = t.scaleX;
      var _ = t.scaleY;
      if (!e) {
        this._Tween_Node_Scale_Y && this._Tween_Node_Scale_Y.stop();
        return void (t.scale = 1);
      }
      var s = cc.tween(t).to(n, {
        scaleX: 1,
        scaleY: o
      });
      var c = cc.tween(t).to(n, {
        scaleX: 1,
        scaleY: a
      });
      if (i > 0 && _ > 0) {
        ;
      } else if (i < 0 && _ < 0) {
        s = cc.tween(t).to(n, {
          scale: -1 * o
        });
        c = cc.tween(t).to(n, {
          scale: -1 * a
        });
      } else {
        var r = _ > 0 ? 1 : -1;
        s = cc.tween(t).to(n, {
          scaleX: 1,
          scaleY: o * r
        });
        c = cc.tween(t).to(n, {
          scaleX: 1,
          scaleY: a * r
        });
      }
      this._Tween_Node_Scale_Y = cc.tween(t).sequence(s, c).repeatForever().start();
    }
  };
  _ctor.prototype.Node_Angle = function (t, e, n) {
    undefined === t && (t = null);
    undefined === e && (e = 2);
    undefined === n && (n = 5);
    var a = cc.tween(e).to(2, {
      angle: -1 * n
    });
    var o = cc.tween(e).to(2, {
      angle: n
    });
    cc.tween(t).sequence(a, o).repeatForever().start();
  };
  _ctor.prototype.Node_HuangDong = function (t, e, n, a, o) {
    undefined === t && (t = null);
    undefined === e && (e = .03);
    undefined === n && (n = 3);
    undefined === o && (o = 3);
    if (t) {
      var i = t.position.x;
      var _ = t.position.y;
      var s = cc.tween().to(e, {
        position: cc.v2(i + (5 + n), _ + n + 7)
      });
      var c = cc.tween().to(e, {
        position: cc.v2(i - (6 + n), _ + n + 7)
      });
      cc.tween().to(e, {
        position: cc.v2(i - (8 + n), _ + n + 3)
      });
      cc.tween().to(e, {
        position: cc.v2(i + (5 + n), _ - n + 7)
      });
      cc.tween().to(e, {
        position: cc.v2(i - (2 + n), _ + n + 7)
      });
      cc.tween(t).sequence(s, c).repeat(o).call(function () {
        t.position = cc.v3(i, _);
        a && a();
      }).start();
    }
  };
  _ctor.prototype.Node_HuangDong_X = function (t, e, n, a, o) {
    undefined === t && (t = null);
    undefined === e && (e = .03);
    undefined === n && (n = 3);
    undefined === o && (o = 3);
    if (t) {
      var i = t.position.x;
      var _ = t.position.y;
      var s = cc.tween().to(e, {
        position: cc.v2(i + n, _)
      });
      var c = cc.tween().to(e, {
        position: cc.v2(i - n, _)
      });
      cc.tween().to(e, {
        position: cc.v2(i - (8 + n), _ + n + 3)
      });
      cc.tween().to(e, {
        position: cc.v2(i + (5 + n), _ - n + 7)
      });
      cc.tween().to(e, {
        position: cc.v2(i - (2 + n), _ + n + 7)
      });
      cc.tween(t).sequence(s, c).repeat(o).call(function () {
        t.position = cc.v3(i, _);
        a && a();
      }).start();
    }
  };
  _ctor.prototype.Node_HuangDong_Scale = function (t, e, n, a, o) {
    undefined === t && (t = null);
    undefined === e && (e = .3);
    undefined === n && (n = 10);
    undefined === o && (o = 3);
    if (t) {
      var i = t.position.x;
      var _ = t.position.y;
      var s = cc.tween().to(e, {
        position: cc.v2(i, _ + n + 60)
      });
      var c = cc.tween().to(e, {
        position: cc.v2(i, _ - n - 20)
      });
      var r = cc.tween().to(e, {
        position: cc.v2(0, 0),
        scale: 1
      });
      cc.tween(t).parallel(s, c, r).repeat(o).call(function () {
        t.position = cc.v3(i, _);
        t.scale = 1;
        a && a();
      }).start();
    }
  };
  _ctor.prototype.Node_HuangDong_QingHuan = function (t, e, n, a) {
    undefined === t && (t = null);
    undefined === e && (e = true);
    undefined === n && (n = .5);
    undefined === a && (a = 3);
    if (t) {
      if (e) {
        var o = t.position.x;
        var i = t.position.y;
        var _ = cc.tween().to(n, {
          position: cc.v2(o + (5 + a), i + a + 7)
        });
        var s = cc.tween().to(n, {
          position: cc.v2(o - (6 + a), i + a + 7)
        });
        var c = cc.tween().to(n, {
          position: cc.v2(o - (8 + a), i + a + 3)
        });
        var r = cc.tween().to(n, {
          position: cc.v2(o + (5 + a), i - a + 7)
        });
        var d = cc.tween().to(n, {
          position: cc.v2(o - (2 + a), i + a + 7)
        });
        this._Tween_HuangDong_QingHuan = cc.tween(t).sequence(_, s, c, r, d).repeatForever().start();
      } else {
        this._Tween_HuangDong_QingHuan && this._Tween_HuangDong_QingHuan.stop();
      }
    }
  };
  _ctor.prototype.Print_Msg = function (t, e, n, a, o) {
    o || (o = .2);
    a || (a = false);
    this._tar_node = t;
    this._msg = e;
    this._callBack = n;
    this._isEnd = a;
    this._is_Print_End = false;
    if (a) {
      this.Print_Msg_End();
    } else {
      this.n = 0;
      this._tar_node.getComponent(cc.Label).string = "";
      this.schedule(this.Print_Start, o);
    }
  };
  _ctor.prototype.Print_Msg_End = function () {
    console.log("Print_Msg_End");
    this.unschedule(this.Print_Start);
    this._tar_node.getComponent(cc.Label).string = this._msg;
    this._is_Print_End = true;
    this._tar_node = null;
    console.log("_callBack ---> ", this._callBack);
    this._callBack && this._callBack();
  };
  _ctor.prototype.Print_Start = function () {
    if (this.n >= this._msg.length) {
      this.Print_Msg_End();
    } else if (this._tar_node && "" != this._tar_node.name && this._tar_node.getComponent(cc.Label)) {
      this._tar_node.getComponent(cc.Label).string += this._msg[this.n];
      this.n++;
    } else {
      this.Print_Stop();
    }
  };
  _ctor.prototype.Print_Stop = function () {
    this.unschedule(this.Print_Start);
  };
  _ctor.instance = new n();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_UI_Mgr;