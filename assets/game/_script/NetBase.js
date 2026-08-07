var def_NetBase;
var n;
(n = function () {
  this.host = "";
  this.version = "";
  this.appid = "";
  this.openid = "";
  this.miniID = "";
  this.platform = 0;
  this.serverID = "";
  this.token = "";
  this.isInit = true;
  this.sessionId = "";
  this.isMultiLogin = false;
}).prototype.request = function (t) {
  var e;
  e = this;
  if (!this.isMultiLogin) {
    return new Promise(function (o, i) {
      var n;
      var a;
      var r;
      var s;
      var c;
      c = function (t) {
        console.warn("onError", t ? JSON.stringify(t) : "");
        i();
      };
      if (t.host) {
        (r = Object.create({})).url = t.host + t.url;
      } else {
        (r = Object.create({})).url = e.host + t.url;
      }
      r.method = t.method || "GET";
      r.header = t.header || {};
      r.data = t.data || {};
      e.isInit || i();
      n = "";
      if ("GET" == r.method) {
        n = "?";
        for (var l in r.data) {
          "?" != n && "" != n && (n += "&");
          n += l + "=" + encodeURIComponent(r.data[l]);
        }
        "?" == n && (n = "");
      }
      s = r.url + ("GET" != r.method ? "" : encodeURI(n));
      (a = new XMLHttpRequest()).timeout = 5e3;
      a.open(r.method, s, true);
      a.withCredentials = true;
      "POST" == r.method && a.setRequestHeader("Content-Type", "application/json");
      a.setRequestHeader("version", e.version);
      a.setRequestHeader("authorization", e.getAuthorization());
      a.setRequestHeader("platform", e.platform + "");
      a.setRequestHeader("server-id", e.serverID || "1");
      a.setRequestHeader("token", e.token);
      a.setRequestHeader("appid", e.appid);
      a.setRequestHeader("app-id", e.miniID);
      a.ontimeout = c;
      a.onerror = c;
      a.onreadystatechange = function () {
        var n;
        if (4 === a.readyState) {
          if (200 == a.status) {
            if (n = e.parseToJson(a.responseText)) {
              t.isLoginURL && e.setSessionID(a);
              if (200 == n.code) {
                o(n.data);
              } else {
                i(n);
              }
            } else {
              console.warn("err", a.responseText);
              i(null);
            }
          } else {
            console.log(t.url + " error: " + a.status);
            i("status=" + a.status);
          }
        }
      };
      if ("GET" == r.method) {
        a.send();
      } else {
        a.send(JSON.stringify(r.data));
      }
      return a;
    });
  }
};
n.prototype.getAuthorization = function () {
  return "";
};
n.prototype.parseToJson = function (t) {
  try {
    return JSON.parse(t);
  } catch (t) {
    console.log(t);
    return null;
  }
};
n.prototype.setSessionID = function (t) {
  var e;
  null != (e = (t.getResponseHeader("Set-Cookie") || "").match(/PHPSESSID\=(.*)\;/)) && (this.sessionId = e[1]);
  console.log("setSessionID：", this.sessionId);
};
def_NetBase = n;
exports.default = def_NetBase;