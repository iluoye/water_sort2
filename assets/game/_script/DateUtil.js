var def_DateUtil;
var n;
(n = function () {}).timeFormat = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  var r;
  i = ("0" + ((n = 0 < (t = undefined === t ? 0 : t) ? new Date(new Date().getTime() + 864e5 * t) : new Date(Number(new Date()) - 864e5 * t)).getMonth() + 1)).slice(-2);
  e = ("0" + n.getDate()).slice(-2);
  r = ("0" + n.getHours()).slice(-2);
  o = ("0" + n.getMinutes()).slice(-2);
  a = ("0" + n.getSeconds()).slice(-2);
  return n.getFullYear() + "/" + i + "/" + e + " " + r + ":" + o + ":" + a;
};
n.secondFormat = function (t) {
  var e;
  var o;
  var i;
  o = 0;
  i = 0;
  if (60 < (e = Math.floor(t)) && (o = Math.floor(e / 60), e = Math.floor(e % 60), 60 <= o)) {
    i = Math.floor(o / 60);
    o = Math.floor(o % 60);
  }
  return {
    hour: i,
    minute: o,
    second: e
  };
};
n.secondFormat1 = function (t) {
  var e;
  var o;
  var i;
  var n;
  n = function (t) {
    if (t < 10) {
      return "0" + t;
    } else {
      return t + "";
    }
  };
  i = 0;
  o = 0;
  if (60 <= (e = Math.ceil(t)) && (i = Math.floor(e / 60), e = Math.floor(e % 60), 60 <= i)) {
    o = Math.floor(i / 60);
    i = Math.floor(i % 60);
  }
  if (0 < o) {
    return n(o) + ":" + n(i) + ":" + n(e);
  } else {
    return n(i) + ":" + n(e);
  }
};
n.secondFormat2 = function (t, e) {
  var o;
  var i;
  undefined === e && (e = false);
  (t = Math.round(t)) <= 0 && (t = 0);
  o = "";
  if (24 < (i = this.secondFormat(t)).hour) {
    o = Math.floor(i.hour / 24) + "天" + i.hour % 24 + "时";
  } else if (0 < i.hour) {
    o = i.hour + "时" + i.minute + "分";
    e && (o += i.second + "秒");
  } else {
    o = 0 < i.minute ? i.minute + "分" + i.second + "秒" : i.second + "秒";
  }
  return o;
};
n.getSecond = function (t, e) {
  return (Number(new Date(t)) - Number(new Date(e))) / 1e3;
};
n.getDays = function (t, e) {
  return Math.floor((Number(t) - Number(e)) / 864e5);
};
n.compareVersion = function (t, e) {
  t = t.split(".");
  e = e.split(".");
  for (var o = Math.max(t.length, e.length); t.length < o;) {
    t.push("0");
  }
  for (; e.length < o;) {
    e.push("0");
  }
  for (var i = 0; i < o; i++) {
    var n;
    var a;
    a = parseInt(t[i]);
    if ((n = parseInt(e[i])) < a) {
      return 1;
    }
    if (a < n) {
      return -1;
    }
  }
  return 0;
};
n.compare = function (t, e) {
  var o;
  var i;
  i = new Date();
  o = new Date();
  i.setTime(t);
  o.setTime(e);
  cc.log("compare", i, o);
  return i.getFullYear() == o.getFullYear() && i.getMonth() == o.getMonth() && i.getDate() == o.getDate();
};
def_DateUtil = n;
exports.default = def_DateUtil;