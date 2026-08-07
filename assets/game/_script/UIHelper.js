var i;
var n;
var a;
var def_UIHelper;
var s;
var c;
exports.UIEnum = undefined;
a = require("App");
n = require("UIMgr");
s = require("GameEnums");
(c = i = exports.UIEnum || (exports.UIEnum = {}))[c.HomeView = 0] = "HomeView";
c[c.PropItemView = 1] = "PropItemView";
c[c.SettingView = 2] = "SettingView";
c[c.WinView = 3] = "WinView";
c[c.FailView = 4] = "FailView";
c[c.SkinView = 6] = "SkinView";
c[c.FriendView = 7] = "FriendView";
c[c.DailyRewardView = 8] = "DailyRewardView";
c[c.ReviveView = 9] = "ReviveView";
c[c.WarnView = 10] = "WarnView";
c[c.HelpView = 11] = "HelpView";
c[c.EnergyView = 12] = "EnergyView";
c[c.SignInView = 13] = "SignInView";
c[c.FavoriteView = 15] = "FavoriteView";
c[c.CollectView = 17] = "CollectView";
c[c.ShopView = 19] = "ShopView";
c[c.GuideView = 20] = "GuideView";
def_UIHelper = function () {
  var t;
  (t = function () {}).initialize = function () {
    a.App.gui.register({
      id: i.HomeView,
      url: "views/HomeView",
      layer: n.LayerEnum.VIEW_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.WinView,
      url: "views/WinView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.FailView,
      url: "views/FailView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.SettingView,
      url: "views/SettingView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.PropItemView,
      url: "views/PropItemView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({});
    a.App.gui.register({
      id: i.SkinView,
      url: "views/SkinView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.FriendView,
      url: "views/FriendView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.DailyRewardView,
      url: "views/DailyRewardView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.ReviveView,
      url: "views/ReviveView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.WarnView,
      url: "views/WarnView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.HelpView,
      url: "views/HelpView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.EnergyView,
      url: "views/EnergyView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.SignInView,
      url: "views/SignInView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({});
    a.App.gui.register({});
    a.App.gui.register({});
    a.App.gui.register({
      id: i.CollectView,
      url: "views/CollectView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({});
    a.App.gui.register({
      id: i.ShopView,
      url: "views/ShopView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({
      id: i.GuideView,
      url: "views/GuideView",
      layer: n.LayerEnum.TOP_LAYER,
      bundle: s.BundleType.Game,
      destroy: false
    });
    a.App.gui.register({});
  };
  return t;
}();
exports.default = def_UIHelper;