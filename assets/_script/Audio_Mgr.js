//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Common_Data = require("Common_Data");
var $9Res_Data = require("Res_Data");
var $9Asset_Mgr = require("Asset_Mgr");
var $9Res_Mgr = require("Res_Mgr");
var $9Res_Mgr$1 = require("Res_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Audio_Mgr = function () {
  function _ctor() {
    this.mapAudios = new Map();
    this.map_Effect_IsPlaying = new Map();
    this._Sound_Switch = $9Common_Data.SWITCH.ON;
    this._BGM_Switch = $9Common_Data.SWITCH.ON;
    this.musicVolume = 1;
    this.effectVolume = 1;
  }
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Play_Music = function (t, e, n, c) {
    return __awaiter(this, undefined, undefined, function () {
      var r;
      var d;
      var l;
      var u;
      return __generator(this, function (f) {
        switch (f.label) {
          case 0:
            if (this._BGM_Switch == $9Common_Data.SWITCH.OFF) {
              return [2];
            }
            null == n && (n = true);
            f.label = 1;
          case 1:
            f.trys.push([1, 7,, 8]);
            r = undefined;
            if (e && "" != e) {
              return [4, $9Asset_Mgr.default.Instance.Get_Res(e, "audio/" + t, cc.AudioClip)];
            } else {
              return [3, 3];
            }
          case 2:
            d = f.sent();
            r = d;
            return [3, 6];
          case 3:
            if ($9Res_Mgr.default.Instance.Is_Sub($9Res_Data.default.PATH._AUDIO)) {
              return [4, $9Asset_Mgr.default.Instance.Get_Res($9Res_Data.default.RES_NAME.Audio, t, cc.AudioClip)];
            } else {
              return [3, 5];
            }
          case 4:
            d = f.sent();
            r = d;
            return [3, 6];
          case 5:
            r = $9Res_Mgr$1.default.Instance.Get_Audio(t);
            f.label = 6;
          case 6:
            l = cc.audioEngine.playMusic(r, n);
            this.mapAudios.set(t, l);
            n || cc.audioEngine.setFinishCallback(l, this.play_Music_End.bind(this, l, c));
            return [3, 8];
          case 7:
            u = f.sent();
            console.log(JSON.stringify(u));
            return [3, 8];
          case 8:
            return [2];
        }
      });
    });
  };
  _ctor.prototype.play_Music_End = function (t, e) {
    console.log("播放背景音乐完成 audioId----------------------> ", t);
    if (0 != t) {
      e && e();
      e = null;
    }
  };
  _ctor.prototype.Stop_Music = function () {
    cc.audioEngine.stopMusic();
  };
  _ctor.prototype.Pause_Music = function () {
    cc.audioEngine.pauseMusic();
  };
  _ctor.prototype.Resume_Music = function () {
    cc.audioEngine.resumeMusic();
  };
  _ctor.prototype.TogglePlayMusic = function () {
    if (this.Is_MusicPlaying) {
      this.Pause_Music();
    } else {
      this.Resume_Music();
    }
  };
  Object.defineProperty(_ctor.prototype, "MusicVolume", {
    get: function () {
      this.musicVolume = cc.audioEngine.getMusicVolume();
      return this.musicVolume;
    },
    set: function (t) {
      this.musicVolume = t;
      cc.audioEngine.setMusicVolume(this.musicVolume);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Is_MusicPlaying = function () {
    return cc.audioEngine.isMusicPlaying();
  };
  _ctor.prototype.Play_Effect = function (t, e, n, c, r) {
    return __awaiter(this, undefined, Promise, function () {
      var d;
      var l;
      var u;
      var f = this;
      return __generator(this, function (h) {
        switch (h.label) {
          case 0:
            n || (n = false);
            c || (c = 1);
            if (this._Sound_Switch == $9Common_Data.SWITCH.OFF) {
              return [2];
            } else {
              if (e && "" != e) {
                return [4, $9Asset_Mgr.default.Instance.Get_Res(e, "audio/" + t, cc.AudioClip)];
              } else {
                return [3, 2];
              }
            }
          case 1:
            l = h.sent();
            d = l;
            return [3, 5];
          case 2:
            if ($9Res_Mgr.default.Instance.Is_Sub($9Res_Data.default.PATH._AUDIO)) {
              return [4, $9Asset_Mgr.default.Instance.Get_Res($9Res_Data.default.RES_NAME.Audio, t, cc.AudioClip)];
            } else {
              return [3, 4];
            }
          case 3:
            l = h.sent();
            d = l;
            return [3, 5];
          case 4:
            console.log(t, " -> 在resources文件下");
            d = $9Res_Mgr$1.default.Instance.Get_Audio(t);
            h.label = 5;
          case 5:
            u = cc.audioEngine.playEffect(d, n);
            this.currEffectAudioid = u;
            this.mapAudios.set(t, u);
            this.set_Effect_IsPlaying(t, true);
            n || cc.audioEngine.setFinishCallback(u, this.play_Effect_End.bind(this, u, r));
            return [2, new Promise(function (e, n) {
              if (f.Is_ExistAudioId(t)) {
                return e(f.get_Duration(t));
              } else {
                return n(new Error("bundle: " + t + " not exist"));
              }
            })];
        }
      });
    });
  };
  _ctor.prototype.play_Effect_End = function (t, e) {
    if (0 != t) {
      e && e();
      e = null;
    }
  };
  _ctor.prototype.GetAudioId = function (t) {
    undefined === t && (t = "");
    if (this.Is_ExistAudioId(t)) {
      return this.mapAudios.get(t);
    } else {
      return -1;
    }
  };
  _ctor.prototype.Is_ExistAudioId = function (t) {
    undefined === t && (t = "");
    return this.mapAudios.has(t);
  };
  _ctor.prototype.get_Duration = function (t) {
    undefined === t && (t = "");
    var e = this.GetAudioId(t);
    if (-1 != e) {
      return cc.audioEngine.getDuration(e);
    } else {
      return 0;
    }
  };
  _ctor.prototype.get_CurTime = function (t) {
    undefined === t && (t = "");
    var e = this.GetAudioId(t);
    if (-1 != e) {
      return cc.audioEngine.getCurrentTime(e);
    } else {
      return 0;
    }
  };
  _ctor.prototype.set_Effect_IsPlaying = function (t, e) {
    this.map_Effect_IsPlaying.set(t, e);
  };
  _ctor.prototype.Stop_Effect = function (t) {
    undefined === t && (t = "");
    var e = this.currEffectAudioid;
    "" != t && (e = this.GetAudioId(t));
    if (-1 != e) {
      cc.audioEngine.stopEffect(e);
      this.set_Effect_IsPlaying(t, false);
    }
  };
  _ctor.prototype.Pause_Effect = function (t) {
    undefined === t && (t = "");
    var e = this.currEffectAudioid;
    "" != t && (e = this.GetAudioId(t));
    if (-1 != e) {
      cc.audioEngine.pauseEffect(e);
      this.set_Effect_IsPlaying(t, false);
    }
  };
  _ctor.prototype.Resume_Effect = function (t) {
    undefined === t && (t = "");
    var e = this.currEffectAudioid;
    "" != t && (e = this.GetAudioId(t));
    if (-1 != e) {
      cc.audioEngine.resumeEffect(e);
      this.set_Effect_IsPlaying(t, true);
    }
  };
  _ctor.prototype.TogglePlayEffect = function () {
    if (this.IsEffectPlaying) {
      this.Pause_Effect();
    } else {
      this.Resume_Effect();
    }
  };
  _ctor.prototype.StopAllEffects = function () {
    cc.audioEngine.stopAllEffects();
  };
  _ctor.prototype.PauseAllEffects = function () {
    cc.audioEngine.pauseAllEffects();
  };
  _ctor.prototype.ResumeAllEffects = function () {
    cc.audioEngine.resumeAllEffects();
  };
  Object.defineProperty(_ctor.prototype, "IsEffectPlaying", {
    get: function () {
      return this.isEffectPlaying;
    },
    set: function (t) {
      this.isEffectPlaying = t;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Is_EffectPlayingByAudioName = function (t) {
    undefined === t && (t = "");
    return !!this.map_Effect_IsPlaying.has(t) && this.map_Effect_IsPlaying.get(t);
  };
  Object.defineProperty(_ctor.prototype, "EffectVolume", {
    get: function () {
      this.effectVolume = cc.audioEngine.getEffectsVolume();
      return this.effectVolume;
    },
    set: function (t) {
      this.effectVolume = t;
      cc.audioEngine.setEffectsVolume(this.effectVolume);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.PauseAll = function () {
    cc.audioEngine.pauseAll();
  };
  _ctor.prototype.ResumeAll = function () {
    cc.audioEngine.resumeAll();
  };
  _ctor.prototype.StopAll = function () {
    cc.audioEngine.stopAll();
  };
  _ctor.prototype.MaxTime = function (t) {
    undefined === t && (t = "");
    var e = "" != t ? this.GetAudioId(t) : this.currEffectAudioid;
    if (-1 != e) {
      return cc.audioEngine.getDuration(e);
    }
  };
  _ctor.prototype.CurrentTime = function (t) {
    undefined === t && (t = "");
    var e = "" != t ? this.GetAudioId(t) : this.currEffectAudioid;
    if (-1 != e) {
      return cc.audioEngine.getCurrentTime(e);
    }
  };
  _ctor.instance = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Audio_Mgr;