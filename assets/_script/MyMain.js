Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Data = require("Scene_Data");
var $9Game_Mgr = require("Game_Mgr");
var $9Scene_Mgr = require("Scene_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_MyMain = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.Huawei_Login_Prefab = null;
    e.Huawei_Logout_Prefab = null;
    e.Huawei_Native_Prefab = null;
    e.Native_Prefab = null;
    e.Native_Icon_Prefab = null;
    e.Prefab_Scene_PrivacyPolicy_Health = null;
    e.Prefab_Scene_Loading = null;
    e.Prefab_PrivacyPolicy = null;
    e.Prefab_Box = null;
    e.Ad_Buttons = null;
    e.adTopNode = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this.adTopNode = cc.find("ADTopNode");
    cc.game.addPersistRootNode(this.adTopNode);
    this.adTopNode.zIndex = cc.macro.MAX_ZINDEX;
    $9Game_Mgr.default.Instance.init();
  };
  _ctor.prototype.start = function () {
    this.init();
  };
  _ctor.prototype.init = function () {
    $9Scene_Mgr.default.Instance._Main = this;
    $9Ad_Mgr.default.Instance._Main = this;
    $9Ad_Mgr.default.Instance._Cur_Node = this.adTopNode;
    $9Ad_Mgr.default.Instance._Prefab_Box = $9Ad_Mgr.default.Instance._Main.Prefab_Box;
    $9Scene_Mgr.default.Instance._Prefab_Scene_Loading = this.Prefab_Scene_Loading;
    if ($9Ad_Mgr.default.Instance.Is_RPK) {
      $9Scene_Mgr.default.Instance.Show_Scene_By_Prefab($9Scene_Data.default.SCENE._PrivacyPolicy_Health, this.Prefab_Scene_PrivacyPolicy_Health);
    } else {
      $9Ad_Mgr.default.Instance._Ad_Buttons = $9Ad_Mgr.default.Instance._Main.Ad_Buttons;
      $9Scene_Mgr.default.Instance.Show_Scene_Loading();
    }
  };
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Huawei_Login_Prefab", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Huawei_Logout_Prefab", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Huawei_Native_Prefab", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Native_Prefab", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Native_Icon_Prefab", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Prefab_Scene_PrivacyPolicy_Health", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Prefab_Scene_Loading", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Prefab_PrivacyPolicy", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Prefab_Box", undefined);
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "Ad_Buttons", undefined);
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_MyMain;