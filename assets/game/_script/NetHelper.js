var i;
var n;
var a;
var def_NetHelper;
var s;
i = require("App");
n = require("GameSetting");
a = require("NetData");
(s = function () {}).initialize = function () {
  i.App.http.initialize({
    host: i.App.platform.host_url
  });
  i.App.http.register(s.login, n.GameSetting);
  i.App.http.register(s.config, n.GameSetting);
  i.App.http.register(s.getData, a.NetData);
  i.App.http.register(s.getInviterInfo, a.NetData);
  i.App.http.register(s.getAssistList, a.NetData);
  i.App.http.register(s.getCustoms, a.NetData);
};
s.login = "api/user/login";
s.config = "api/setting/config";
s.dau = "stat/index/initV2";
s.setData = "api/user/setData";
s.getData = "api/user/getData";
s.setUserInfo = "api/user/setUserInfo";
s.addRankList = "api/user/addRankList";
s.getInviterInfo = "api/user/getInviterInfo";
s.getRankList = "api/user/getRankList";
s.getAssistList = "api/user/getAssistList";
s.upCustoms = "api/user/upCustoms";
s.getCustoms = "api/user/getCustoms";
def_NetHelper = s;
exports.default = def_NetHelper;