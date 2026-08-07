var def_GTSimpleSpriteAssembler2D;
var n;
var a;
n = require("GTAssembler2D").default;
a = function () {
  return null !== n && n.apply(this, arguments) || this;
};
__extends(a, n);
a.prototype.updateRenderData = function (t) {
  this.packToDynamicAtlas(t, t._spriteFrame);
  n.prototype.updateRenderData.call(this, t);
};
a.prototype.updateUVs = function (t) {
  var e = t._spriteFrame.uv;
  var o = this.uvOffset;
  var i = this.floatsPerVert;
  var n = this._renderData.vDatas[0];
  for (var a = 0; a < 4; a++) {
    var r;
    var s;
    r = 2 * a;
    n[s = i * a + o] = e[r];
    n[s + 1] = e[1 + r];
  }
};
a.prototype.updateVerts = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  var r;
  var s;
  var c;
  var l;
  var p;
  var u;
  var h;
  var d;
  var _;
  var f;
  var m;
  var y;
  var g;
  var v;
  var b;
  v = (y = t.node).width;
  l = y.height;
  i = y.anchorX * v;
  h = y.anchorY * l;
  if (t.trim) {
    o = -i;
    s = -h;
    _ = v - i;
    f = l - h;
  } else {
    r = (g = t.spriteFrame)._originalSize.width;
    e = g._originalSize.height;
    n = g._rect.width;
    b = g._rect.height;
    p = (c = g._offset).x + (r - n) / 2;
    a = c.x - (r - n) / 2;
    o = p * (u = v / r) - i;
    s = (c.y + (e - b) / 2) * (d = l / e) - h;
    _ = v + a * u - i;
    f = l + (c.y - (e - b) / 2) * d - h;
  }
  (m = this._local)[0] = o;
  m[1] = s;
  m[2] = _;
  m[3] = f;
  this.updateWorldVerts(t);
};
def_GTSimpleSpriteAssembler2D = a;
exports.default = def_GTSimpleSpriteAssembler2D;