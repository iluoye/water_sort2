var i;
var exp_SoundMgr;
var a;
exports.SoundMgr = undefined;
i = require("App");
(a = function () {
  this._musicOn = true;
  this._soundOn = true;
  this.bgm = {
    path: "",
    bundle: ""
  };
  this.musicMap = new Map();
  this.soundMap = new Map();
  this.effectMap = new Map();
  if (a._instance) {
    console.error("SoundMgr 已实例化");
  } else {
    a._instance = this;
  }
}).prototype.updateSetting = function (t, e) {
  if (this._musicOn != t) {
    this._musicOn = t;
    this._updateVoice();
  }
  this._soundOn = e;
};
a.prototype._updateVoice = function () {
  if (this._musicOn) {
    this.bgm.path && this.playMusic(this.bgm.path, this.bgm.bundle);
  } else {
    this.stopMusic();
  }
};
a.prototype.getClip = function (t, e) {
  undefined === e && (e = "");
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, i.App.res.getAudio(t, e)];
        case 1:
          return [2, o.sent()];
      }
    });
  });
};
a.prototype.playMusic = function (t, e, o) {
  undefined === t && (t = "");
  undefined === e && (e = "");
  undefined === o && (o = true);
  return __awaiter(this, undefined, undefined, function () {
    var n;
    var a;
    return __generator(this, function (r) {
      switch (r.label) {
        case 0:
          if (t && (cc.audioEngine.isMusicPlaying && this.stopMusic(), this.bgm.path = t, this.bgm.bundle = e, this._musicOn)) {
            return n = null, t.startsWith("https://") ? [4, i.App.res.loadRemote(t)] : [3, 2];
          } else {
            return [2];
          }
        case 1:
          n = r.sent();
          return [3, 4];
        case 2:
          return [4, this.getClip(t, e)];
        case 3:
          n = r.sent();
          r.label = 4;
        case 4:
          if (n && this._musicOn) {
            a = cc.audioEngine.playMusic(n, o);
            this.musicMap.set(t + "_" + e, {
              id: a,
              audio: n
            });
          }
          return [2];
      }
    });
  });
};
a.prototype.resumeMusic = function () {
  var t;
  var e;
  this.playMusic(null == (t = this.bgm) ? undefined : t.path, null == (e = this.bgm) ? undefined : e.bundle);
};
a.prototype.stopMusic = function () {
  var t;
  var e;
  var o;
  var n;
  o = null != (n = this.bgm) && n.path.startsWith("https://") ? null == (e = this.bgm) ? undefined : e.path : this.bgm.path + "_" + this.bgm.bundle;
  if (t = this.musicMap.get(o)) {
    this.musicMap.delete(o);
    i.App.res.idleAsset(t.audio);
    t.audio = null;
    t.id = 0;
  }
  cc.audioEngine.stopMusic();
};
a.prototype.playEffect = function (t, e, o) {
  undefined === e && (e = "");
  undefined === o && (o = 1);
  return __awaiter(this, undefined, undefined, function () {
    var n;
    var a;
    var r;
    var s;
    var c;
    var l;
    n = this;
    return __generator(this, function (p) {
      switch (p.label) {
        case 0:
          if (this._soundOn && t) {
            return s = "", c = null, t.startsWith("https://") ? (s = t, [4, i.App.res.loadRemote(t)]) : [3, 2];
          } else {
            return [2];
          }
        case 1:
          c = p.sent();
          return [3, 4];
        case 2:
          s = t + "_" + e;
          return [4, this.getClip(t, e)];
        case 3:
          c = p.sent();
          p.label = 4;
        case 4:
          r = function (e) {
            return new Promise(function (o) {
              var i;
              if (e && n._soundOn) {
                i = cc.audioEngine.playEffect(e, false);
                n.effectMap.set(t, i);
                n.soundMap.set(s, {
                  audio: e
                });
                cc.audioEngine.setFinishCallback(i, function () {
                  o();
                });
              } else {
                o();
              }
            });
          };
          l = 0;
          p.label = 5;
        case 5:
          if (l < o) {
            return [4, r(c)];
          } else {
            return [3, 8];
          }
        case 6:
          p.sent();
          p.label = 7;
        case 7:
          l++;
          return [3, 5];
        case 8:
          if (a = this.soundMap.get(s)) {
            this.soundMap.delete(s);
            i.App.res.idleAsset(a.audio);
            a.audio = null;
          }
          return [2];
      }
    });
  });
};
a.prototype.stopEffect = function (t) {
  var e;
  0 < (e = this.effectMap.get(t)) && cc.audioEngine.stopEffect(e);
};
a.prototype.stopAllEffects = function () {
  this.soundMap.forEach(function (t) {
    if (t.audio) {
      i.App.res.idleAsset(t.audio);
      t.audio = null;
    }
  });
  this.soundMap.clear();
  cc.audioEngine.stopAllEffects();
};
exp_SoundMgr = a;
exports.SoundMgr = exp_SoundMgr;