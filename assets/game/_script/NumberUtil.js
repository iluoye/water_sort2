var def_NumberUtil;
var n;
(n = function () {}).format = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  if ((i = (t = -1 != (t + "").indexOf("e+") ? this.convertNum(t + "") : Math.floor(t) + "") + "").length <= 3) {
    return i;
  } else {
    return e = ["", "K", "M", "B", "T", "aa", "bb", "cc", "dd", "ee", "ff", "gg", "hh", "ii", "jj", "kk", "ll", "mm", "nn", "oo", "pp", "qq", "rr", "ss", "tt", "uu", "vv", "ww", "xx", "yy", "zz"][n = Math.floor((i.length - 1) / 3)], o = 3 * n, a = parseInt(i.substring(0, i.length - o)), 0 == parseInt(i.substr(i.length - o, 2)) ? a + e : i.substring(0, i.length - o) + "." + i.substr(i.length - o, 2) + e;
  }
};
n.convertNum = function (t) {
  var e;
  var o;
  var i;
  i = (e = t.split("e+"))[0].split(".").join("");
  if (0 < (o = parseInt(e[1]) + 1 - i.length)) {
    for (var n = 0; n < o; n++) {
      i += "0";
    }
  }
  return i;
};
def_NumberUtil = n;
exports.default = def_NumberUtil;