var def_StringUtil;
var n;
(n = function () {}).filterStr = function (t) {
  var e = new RegExp("[`~!@#$^&*()=|{}':;',\\[\\].<>/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？%+_]");
  var o = "";
  for (var i = 0; i < t.length; i++) {
    o += t.substr(i, 1).replace(e, "");
  }
  return o;
};
n.trimSpace = function (t) {
  return t.replace(/^\s*(.*?)[\s\n]*$/g, "$1");
};
n.getLength = function (t) {
  var e;
  var o = t.split("");
  var i = 0;
  var n = 0;
  for (var a = o.length; n < a; n++) {
    e = o[n];
    if (this.isChinese(e)) {
      i += 2;
    } else {
      i += 1;
    }
  }
  return i;
};
n.isChinese = function (t) {
  return /^.*[\u4E00-\u9FA5]+.*$/.test(t);
};
n.stringToCode16 = function (t) {
  var e = t.length;
  var o = "";
  for (var i = 0; i < e; i++) {
    o += ";" + t.charCodeAt(i).toString(16);
  }
  return o;
};
n.code16ToString = function (t) {
  var e;
  var o;
  var i = "";
  var n = t.split(";");
  var a = 0;
  for (var r = n.length; a < r; a++) {
    e = 0;
    (o = n[a]).length < 4 && (e = 4 - o.length);
    for (var s = 0; s < e; s++) {
      o = "0" + o;
    }
    i += "\\u" + o;
  }
  return i;
};
n.cutOutStr = function (t, e) {
  var o;
  var i;
  var n;
  var a = /\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F]/g;
  var r = 0;
  var s = 0;
  for (var c = 0; c < t.length; c++) {
    i = r;
    n = s;
    if (2 < t.charCodeAt(c).toString(16).length) {
      r += 2;
    } else {
      r += 1;
    }
    ++s;
    if (a.test(t.substr(c, 2))) {
      ++c;
      ++s;
    }
    if (e < r) {
      s = n;
      r = i;
      break;
    }
    if (r == e) {
      break;
    }
  }
  o = t.substr(0, s);
  s < t.length && (o += "...");
  return o;
};
def_StringUtil = n;
exports.default = def_StringUtil;