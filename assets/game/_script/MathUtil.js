var def_MathUtil;
var n;
var a;
n = require("ArrayUtil");
(a = function () {}).randomRangeInt = function (t, e) {
  var o;
  o = Math.random();
  return t + Math.floor(o * (e - t));
};
a.randomRangeFloat = function (t, e) {
  return t + Math.random() * (e - t);
};
a.randomArray = function (t) {
  return t[0 | this.randomRangeInt(0, t.length)];
};
a.RandomIntBoth = function (t, e, o) {
  if ((t = Math.floor(t)) >= (e = Math.floor(e)) || e - t < o || 0 == o) {
    console.error("min > max ||  max - min < num || num == 0");
    return null;
  }
  var i = [];
  for (var a = t; a < e; a++) {
    i.push(a);
  }
  n.default.shuffle(i);
  var r = Math.min(i.length, o);
  var s = [];
  for (a = 0; a < r; a++) {
    s.push(i.shift());
  }
  return s;
};
a.getAngle = function (t) {
  return 180 * t / Math.PI;
};
a.getRadian = function (t) {
  return t / 180 * Math.PI;
};
a.getRadianTwoPoint = function (t, e) {
  var o;
  var i;
  o = e.x - t.x;
  i = e.y - t.y;
  return Math.atan2(i, o);
};
a.getAngleTwoPoint = function (t, e) {
  var o;
  var i;
  var n;
  o = e.y - t.y;
  n = e.x - t.x;
  if (0 == o) {
    if (n < 0) {
      return 180;
    } else {
      return 0;
    }
  } else {
    return 0 == n ? 0 < o ? i = 90 : o < 0 && (i = 270) : (i = this.getAngle(Math.atan(Math.abs(o) / Math.abs(n))), 0 < n ? o < 0 && (i = 360 - i) : i = 0 < o ? 180 - i : 180 + i), i;
  }
};
a.getDistance = function (t, e) {
  var o;
  var i;
  var n;
  if (t && e) {
    return o = e.x - t.x, i = e.y - t.y, n = Math.pow(o, 2) + Math.pow(i, 2), Math.sqrt(n);
  } else {
    return 1e4;
  }
};
a.exactCount = function (t, e) {
  var o;
  undefined === e && (e = 0);
  return (t * (o = Math.pow(10, e)) | 0) / o;
};
a.calculateTriangleSides = function (t, e, o) {
  var i;
  var n;
  var a;
  var r;
  r = t * (Math.PI / 180);
  n = o ? e / Math.cos(r) : e / Math.sin(r);
  i = o ? e * Math.tan(r) : undefined;
  a = o ? undefined : e / Math.tan(r);
  return __assign(__assign({
    hypotenuse: n
  }, undefined !== i && {
    opposite: i
  }), undefined !== a && {
    adjacent: a
  });
};
a.calculateRightTriangleSides = function (t, e) {
  var o;
  o = t * (Math.PI / 180);
  return {
    opposite: e * Math.sin(o),
    adjacent: e * Math.cos(o)
  };
};
a.getBezierCutAngle = function (t, e, o, i) {
  var n;
  var a;
  a = 2 * (t.x * (i - 1) + e.x * (1 - 2 * i) + o.x * i);
  n = 2 * (t.y * (i - 1) + e.y * (1 - 2 * i) + o.y * i);
  return this.getAngle(Math.atan2(n, a));
};
a.getBezierPoint = function (t, e, o, i, n) {
  (n = (n = undefined === n ? null : n) || new cc.Vec2()).x = (1 - i) * (1 - i) * t.x + 2 * i * (1 - i) * e.x + i * i * o.x;
  n.y = (1 - i) * (1 - i) * t.y + 2 * i * (1 - i) * e.y + i * i * o.y;
  return n;
};
a.getBezier3Point = function (t, e, o, i, n, a) {
  var r;
  var s;
  var c;
  var l;
  var p;
  var u;
  a = (a = undefined === a ? null : a) || new cc.Vec2();
  c = 3 * (e.x - t.x);
  u = 3 * (o.x - e.x) - c;
  p = i.x - t.x - c - u;
  r = 3 * (e.y - t.y);
  s = 3 * (o.y - e.y) - r;
  l = i.y - t.y - r - s;
  a.x = p * n * n * n + u * n * n + c * n + t.x;
  a.y = l * n * n * n + s * n * n + r * n + t.y;
  return a;
};
a.getBezier3CutAngle = function (t, e, o, i, n) {
  var a;
  var r;
  a = 3 * t.x * (1 - n) * (1 - n) * -1 + 3 * e.x * ((1 - n) * (1 - n) + 2 * n * (1 - n) * -1) + 3 * o.x * (2 * n * (1 - n) + n * n * -1) + 3 * i.x * n * n;
  r = 3 * t.y * (1 - n) * (1 - n) * -1 + 3 * e.y * ((1 - n) * (1 - n) + 2 * n * (1 - n) * -1) + 3 * o.y * (2 * n * (1 - n) + n * n * -1) + 3 * i.y * n * n;
  return this.getAngle(Math.atan2(r, a));
};
a.randomString = function (t) {
  var e = "";
  for (var o = 0; o < t; o++) {
    e += "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678".charAt(Math.floor(48 * Math.random()));
  }
  return e;
};
a.isInRange = function (t, e, o) {
  return t <= o && o <= e;
};
a.rotatePoint = function (t, e, o, i) {
  var n;
  var r;
  var s;
  undefined === o && (o = cc.v3());
  if (0 == e) {
    return cc.v3(t.x, t.y);
  } else {
    return n = a.getRadian(e), r = (t.x - o.x) * Math.cos(n) - (t.y - o.y) * Math.sin(n) + o.x, s = (t.x - o.x) * Math.sin(n) + (t.y - o.y) * Math.cos(n) + o.y, i ? (i.x = r, i.y = s, i) : cc.v3(r, s);
  }
};
a.v3Copy = function (t, e) {
  (e = e || cc.v3()).x = t.x;
  e.y = t.y;
  e.z = t.z;
  return e;
};
def_MathUtil = a;
exports.default = def_MathUtil;