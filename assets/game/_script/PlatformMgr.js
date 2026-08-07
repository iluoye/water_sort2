var i;
var n;
var exp_PlatformMgr;
var r;
exports.PlatformMgr = undefined;
i = require("ApiBase");
n = require("TrackBase");
(r = function () {
  if (r._instance) {
    console.error("PlatformMgr 已实例化");
  } else {
    r._instance = this;
  }
}).prototype.initAPI = function () {
  this._api = new i.default();
};
Object.defineProperty(r.prototype, "api", {
  get: function () {
    this._api || this.initAPI();
    return this._api;
  },
  enumerable: false,
  configurable: true
});
r.prototype.initTrack = function () {
  this._track = new n.TrackBase();
};
Object.defineProperty(r.prototype, "track", {
  get: function () {
    this._track || this.initTrack();
    return this._track;
  },
  enumerable: false,
  configurable: true
});
exp_PlatformMgr = r;
exports.PlatformMgr = exp_PlatformMgr;