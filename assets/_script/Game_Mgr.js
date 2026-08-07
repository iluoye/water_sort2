Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Game_Mgr = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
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
  _ctor.prototype.init = function () {};
  _ctor.prototype.get_Item = function (t, e) {
    var n = cc.sys.localStorage.getItem(t);
    if (n && "undefined" !== n) {
      n = JSON.parse(n);
    } else {
      this.set_Item(t, e);
      n = 0 == e ? 0 : e || null;
    }
    return n;
  };
  _ctor.prototype.set_Item = function (t, e) {
    cc.sys.localStorage.setItem(t, JSON.stringify(e));
  };
  _ctor.prototype.pause = function () {
    cc.director.pause();
  };
  _ctor.prototype.resume = function () {
    cc.director.resume();
  };
  _ctor.prototype.game_pause = function () {
    cc.game.pause();
  };
  _ctor.prototype.game_resume = function () {
    cc.game.resume();
  };
  Object.defineProperty(_ctor.prototype, "_FrameRate", {
    get: function () {
      return cc.game.getFrameRate();
    },
    set: function (t) {
      cc.game.setFrameRate(t);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_PhysicsManager", {
    get: function () {
      return cc.director.getPhysicsManager();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_Physics_Enabled", {
    set: function (t) {
      n.Instance._PhysicsManager.enabled = t;
      t && (n.Instance._PhysicsManager.debugDrawFlags = 0);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_CollisionManager", {
    get: function () {
      return cc.director.getCollisionManager();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_Collision_Enabled", {
    set: function (t) {
      n.Instance._CollisionManager.enabled = t;
    },
    enumerable: false,
    configurable: true
  });
  _ctor._ins = new n();
  return n = __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Game_Mgr;