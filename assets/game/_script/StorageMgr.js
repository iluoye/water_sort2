var exp_StorageMgr;
var n;
exports.StorageMgr = undefined;
(n = function () {
  this.jmKey = "g6do7i8f8akoe7cv";
  if (n._instance) {
    console.error("StorageMgr 已实例化");
  } else {
    n._instance = this;
  }
}).prototype.read = function (t, e) {
  var o;
  undefined === e && (e = false);
  if (null != t) {
    if (o = cc.sys.localStorage.getItem(t)) {
      o = e ? JSON.parse(this.XOR(o, this.jmKey)) : JSON.parse(o);
      console.log("读取数据：", t, o);
    } else {
      o = (o = cc.sys.localStorage.getItem(t)) && JSON.parse(o);
    }
    return o;
  }
};
n.prototype.save = function (t, e, o) {
  undefined === o && (o = false);
  try {
    var i;
    if (null != t) {
      i = o ? this.XOR(JSON.stringify(e), this.jmKey) : JSON.stringify(e);
      cc.sys.localStorage.setItem(t, i);
    }
  } catch (t) {
    cc.error(t);
  }
};
n.prototype.clear = function () {
  return cc.sys.localStorage.clear();
};
n.prototype.rm = function (t) {
  if (null != t) {
    return cc.sys.localStorage.removeItem(t);
  }
};
n.prototype.XOR = function (t, e) {
  var o = "";
  var i = 0;
  for (var n = 0; n < t.length; n++) {
    var a;
    a = t.charCodeAt(n) ^ e.charCodeAt(i++ % e.length);
    o += String.fromCharCode(a);
  }
  return o;
};
exp_StorageMgr = n;
exports.StorageMgr = exp_StorageMgr;