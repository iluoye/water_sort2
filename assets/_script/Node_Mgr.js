Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Node_Mgr = function (t) {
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
  _ctor.prototype.get_Native_To_World_Pos = function (t) {
    return t.parent.convertToWorldSpaceAR(t.position);
  };
  _ctor.prototype.Vec2_To_Vec3 = function (t) {
    return new cc.Vec3(t.x, t.y);
  };
  _ctor.prototype.Vec3_To_Vec2 = function (t) {
    return new cc.Vec2(t.x, t.y);
  };
  _ctor.prototype.get_Pos_Round = function (t, e) {
    return {
      Left_Top: t.add(cc.v2(.5 * e.width * -1, .5 * e.height)),
      Left_Bottom: t.add(cc.v2(.5 * e.width * -1, .5 * e.height * -1)),
      Right_Top: t.add(cc.v2(.5 * e.width, .5 * e.height)),
      Right_Bottom: t.add(cc.v2(.5 * e.width, .5 * e.height * -1))
    };
  };
  _ctor.prototype.get_Bound = function (t) {
    undefined === t && (t = null);
    if (t) {
      return t.getBoundingBox();
    } else {
      return null;
    }
  };
  _ctor.prototype.Is_Overlapping = function (t, e) {
    var n = t.getBoundingBoxToWorld();
    var a = e.getBoundingBoxToWorld();
    return a.xMin > n.xMin && a.xMin < n.xMax && a.yMin > n.yMin && a.yMin < n.yMax || n.xMin > a.xMin && n.xMin < a.xMax && n.yMin > a.yMin && n.yMin < a.yMax;
  };
  _ctor.prototype.Is_Intersect = function (t, e) {
    return cc.Intersection.polygonPolygon(t.getComponent(cc.BoxCollider).world.points, e.getComponent(cc.BoxCollider).world.points);
  };
  _ctor.prototype.Is_Intersect_PolygonCollider = function (t, e) {
    return cc.Intersection.polygonPolygon(t.getComponent(cc.PolygonCollider).world.points, e.getComponent(cc.PolygonCollider).world.points);
  };
  _ctor.prototype.Check_Pos_In_Other_Node = function (t, e, n) {
    return t.x > e.x - .5 * n.width && t.x < e.x + .5 * n.width && t.y > e.y - .5 * n.height && t.y < e.y + .5 * n.height;
  };
  _ctor.prototype.Move_BezierTo = function (t, e, n, a, o, i) {
    undefined === e && (e = 1);
    cc.tween(t).bezierTo(e, n, a, o).call(function () {
      i && i();
    }).start();
  };
  _ctor._ins = new n();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Node_Mgr;