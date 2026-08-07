var $9Ad_Mgr = require("Ad_Mgr");
window.OctoJs = function () {
  console.log("1111");
  a.currentJS.ocCallBack("110");
};
window.onGameCallBack = function (t) {
  console.log("jsToOc ---> onGameCallBack");
  if ("2001" == t) {
    var e = cc.instantiate($9Ad_Mgr.default.Instance._Prefab_Box);
    ($9Ad_Mgr.default.Instance._Top_Node ? $9Ad_Mgr.default.Instance._Top_Node : $9Ad_Mgr.default.Instance._Cur_Node).addChild(e);
    e.zIndex = 9999;
  } else {
    a.currentJS.ocCallBack(t);
  }
};
var a = {
  currentJS: null,
  mymimiBuy: function (t, e) {
    console.info("type1  -> " + t);
    110 == t && (a.currentJS = e);
    if (cc.sys.OS_ANDROID == cc.sys.os) {
      console.log("current platform is: cc.sys.OS_ANDROID");
      jsb.reflection.callStaticMethod("org/cocos2dx/mili/mymimi", "buy", "(Ljava/lang/String;)V", t);
      return true;
    }
  },
  sendJSToOc: function (t) {
    a.currentJS = t;
    jsb.reflection.callStaticMethod("AppController", "CsjAdRewardOpen");
  },
  sendJSToOc2: function () {
    jsb.reflection.callStaticMethod("AppController", "CsjAdRewardOpen2");
  },
  sendJSToOc3: function () {
    jsb.reflection.callStaticMethod("AppController", "CsjAdRewardOpen3");
  },
  sendJSToOc4: function () {
    jsb.reflection.callStaticMethod("AppController", "CsjAdRewardOpen4");
  }
};
module.exports = a;