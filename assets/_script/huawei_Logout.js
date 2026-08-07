Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawei_Logout = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.Btn_Continue = null;
    e.Btn_Cancel = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this.Btn_Continue = this.node.getChildByName("Content").getChildByName("btn_Continue");
    this.Btn_Cancel = this.node.getChildByName("Content").getChildByName("btn_Cancel");
  };
  _ctor.prototype.start = function () {
    this.init_Btn();
  };
  _ctor.prototype.init_Btn = function () {
    this.Btn_Continue.on(cc.Node.EventType.TOUCH_END, this.Btn_Continue_Click, this);
    this.Btn_Cancel.on(cc.Node.EventType.TOUCH_END, this.Btn_Cancel_Click, this);
  };
  _ctor.prototype.Btn_Continue_Click = function () {
    console.log("点击继续");
    $9Ad_Mgr.default.Instance.AD.Logout();
  };
  _ctor.prototype.Btn_Cancel_Click = function () {
    this.node.active = false;
    this.node.destroy();
  };
  _ctor.prototype.onDestroy = function () {
    this.Btn_Continue.off(cc.Node.EventType.TOUCH_END, this.Btn_Continue_Click, this);
    this.Btn_Cancel.off(cc.Node.EventType.TOUCH_END, this.Btn_Cancel_Click, this);
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_huawei_Logout;