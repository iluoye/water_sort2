var def_GTAssembler2D;
var n;
var a;
n = cc.Assembler;
a = function () {
  var t;
  (t = null !== n && n.apply(this, arguments) || this).verticesCount = 4;
  t.indicesCount = 6;
  t.floatsPerVert = 5;
  t.uvOffset = 2;
  t.colorOffset = 4;
  t._renderData = null;
  t._local = null;
  return t;
};
__extends(a, n);
a.prototype.init = function (t) {
  n.prototype.init.call(this, t);
  this._renderData = new cc.RenderData();
  this._renderData.init(this);
  this.initLocal();
  this.initData();
};
Object.defineProperty(a.prototype, "verticesFloats", {
  get: function () {
    return this.verticesCount * this.floatsPerVert;
  },
  enumerable: false,
  configurable: true
});
a.prototype.initData = function () {
  this._renderData.createQuadData(0, this.verticesFloats, this.indicesCount);
};
a.prototype.initLocal = function () {
  this._local = [];
  this._local.length = 4;
};
a.prototype.updateColor = function (t, e) {
  var o;
  if (o = this._renderData.uintVDatas[0]) {
    e = null != e ? e : t.node.color._val;
    var i = this.floatsPerVert;
    var n = this.colorOffset;
    for (var a = o.length; n < a; n += i) {
      o[n] = e;
    }
  }
};
a.prototype.getBuffer = function () {
  return cc.renderer._handle._meshBuffer;
};
a.prototype.updateWorldVerts = function (t) {
  this.updateWorldVertsWebGL(t);
};
a.prototype.updateWorldVertsWebGL = function (t) {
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
  var w;
  var A;
  var L;
  _ = this._local;
  p = this._renderData.vDatas[0];
  g = (l = t.node._worldMatrix.m)[0];
  v = l[1];
  b = l[4];
  r = l[5];
  y = l[12];
  w = l[13];
  o = _[0];
  e = _[2];
  m = _[1];
  n = _[3];
  s = 0;
  i = this.floatsPerVert;
  if (1 === g && 0 === v && 0 === b && 1 === r) {
    p[s] = o + y;
    p[s + 1] = m + w;
    p[s += i] = e + y;
    p[s + 1] = m + w;
    p[s += i] = o + y;
    p[s + 1] = n + w;
    p[s += i] = e + y;
    p[s + 1] = n + w;
  } else {
    d = g * e;
    a = v * o;
    h = v * e;
    u = b * n;
    f = r * m;
    A = r * n;
    p[s] = (L = g * o) + (c = b * m) + y;
    p[s + 1] = a + f + w;
    p[s += i] = d + c + y;
    p[s + 1] = h + f + w;
    p[s += i] = L + u + y;
    p[s + 1] = a + A + w;
    p[s += i] = d + u + y;
    p[s + 1] = h + A + w;
  }
};
a.prototype.updateWorldVertsNative = function () {
  var t;
  var e;
  var o;
  var i;
  var n;
  var a;
  var r;
  var s;
  a = this._local;
  t = this._renderData.vDatas[0];
  n = this.floatsPerVert;
  i = a[0];
  e = a[2];
  r = a[1];
  o = a[3];
  s = 0;
  t[0] = i;
  t[1] = r;
  t[s += n] = e;
  t[s + 1] = r;
  t[s += n] = i;
  t[s + 1] = o;
  t[s += n] = e;
  t[s + 1] = o;
};
a.prototype.fillBuffers = function (t, e) {
  var o;
  var i;
  var n;
  var a;
  var r;
  var s;
  var c;
  e.worldMatDirty && this.updateWorldVerts(t);
  r = (c = this._renderData).vDatas[0];
  n = c.iDatas[0];
  o = (i = (s = this.getBuffer()).request(this.verticesCount, this.indicesCount)).byteOffset >> 2;
  a = s._vData;
  if (r.length + o > a.length) {
    a.set(r.subarray(0, a.length - o), o);
  } else {
    a.set(r, o);
  }
  var l = s._iData;
  var p = i.indiceOffset;
  var u = i.vertexOffset;
  var h = 0;
  for (var d = n.length; h < d; h++) {
    l[p++] = u + n[h];
  }
};
a.prototype.packToDynamicAtlas = function (t, e) {
  var o;
  var i;
  !e._original && cc.dynamicAtlasManager && e._texture.packable && (o = cc.dynamicAtlasManager.insertSpriteFrame(e)) && e._setDynamicAtlasFrame(o);
  if ((i = t._materials[0]) && i.getProperty("texture") !== e._texture) {
    t._vertsDirty = true;
    t._updateMaterial();
  }
};
a.prototype.updateUVs = function () {
  var t = [0, 0, 1, 0, 0, 1, 1, 1];
  var e = this.uvOffset;
  var o = this.floatsPerVert;
  var i = this._renderData.vDatas[0];
  for (var n = 0; n < 4; n++) {
    var a;
    var r;
    a = 2 * n;
    i[r = o * n + e] = t[a];
    i[r + 1] = t[1 + a];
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
  i = (r = t.node).width;
  e = r.height;
  s = r.anchorX * i;
  a = -(c = r.anchorY * e);
  l = i - s;
  o = e - c;
  (n = this._local)[0] = -s;
  n[1] = a;
  n[2] = l;
  n[3] = o;
  this.updateWorldVerts(t);
};
a.prototype.updateRenderData = function (t) {
  if (t._vertsDirty) {
    this.updateUVs(t);
    this.updateVerts(t);
    t._vertsDirty = false;
  }
};
def_GTAssembler2D = a;
exports.default = def_GTAssembler2D;