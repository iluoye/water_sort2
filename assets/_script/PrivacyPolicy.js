Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Event_Data = require("Event_Data");
var $9Event_Mgr = require("Event_Mgr");
var $9Game_Mgr = require("Game_Mgr");
var $9Ad_Mgr = require("Ad_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_PrivacyPolicy = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.start = function () {};
  _ctor.prototype.init_Btn = function (t) {
    undefined === t && (t = true);
    this.btn_Yes = this.node.getChildByName("ScaleNode").getChildByName("btn_Yes");
    this.btn_No = this.node.getChildByName("ScaleNode").getChildByName("btn_No");
    this.btn_Continue = this.node.getChildByName("ScaleNode").getChildByName("btn_Continue");
    this.btn_Yes.active = this.btn_No.active = t;
    this.btn_Continue.active = !t;
    this.btn_Yes.on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
    this.btn_No.on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
    this.btn_Continue.on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    switch (t.target.name) {
      case "btn_Yes":
        $9Game_Mgr.default.Instance.set_Item($9Ad_Mgr.default.Instance.AD.ad_Data.storage_key, JSON.stringify("privacypolicy"));
        $9Event_Mgr.default.emit($9Event_Data.default.TYPE.PrivacyPolicy_Yes);
        this.dispose();
        break;
      case "btn_No":
        this.Exit();
        break;
      case "btn_Continue":
        this.dispose();
    }
  };
  _ctor.prototype.Exit = function () {
    if ($9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK) {
      window.qg.exitApplication({
        success: function () {
          console.log("退出游戏  --> success");
        },
        fail: function () {
          console.log("退出游戏  --> fail");
        },
        complete: function () {
          console.log("退出游戏  --> complete");
        }
      });
    } else if ($9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
      window.qg.exitApplication();
    } else if ($9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
      console.log("oppo 退出------> "), window.qg.exitApplication({
        data: {},
        success: function () {
          console.log("退出游戏  --> success");
        },
        fail: function () {
          console.log("退出游戏  --> fail");
        },
        complete: function () {
          console.log("退出游戏  --> complete");
        }
      });
    }
  };
  _ctor.prototype.dispose = function () {
    this.node.destroy();
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_PrivacyPolicy;