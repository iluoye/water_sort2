Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Data = require("Scene_Data");
var $9Scene_Mgr = require("Scene_Mgr");
var $9Ad_Mgr = require("Ad_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawe_Login = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.Btn_Login = null;
    e.Btn_Exit = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this.Btn_Login = this.node.getChildByName("Content").getChildByName("btn_Login");
    this.Btn_Exit = this.node.getChildByName("Content").getChildByName("btn_Exit");
  };
  _ctor.prototype.start = function () {
    this.init_Btn();
  };
  _ctor.prototype.init_Btn = function () {
    this.Btn_Login.on(cc.Node.EventType.TOUCH_END, this.Btn_Login_Click, this);
    this.Btn_Exit.on(cc.Node.EventType.TOUCH_END, this.Btn_Exit_Click, this);
  };
  _ctor.prototype.Btn_Login_Click = function () {
    console.log("点击登录");
    $9Scene_Mgr.default.Instance.Scene_Handler($9Scene_Data.default.SCENE._PrivacyPolicy_Health).huawei_Login();
    this.node.destroy();
  };
  _ctor.prototype.Btn_Exit_Click = function () {
    console.log("点击退出");
    $9Ad_Mgr.default.Instance.AD.Exit_Application();
  };
  _ctor.prototype.onDestroy = function () {
    this.Btn_Login.off(cc.Node.EventType.TOUCH_END, this.Btn_Login_Click, this);
    this.Btn_Exit.off(cc.Node.EventType.TOUCH_END, this.Btn_Exit_Click, this);
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_huawe_Login;