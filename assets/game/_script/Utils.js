var def_Utils;
var n;
(n = function () {}).range = function (t, e) {
  return Math.floor(Math.random() * (t - e) + e);
};
n.randByList = function (t, e, o) {
  var i;
  var n;
  var a;
  var r;
  undefined === e && (e = false);
  undefined === o && (o = 0);
  r = Math.floor(Math.random() * t.length);
  if (e) {
    return n = 2 * o + 1, (i = r - o) < 0 ? i = 0 : i > t.length - n && (i = t.length - n), (a = t.splice(i, n))[Math.floor((a.length - 1) / 2)];
  } else {
    return t[r];
  }
};
n.getTwoPosLen = function (t, e) {
  return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
};
n.clone = function (t) {
  if (t && t.constructor === Object) {
    var e = new t.constructor();
    var o = 0;
    for (var i = Object.keys(t); o < i.length; o++) {
      var n;
      e[n = i[o]] = this.clone(t[n]);
    }
  } else if (t && t.constructor === Array) {
    e = [];
    for (var a = 0; a < t.length; a++) {
      e.push(this.clone(t[a]));
    }
  } else {
    e = t;
  }
  return e;
};
n.randByArea = function (t, e) {
  var o;
  undefined === e && (e = false);
  o = Math.random() * (t[1] - t[0]) + t[0];
  if (e) {
    return Math.floor(o);
  } else {
    return o;
  }
};
n.randomRangeInt = function (t, e) {
  var o;
  o = Math.random();
  return t + Math.floor(o * (e - t));
};
n.shuffle = function (t) {
  if (null != t && 0 != t.length) {
    var e = t.length;
    for (var o = 0; o < e; o++) {
      var i;
      var n;
      i = this.randomRangeInt(0, e);
      n = t[o];
      t[o] = t[i];
      t[i] = n;
    }
  }
  return t;
};
n.qClone = function (t) {
  var e;
  e = [];
  t.forEach(function (t) {
    e.push(t);
  });
  return e;
};
n.formatSecToStr = function (t) {
  var e;
  var o;
  var i;
  i = (t = undefined === t ? 0 : t) % 60;
  e = Math.floor(t % 3600 / 60);
  return (0 < (o = Math.floor(t / 60 / 60)) ? o + ":" : "") + e.toString().padStart(2, "0") + ":" + i.toString().padStart(2, "0");
};
n.intervalDay = function (t, e) {
  var o;
  var i;
  var n;
  var a;
  o = new Date(t);
  n = new Date(o.getFullYear(), o.getMonth(), o.getDate()).getTime();
  a = new Date(e);
  i = (new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() - n) / 1e3;
  return Math.ceil(i / 24 / 60 / 60);
};
n.getChineseNum = function (t) {
  return ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"][(t - 1) % 10];
};
n.toChineseBig = function (t) {
  var e;
  var o;
  o = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  e = ["", "十", "百", "千", "万", "十", "百", "千", "亿", "十", "百", "千", "万", "十", "百", "千", "亿"];
  if (!t || isNaN(t)) {
    return "零";
  }
  var i = t.toString().split("");
  var n = "";
  for (var a = 0; a < i.length; a++) {
    var r;
    r = i.length - 1 - a;
    n = e[a] + n;
    n = o[i[r]] + n;
  }
  return (n = (n = (n = (n = (n = n.replace(/\u96f6(\u5343|\u767e|\u5341)/g, "零").replace(/\u5341\u96f6/g, "十")).replace(/\u96f6+/g, "零")).replace(/\u96f6\u4ebf/g, "亿").replace(/\u96f6\u4e07/g, "万")).replace(/\u4ebf\u4e07/g, "亿")).replace(/\u96f6+$/, "")).replace(/^\u4e00\u5341/g, "十");
};
n.executePreFrame = function (t, e, o) {
  undefined === o && (o = .016666666666666666);
  return new Promise(function (i) {
    var n;
    var a;
    a = function () {
      var t;
      t = new Date().getTime();
      if (e && e()) {
        i(false);
      } else {
        for (var r = n.next();; r = n.next()) {
          if (null == r || r.done) {
            return i(true);
          }
          if (new Date().getTime() - t > o) {
            return setTimeout(function () {
              a();
            }, 1e3 * o);
          }
        }
      }
    };
    n = t;
    a();
  });
};
n.executeFrame = function (t, e, o, i) {
  undefined === i && (i = .016666666666666666);
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (n) {
      switch (n.label) {
        case 0:
          return [4, this.executePreFrame(this.getItemGenerator(t, e), o, i)];
        case 1:
          n.sent();
          return [2];
      }
    });
  });
};
n.getItemGenerator = function (t, e) {
  var o;
  return __generator(this, function (i) {
    switch (i.label) {
      case 0:
        o = 0;
        i.label = 1;
      case 1:
        if (o < t) {
          return [4, e(o)];
        } else {
          return [3, 4];
        }
      case 2:
        i.sent();
        i.label = 3;
      case 3:
        o++;
        return [3, 1];
      case 4:
        return [2];
    }
  });
};
n.randWeights = function (t) {
  var e;
  e = 0;
  t.forEach(function (t) {
    return e += t;
  });
  var o = Math.random() * e;
  for (var i = 0; i < t.length; i++) {
    if ((o -= t[i]) < 0) {
      return i;
    }
  }
};
n.randFromList = function (t, e) {
  return this.randSortList(t).slice(0, e);
};
n.randSortList = function (t) {
  return t.sort(function () {
    return Math.random() - .5;
  });
};
n.removeFromList = function (t, e) {
  var o;
  o = t.indexOf(e);
  t.splice(o, 1);
};
n.wait = function (t) {
  undefined === t && (t = 1);
  return new Promise(function (e) {
    setTimeout(function () {
      e();
    }, 1e3 * t);
  });
};
n.getTrueScale = function (t) {
  for (var e = t.scale; t.parent;) {
    e *= (t = t.parent).scale;
  }
  return e;
};
n.checkPointInBox = function (t, e) {
  return t.x < e.x + e.width / 2 && t.x > e.x - e.width / 2 && t.y < e.y + e.height / 2 && t.y > e.y - e.height / 2;
};
n.cutStr = function (t, e) {
  var o;
  var i;
  undefined === e && (e = 14);
  o = "";
  i = t.length;
  if (t.replace(/[^\x00-\xff]/g, "**").length <= e) {
    return t;
  }
  var n = 0;
  for (var a = 0; n < i; n++) {
    var r;
    r = t.charAt(n);
    if (/[\x00-\xff]/.test(r)) {
      a++;
    } else {
      a += 2;
    }
    if (!(a <= e)) {
      return o;
    }
    o += r;
  }
};
n.getRichArr = function (t) {
  var e = t.replace(/<.+?\/?>/g, "").split("");
  var o = [t];
  for (var i = e.length; 1 < i; i--) {
    var n;
    var a;
    var r;
    var s;
    a = (r = o[e.length - i]).lastIndexOf(e[i - 1]);
    n = r.slice(0, a);
    s = r.slice(a + 1, r.length);
    o.push(n + s);
  }
  return o;
};
n.getRadianTwoPoint = function (t, e) {
  var o;
  var i;
  o = e.x - t.x;
  i = e.y - t.y;
  return Math.atan2(i, o);
};
n.getAngelTwoPoint = function (t, e) {
  var o;
  o = this.getRadianTwoPoint(t, e);
  return this.getAngel(o);
};
n.getAngel = function (t) {
  return 180 * t / Math.PI;
};
n.getRadian = function (t) {
  return t / 180 * Math.PI;
};
n.getCirclePos = function (t, e, o) {
  var i;
  var n;
  i = t.x + e * Math.cos(o * Math.PI / 180);
  n = t.y + e * Math.sin(o * Math.PI / 180);
  return cc.v3(i, n);
};
n.getIndexByWeight = function (t) {
  var e = 0;
  for (var o = 0; o < t.length; o++) {
    e += t[o].weight;
  }
  var i = Math.ceil(Math.random() * e);
  for (o = 0; o < t.length; o++) {
    if (i >= (e -= t[o].weight)) {
      return o;
    }
  }
};
n.randList = function (t, e) {
  t.sort(function () {
    return Math.random() - .5;
  });
  if (e) {
    return t.slice(0, e);
  } else {
    return t;
  }
};
def_Utils = n;
exports.default = def_Utils;