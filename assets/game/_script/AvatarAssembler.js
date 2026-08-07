var i;
var n;
var a;
var def_AvatarAssembler;
var s;
var c;
i = require("GTAutoFitSpriteAssembler2D");
a = cc.gfx;
n = new a.VertexFormat([{
  name: a.ATTR_POSITION,
  type: a.ATTR_TYPE_FLOAT32,
  num: 2
}, {
  name: a.ATTR_UV0,
  type: a.ATTR_TYPE_FLOAT32,
  num: 2
}, {
  name: "a_p",
  type: a.ATTR_TYPE_FLOAT32,
  num: 2
}, {
  name: "a_q",
  type: a.ATTR_TYPE_FLOAT32,
  num: 2
}]);
s = i.default;
c = function () {
  var t;
  (t = null !== s && s.apply(this, arguments) || this).floatsPerVert = 8;
  return t;
};
__extends(c, s);
c.prototype.initData = function () {
  var t;
  (t = this._renderData).createFlexData(0, this.verticesCount, this.indicesCount, this.getVfmt());
  var e = t.iDatas[0];
  var o = e.length / 6;
  var i = 0;
  for (var n = 0; i < o; i++) {
    var a;
    a = 4 * i;
    e[n++] = a;
    e[n++] = 1 + a;
    e[n++] = 2 + a;
    e[n++] = 1 + a;
    e[n++] = 3 + a;
    e[n++] = 2 + a;
  }
};
c.prototype.getVfmt = function () {
  return n;
};
c.prototype.getBuffer = function () {
  return cc.renderer._handle.getBuffer("mesh", this.getVfmt());
};
c.prototype.updateColor = function () {};
c.prototype.updateUVs = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  var r;
  s.prototype.updateUVs.call(this, t);
  e = this._uv;
  a = t._spriteFrame.isRotated();
  r = e[0];
  i = e[2];
  n = e[1];
  o = e[5];
  if (a) {
    r = e[1];
    i = e[3];
    n = e[0];
    o = e[4];
  }
  var c = 1 / (i - r);
  var l = -r * c;
  var p = 1 / (n - o);
  var u = -o * p;
  var h = this.uvOffset;
  var d = this.floatsPerVert;
  var _ = this._renderData.vDatas[0];
  for (var f = 0; f < 4; f++) {
    var m;
    m = d * f + h;
    if (a) {
      _[m + 2] = p;
      _[m + 3] = c;
      _[m + 4] = u;
      _[m + 5] = l;
    } else {
      _[m + 2] = c;
      _[m + 3] = p;
      _[m + 4] = l;
      _[m + 5] = u;
    }
  }
};
def_AvatarAssembler = c;
exports.default = def_AvatarAssembler;