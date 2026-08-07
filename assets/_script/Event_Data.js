Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Event_Data = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  Object.defineProperty(_ctor, "TYPE", {
    get: function () {
      return {
        PrivacyPolicy_Yes: "PrivacyPolicy_Yes",
        Game_Success: "Game_Success",
        Game_Failed: "Game_Failed",
        Coin: "Coin",
        Energy: "Energy",
        Cut_Img_Start: "Cut_Img_Start",
        Select_Plant_Card_One: "Select_Plant_Card_One",
        Plant_Card_Touch_Start: "Plant_Card_Touch_Start",
        Plant_Card_Touch_Move: "Plant_Card_Touch_Move",
        Plant_Card_Touch_End: "Plant_Card_Touch_End",
        Plant_Card_Touch_Cancel: "Plant_Card_Touch_Cancel",
        Joystick_Radian: "Joystick_Radian",
        Joystick_Radian_Other: "Joystick_Radian_Other",
        Player_Contact_Zombie: "Player_Contact_Zombie",
        Zombie_Contact_Plant: "Zombie_Contact_Plant",
        Player_FuHuo: "Player_FuHuo"
      };
    },
    enumerable: false,
    configurable: true
  });
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Event_Data;