Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Data_Base$1 = require("Ad_Data_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var $9Scene_Mgr = require("Scene_Mgr");
var $9Game_Mgr = require("Game_Mgr");
var $9Event_Mgr = require("Event_Mgr");
var $9Event_Data = require("Event_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_PrivacyPolicy_Health = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "Scene_PrivacyPolicy_Health";
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    this._view.healthInfo.active = false;
    this.init_Ad();
  };
  _ctor.prototype.init_Ad = function () {
    // if ($9Ad_Mgr.default.Instance.Is_RPK) {
    //   $9Ad_Mgr.default.Instance._Main = $9Scene_Mgr.default.Instance._Main;
    //   $9Ad_Mgr.default.Instance.init_Ad();
    //   if ($9Ad_Mgr.default.Instance.Check_Time) {
    //     switch ($9Ad_Mgr.default.Instance.Ad_Platform) {
    //       case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
    //         switch ($9Ad_Mgr.default.Instance.YunYing) {
    //           case $9Ad_Mgr.YUNYING.WanBan:
    //           case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
    //             $9Ad_Mgr.default.Instance.AD.get_Net_Swt();
    //             break;
    //           case $9Ad_Mgr.YUNYING.ShenZhenLuZong:
    //           case $9Ad_Mgr.YUNYING.BingTian:
    //           case $9Ad_Mgr.YUNYING.ShenZhenYeZi:
    //             break;
    //           default:
    //             $9Ad_Mgr.default.Instance.AD.get_Area();
    //         }
    //         break;
    //       case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
    //         switch ($9Ad_Mgr.default.Instance.YunYing) {
    //           case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
    //             $9Ad_Mgr.default.Instance.AD.get_Net_Swt();
    //             break;
    //           case $9Ad_Mgr.YUNYING.WanBan:
    //           case $9Ad_Mgr.YUNYING.ShenZhenLuZong:
    //           case $9Ad_Mgr.YUNYING.ShenZhenYeZi:
    //             break;
    //           default:
    //             $9Ad_Mgr.default.Instance.AD.get_Area();
    //         }
    //         break;
    //       case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
    //         switch ($9Ad_Mgr.default.Instance.YunYing) {
    //           case $9Ad_Mgr.YUNYING.BingTian:
    //           case $9Ad_Mgr.YUNYING.XiaMen:
    //             $9Ad_Mgr.default.Instance.AD.get_Area();
    //         }
    //     }
    //   }
    //   if ($9Game_Mgr.default.Instance.get_Item($9Ad_Mgr.default.Instance.AD.ad_Data.storage_key)) {
    //     this.init();
    //   } else {
    //     $9Event_Mgr.default.on($9Event_Data.default.TYPE.PrivacyPolicy_Yes, this.init, this);
    //     $9Ad_Mgr.default.Instance.Show_PrivacyPolicy();
    //   }
    // } else {
      this.init();
    // }
  };
  _ctor.prototype.init = function () {
    $9Event_Mgr.default.off($9Event_Data.default.TYPE.PrivacyPolicy_Yes, this.init, this);
    if ($9Ad_Mgr.default.Instance.Is_RPK) {
      if ($9Ad_Mgr.default.Instance.is_First) {
        switch ($9Ad_Mgr.default.Instance.Ad_Platform) {
          case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.HONOR_RPK:
            this.show_Health_Info();
            break;
          case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
            this.huawei_ReadFile();
        }
      } else {
        switch ($9Ad_Mgr.default.Instance.Ad_Platform) {
          case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK:
            $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base$1.AD_TYPE.Native_Custom);
            break;
          case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
            $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base$1.AD_TYPE.Native);
            this._view.Huawei_Mask.active = false;
        }
      }
    } else {
      $9Ad_Mgr.default.Instance.is_First = false;
    }
  };
  _ctor.prototype.huawei_ReadFile = function () {
    var t = this;
    $9Ad_Mgr.default.Instance.AD.Read_File(function () {
      t.huawei_Login();
    }, function () {
      if ($9Game_Mgr.default.Instance.get_Item($9Ad_Mgr.default.Instance.AD.ad_Data.storage_key)) {
        t.huawei_Login();
      } else {
        $9Ad_Mgr.default.Instance.Show_PrivacyPolicy();
      }
    });
  };
  _ctor.prototype.huawei_Login = function () {
    var t = this;
    var e = this;
    $9Ad_Mgr.default.Instance.AD.Login(function () {
      t._view.Huawei_Mask.active = false;
      $9Ad_Mgr.default.Instance.AD.Hide_Login();
      $9Game_Mgr.default.Instance.set_Item($9Ad_Mgr.default.Instance.AD.ad_Data.storage_key, JSON.stringify("privacypolicy"));
      $9Ad_Mgr.default.Instance.AD.Read_File(function (t) {
        if (t) {
          $9Ad_Mgr.default.Instance.AD.ad_Data.storage_data = JSON.parse(t.data);
          console.info("成功读取 = " + $9Ad_Mgr.default.Instance.AD.ad_Data.storage_data);
        }
      }, function () {
        $9Ad_Mgr.default.Instance.AD.Write_File($9Ad_Mgr.default.Instance.AD.ad_Data.storage_data);
      });
      e.show_Health_Info();
    }, function () {
      $9Ad_Mgr.default.Instance.AD.Show_Login();
    });
  };
  _ctor.prototype.show_Health_Info = function () {
    var t = this;
    console.info("显示健康忠告 ------> ");
    this._view.healthInfo.active = true;
    this.scheduleOnce(function () {
      console.info("隐藏健康忠告 ------> ");
      t._view.healthInfo.active = false;
      $9Ad_Mgr.default.Instance.is_First = false;
      $9Scene_Mgr.default.Instance.Show_Scene_Loading();
    }, 2);
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_Scene_PrivacyPolicy_Health;