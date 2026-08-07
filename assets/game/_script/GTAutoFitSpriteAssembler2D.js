var def_GTAutoFitSpriteAssembler2D;
var n;
var a;
n = require("GTSimpleSpriteAssembler2D").default;
a = function () {
  var t;
  (t = null !== n && n.apply(this, arguments) || this)._uv = [];
  return t;
};
__extends(a, n);
a.prototype.updateUVs = function (t) {
  var e;
  var o;
  e = t._spriteFrame.getRect();
  o = t.node;
  if (e.width && e.height && o.width && o.height) {
    var i;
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
    Object.assign(this._uv, t._spriteFrame.uv);
    a = this._uv;
    l = e.width / o.width;
    r = e.height / o.height;
    u = t._spriteFrame.isRotated();
    p = a[0];
    c = a[2];
    s = a[1];
    d = a[5];
    if (u) {
      p = a[1];
      c = a[3];
      s = a[0];
      d = a[4];
    }
    if (r < l) {
      p = a[0 + (i = u ? 1 : 0)] = a[4 + i] = (_ = .5 * (p + c)) - (h = .5 * (c - p) * (r / l));
      c = a[2 + i] = a[6 + i] = _ + h;
    } else {
      s = a[1 + (i = u ? -1 : 0)] = a[3 + i] = (_ = .5 * (s + d)) + (h = .5 * (s - d) * (l / r));
      d = a[5 + i] = a[7 + i] = _ - h;
    }
    var f = this.uvOffset;
    var m = this.floatsPerVert;
    var y = this._renderData.vDatas[0];
    for (var g = 0; g < 4; g++) {
      var v;
      var b;
      v = 2 * g;
      y[b = m * g + f] = a[v];
      y[b + 1] = a[1 + v];
    }
  } else {
    n.prototype.updateUVs.call(this, t);
  }
};
def_GTAutoFitSpriteAssembler2D = a;
exports.default = def_GTAutoFitSpriteAssembler2D;