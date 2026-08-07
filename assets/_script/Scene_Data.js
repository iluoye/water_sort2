Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Loading = require("Scene_Loading");
var $9Scene_PrivacyPolicy_Health = require("Scene_PrivacyPolicy_Health");
var $9Progress_Bar = require("Progress_Bar");
var $9UI_Animation = require("UI_Animation");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_Data = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  Object.defineProperty(_ctor, "SCENE", {
    get: function () {
      return {
        _Loading: new $9Scene_Loading.default(),
        _PrivacyPolicy_Health: new $9Scene_PrivacyPolicy_Health.default()
      };
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "GAME", {
    get: function () {
      return {};
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "UI", {
    get: function () {
      return {
        _Animation: new $9UI_Animation.default()
      };
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "COMPONENTS", {
    get: function () {
      return {
        Progress_Bar: new $9Progress_Bar.default(),
        Count_Down: "Count_Down"
      };
    },
    enumerable: false,
    configurable: true
  });
  _ctor.Scene_Map = new Map();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Scene_Data;