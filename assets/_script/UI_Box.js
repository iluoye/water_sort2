Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var $9Animation_Mgr = require("Animation_Mgr");
var $9Game_Mgr = require("Game_Mgr");
var $9Math_Util = require("Math_Util");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_UI_Box = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "UI_Box";
    e._Arr_Btn_Name = ["btn_OpenBox", "btn_OK", "btn_CreateShort", "btn_Close"];
    e._N = 0;
    e._Is_Play_Ani = false;
    e._Is_Click = false;
    e._Click_Count = 0;
    e._Tar_Count = 0;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    this.init_Btn();
    $9Ad_Mgr.default.Instance.Show_My_Ad(true, $9Ad_Data_Base.AD_TYPE.Native_Custom, 0);
  };
  _ctor.prototype.start = function () {
    this.init_Box();
    if ($9Ad_Mgr.default.Instance.Is_RPK) {
      switch ($9Ad_Mgr.default.Instance.Ad_Platform) {
        case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
        case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
      }
    }
    this.init_Show();
  };
  _ctor.prototype.init_Show = function () {
    this._view.Layer_Box.active = 1 == $9Ad_Mgr.default.Instance._Box_Type;
    this._view.Layer_HuYanTiShi.active = 2 == $9Ad_Mgr.default.Instance._Box_Type;
    this._view.Layer_CreateShortButton.active = 3 == $9Ad_Mgr.default.Instance._Box_Type;
  };
  _ctor.prototype.init_Box = function () {
    this.init_Bar();
    this._Tar_Count = $9Math_Util.default.Create_Random(1, 4);
    this._Is_Click = false;
    $9Animation_Mgr.default.Instance.Play_Ani_Dragon_Stop_Frame(this._view.Ani_Box, "bx");
  };
  _ctor.prototype.init_Bar = function () {
    this._view.bar.getComponent(cc.Sprite).type = cc.Sprite.Type.FILLED;
    this._view.bar.getComponent(cc.Sprite).fillType = cc.Sprite.FillType.HORIZONTAL;
    this._N = 0;
    this.show_Bar();
    this.schedule(this.reduce_Bar, .5);
  };
  _ctor.prototype.reduce_Bar = function () {
    if (0 == this._Is_Click) {
      this._N -= 10;
      this._N <= 0 && (this._N = 0);
      this.show_Bar();
    }
  };
  _ctor.prototype.loading_Bar = function () {
    this._N += $9Math_Util.default.Create_Random(5, 50);
    this._N >= 100 && (this._N = 100);
    console.info("Click_Count : " + this._Click_Count + "    rd_Count : " + this._Tar_Count);
    if (this._Click_Count >= this._Tar_Count) {
      this._view.video_Flag_New.active = true;
      var t = undefined;
      if ($9Ad_Mgr.default.Instance.Is_RPK) {
        t = "" != $9Ad_Mgr.default.Instance.AD.ad_Data.video_Id_Box ? $9Ad_Data_Base.AD_TYPE.Video_Box : $9Ad_Data_Base.AD_TYPE.Video;
        $9Ad_Mgr.default.Instance.YunYing == $9Ad_Mgr.YUNYING.ShenZhenLuZong && (t = $9Ad_Data_Base.AD_TYPE.Video);
      } else {
        t = $9Ad_Data_Base.AD_TYPE.Video;
      }
      this.dispose();
      $9Ad_Mgr.default.Instance.Show_Ad(t, this, function () {});
    }
    this.show_Bar();
  };
  _ctor.prototype.show_Bar = function () {
    this._view.video_Flag_New.active = this._N >= 90;
    this._view.bar.getComponent(cc.Sprite).fillRange = this._N / 100;
  };
  _ctor.prototype.init_Btn = function () {
    this._view.video_Flag_New.active = false;
    for (var t = 0; t < this._Arr_Btn_Name.length; t++) {
      this._view[this._Arr_Btn_Name[t]].on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
    }
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    var e = this;
    switch (t.target.name) {
      case "btn_OpenBox":
        this._Click_Count += 1;
        this._Is_Click = true;
        this._Is_Play_Ani = true;
        $9Animation_Mgr.default.Instance.Play_Ani_Dragon(this._view.Ani_Box, "bx", 1, function () {
          e._Is_Play_Ani = false;
          $9Animation_Mgr.default.Instance.Play_Ani_Dragon_Stop_Frame(e._view.Ani_Box, "bx");
          e._Is_Click = false;
        });
        this.loading_Bar();
        break;
      case "btn_OK":
      case "btn_Close":
        this.dispose();
        break;
      case "btn_CreateShort":
        $9Ad_Mgr.default.Instance.Create_ShortButton();
        this.dispose();
    }
  };
  _ctor.prototype.onDestroy = function () {
    $9Game_Mgr.default.Instance.resume();
    this.unscheduleAllCallbacks();
    $9Ad_Mgr.default.Instance._Is_Show_Box = false;
    $9Ad_Mgr.default.Instance._Is_Show_Box_3 = false;
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_UI_Box;