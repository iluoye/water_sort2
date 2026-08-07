var i;
var n;
var a;
var r;
var s;
var def_RoundBox;
var l;
var p;
exports.SizeMode = undefined;
a = [0, 9, 11, 0, 11, 1, 2, 8, 10, 2, 4, 8, 3, 5, 7, 3, 7, 6];
(p = n = exports.SizeMode || (exports.SizeMode = {}))[p["CUSTOM: 自定义尺寸"] = 0] = "CUSTOM: 自定义尺寸";
p[p["TRIMMED: 原始尺寸裁剪透明像素"] = 1] = "TRIMMED: 原始尺寸裁剪透明像素";
p[p["RAW: 图片原始尺寸"] = 2] = "RAW: 图片原始尺寸";
r = cc._decorator;
i = r.ccclass;
l = r.property;
r.menu;
s = function () {
  var t;
  t = function () {
    this.leftBottom = true;
    this.rightBottom = true;
    this.rightTop = true;
    this.leftTop = true;
    this.visible = null;
  };
  __decorate([l({})], t.prototype, "leftBottom", undefined);
  __decorate([l({})], t.prototype, "rightBottom", undefined);
  __decorate([l({})], t.prototype, "rightTop", undefined);
  __decorate([l({})], t.prototype, "leftTop", undefined);
  return __decorate([i("Corner")], t);
}();
def_RoundBox = function (t) {
  var e;
  e = function () {
    var e;
    (e = null !== t && t.apply(this, arguments) || this).atlas = null;
    e._spriteFrame = null;
    e._sizeMode = n["TRIMMED: 原始尺寸裁剪透明像素"];
    e._radius = 100;
    e._segment = 5;
    e._corner = new s();
    e.renderData = null;
    e.xyOffset = 1e8;
    e.uvOffset = 1e8;
    e.colorOffset = 1e8;
    e.step = 0;
    e.local = [];
    return e;
  };
  __extends(e, t);
  Object.defineProperty(e.prototype, "spriteFrame", {
    get: function () {
      return this._spriteFrame;
    },
    set: function (t) {
      this._spriteFrame = t;
      this.updateSpriteFrame();
      this.updateSizeMode();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "sizeMode", {
    get: function () {
      return this._sizeMode;
    },
    set: function (t) {
      this._sizeMode = t;
      this.updateSizeMode();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "radius", {
    get: function () {
      return this._radius;
    },
    set: function (t) {
      this._radius = Math.max(t, 0);
      this.setVertsDirty();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "segment", {
    get: function () {
      return this._segment;
    },
    set: function (t) {
      this._segment = Math.max(t, 1);
      this.createBuffer();
      this.updateIndice();
      this.setVertsDirty();
      this.node._renderFlag |= cc.RenderFlow.FLAG_OPACITY_COLOR;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "corner", {
    get: function () {
      return this._corner;
    },
    set: function (t) {
      this._corner = t;
      this.updateCorner();
      this.createBuffer();
      this.updateIndice();
      this.setVertsDirty();
      this.node._renderFlag |= cc.RenderFlow.FLAG_OPACITY_COLOR;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype._resetAssembler = function () {
    var t;
    var e;
    (t = this._assembler = new cc.Assembler()).updateRenderData = this.updateVData.bind(this);
    t.updateColor = this.updateColor.bind(this);
    t.init(this);
    this.renderData = new cc.RenderData();
    this.renderData.init(t);
    var o = t.getVfmt();
    var i = o._elements;
    for (var n = i.length - 1; -1 < n; this.step += i[n--].bytes >> 2) {
      ;
    }
    e = o._attr2el;
    this.xyOffset = e.a_position.offset >> 2;
    this.uvOffset = e.a_uv0.offset >> 2;
    this.colorOffset = e.a_color.offset >> 2;
  };
  e.prototype.onLoad = function () {
    this.updateSpriteFrame();
    this.updateSizeMode();
    this.updateCorner();
    this.createBuffer();
    this.updateIndice();
    this.node.on(cc.Node.EventType.ANCHOR_CHANGED, this.onAnchorChanged, this);
    this.node.on(cc.Node.EventType.SIZE_CHANGED, this.onSizeChanged, this);
  };
  e.prototype.onDestroy = function () {
    t.prototype.onDestroy.call(this);
    this.node.off(cc.Node.EventType.ANCHOR_CHANGED, this.onAnchorChanged, this);
    this.node.off(cc.Node.EventType.SIZE_CHANGED, this.onSizeChanged, this);
  };
  e.prototype.updateCorner = function () {
    var t;
    (t = this._corner).visible = [t.leftBottom, t.rightBottom, t.rightTop, t.leftTop];
  };
  e.prototype.createBuffer = function () {
    var t;
    var e;
    var o = 0;
    var i = 0;
    for (var n = this._corner.visible; i < 4; n[i++] && ++o) {
      ;
    }
    t = new Float32Array(5 * (12 + o * (this._segment - 1)));
    e = new Uint16Array(3 * (6 + o * this._segment));
    this.renderData.updateMesh(0, t, e);
  };
  e.prototype.fillBuffers = function (t, e) {
    var o;
    var i;
    var n;
    var a;
    var r;
    var s;
    s = this.renderData.vDatas[0];
    a = this.renderData.iDatas[0];
    e.worldMatDirty && this.fitXY(s);
    o = (r = (i = e._meshBuffer).request(s.length, a.length)).byteOffset >> 2;
    n = i._vData;
    if (s.length + o > n.length) {
      n.set(s.subarray(0, n.length - o), o);
    } else {
      n.set(s, o);
    }
    var c = i._iData;
    var l = r.indiceOffset;
    var p = r.vertexOffset;
    var u = 0;
    for (var h = a.length; u < h; c[l++] = p + a[u++]) {
      ;
    }
  };
  e.prototype.updateSpriteFrame = function () {
    var t;
    var e;
    e = this._spriteFrame;
    this._assembler.fillBuffers = e ? this.fillBuffers.bind(this) : function () {};
    (t = this.getMaterial(0) || cc.Material.getBuiltinMaterial("2d-sprite")).define("USE_TEXTURE", true);
    t.setProperty("texture", e ? e.getTexture() : null);
  };
  e.prototype.updateSizeMode = function () {
    if (this._spriteFrame) {
      switch (this._sizeMode) {
        case n["TRIMMED: 原始尺寸裁剪透明像素"]:
          this.node.setContentSize(this._spriteFrame._rect.size);
          break;
        case n["RAW: 图片原始尺寸"]:
          this.node.setContentSize(this._spriteFrame._originalSize);
      }
    }
  };
  e.prototype.updateVData = function () {
    var t;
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
    _ = this.renderData.vDatas[0];
    r = cc.sys.isNative ? _ : this.local;
    s = (i = this.node).width;
    p = i.height;
    e = -s * i.anchorX;
    n = -p * i.anchorY;
    u = s * (1 - i.anchorX);
    d = p * (1 - i.anchorY);
    l = e + (h = Math.min(this._radius, Math.min(s, p) / 2));
    t = n + h;
    c = u - h;
    o = d - h;
    a = this._corner;
    r[0] = l;
    if (a.leftBottom) {
      r[1] = t;
    } else {
      r[1] = n;
    }
    r[5] = e;
    r[6] = r[1];
    r[10] = l;
    r[11] = n;
    r[15] = c;
    if (a.rightBottom) {
      r[16] = t;
    } else {
      r[16] = n;
    }
    r[20] = c;
    r[21] = n;
    r[25] = u;
    r[26] = r[16];
    r[30] = c;
    if (a.rightTop) {
      r[31] = o;
    } else {
      r[31] = d;
    }
    r[35] = u;
    r[36] = r[31];
    r[40] = c;
    r[41] = d;
    r[45] = l;
    if (a.leftTop) {
      r[46] = o;
    } else {
      r[46] = d;
    }
    r[50] = l;
    r[51] = d;
    r[55] = e;
    r[56] = r[46];
    var f = Math.PI / (this._segment << 1);
    var m = Math.cos(f);
    var y = Math.sin(f);
    var g = a.visible;
    var v = 0;
    var b = 60;
    for (var w = this.step; v < 4; ++v) {
      if (g[v]) {
        var A = 3 * v * w;
        var L = r[A];
        var S = r[1 + A];
        var C = r[A += w] - L;
        var E = r[A + 1] - S;
        var G = 0;
        for (var D = this._segment - 1; G < D; ++G) {
          r[b] = L + C * m - E * y;
          r[b + 1] = S + E * m + C * y;
          C = r[b] - L;
          E = r[b + 1] - S;
          b += w;
        }
      }
    }
    cc.sys.isNative || this.fitXY(_);
    v = 0;
    D = _.length;
    for (w = this.step; v < D; v += w) {
      _[v + 2] = (r[v] - e) / s;
      _[v + 3] = 1 - (r[v + 1] - n) / p;
    }
    this.fitUV(_);
  };
  e.prototype.fitXY = function (t) {
    var e = this.node._worldMatrix.m;
    var o = e[0];
    var i = e[1];
    var n = e[4];
    var a = e[5];
    var r = e[12];
    var s = e[13];
    var c = this.xyOffset;
    var l = t.length;
    var p = this.step;
    for (var u = this.local; c < l; c += p) {
      var h;
      var d;
      h = u[c];
      d = u[c + 1];
      t[c] = h * o + d * n + r;
      t[c + 1] = h * i + d * a + s;
    }
  };
  e.prototype.fitUV = function (t) {
    var e;
    var o;
    var i;
    var n;
    if (null !== (e = this._spriteFrame)) {
      o = e._texture.width;
      n = e._texture.height;
      i = e._rect;
      if (e._rotated) {
        var a = this.uvOffset;
        var r = t.length;
        for (var s = this.step; a < r; a += s, 0) {
          var c;
          c = t[a];
          t[a] = ((1 - t[a + 1]) * i.height + i.x) / o;
          t[a + 1] = (c * i.width + i.y) / n;
        }
      } else {
        a = this.uvOffset;
        r = t.length;
        for (s = this.step; a < r; a += s, 0) {
          t[a] = (t[a] * i.width + i.x) / o;
          t[a + 1] = (t[a + 1] * i.height + i.y) / n;
        }
      }
    }
  };
  e.prototype.updateColor = function () {
    var t = this.renderData.uintVDatas[0];
    var e = this.node.color._val;
    var o = this.colorOffset;
    var i = t.length;
    for (var n = this.step; o < i; t[o] = e, o += n) {
      ;
    }
  };
  e.prototype.updateIndice = function () {
    var t = this.renderData.iDatas[0];
    for (var e = a.length - 1; -1 < e; t[e] = a[e--]) {
      ;
    }
    var o = a.length;
    var i = this._corner.visible;
    var n = 36;
    for (e = 0; e < 4; ++e) {
      if (i[e]) {
        var r = 3 * e;
        var s = 1 + r;
        var c = n / 3;
        var l = 0;
        for (var p = this._segment - 1; l < p; ++l) {
          t[o++] = r;
          t[o++] = s;
          t[o++] = c;
          s = c++;
          n += 3;
        }
        t[o++] = r;
        t[o++] = s;
        t[o++] = 2 + r;
      }
    }
  };
  e.prototype.onAnchorChanged = function () {
    this.setVertsDirty();
  };
  e.prototype.onSizeChanged = function () {
    this.setVertsDirty();
    if (this._spriteFrame) {
      switch (this._sizeMode) {
        case n["TRIMMED: 原始尺寸裁剪透明像素"]:
          var t = this._spriteFrame._rect.size;
          if (this.node.width === t.width && this.node.height === t.height) {
            return;
          }
          break;
        case n["RAW: 图片原始尺寸"]:
          var e = this._spriteFrame._originalSize;
          if (this.node.width === e.width && this.node.height === e.height) {
            return;
          }
      }
    }
    this._sizeMode = n["CUSTOM: 自定义尺寸"];
  };
  __decorate([l({
    type: cc.SpriteAtlas,
    serializable: false,
    readonly: true
  })], e.prototype, "atlas", undefined);
  __decorate([l], e.prototype, "_spriteFrame", undefined);
  __decorate([l({
    type: cc.SpriteFrame
  })], e.prototype, "spriteFrame", null);
  __decorate([l], e.prototype, "_sizeMode", undefined);
  __decorate([l({
    type: cc.Enum(n)
  })], e.prototype, "sizeMode", null);
  __decorate([l], e.prototype, "_radius", undefined);
  __decorate([l({})], e.prototype, "radius", null);
  __decorate([l], e.prototype, "_segment", undefined);
  __decorate([l({
    type: cc.Integer
  })], e.prototype, "segment", null);
  __decorate([l], e.prototype, "_corner", undefined);
  __decorate([l({})], e.prototype, "corner", null);
  return __decorate([i], e);
}(cc.RenderComponent);
exports.default = def_RoundBox;