var i;
var def_ArrayUtil;
var a;
i = require("MathUtil");
(a = function () {}).shuffle = function (t) {
  if (null != t && 0 != t.length) {
    var e = t.length;
    for (var o = 0; o < e; o++) {
      var n;
      var a;
      a = i.default.randomRangeInt(0, e);
      n = t[o];
      t[o] = t[a];
      t[a] = n;
    }
  }
  return t;
};
a.clone = function (t, e) {
  if (t) {
    return e ? e.length = 0 : e = [], t.forEach(function (t) {
      e.push(t);
    }), e;
  } else {
    return [];
  }
};
a.deepCopy = function (t) {
  var e;
  e = JSON.stringify(t);
  return JSON.parse(e);
};
a.no_repeatArray = function (t) {
  var e = [];
  for (var o = 0; o < t.length; o++) {
    -1 === e.indexOf(t[o]) && e.push(t[o]);
  }
  return e;
};
a.splice = function (t, e) {
  var o;
  -1 != (o = t.indexOf(e)) && t.splice(o, 1);
};
def_ArrayUtil = a;
exports.default = def_ArrayUtil;