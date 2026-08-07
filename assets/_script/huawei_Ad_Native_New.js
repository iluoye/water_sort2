Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9huawei_Ad = require("huawei_Ad");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawei_Ad_Native_New = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "huawei_Ad_Native_New";
    e._Arr_Btn_Name = ["btn_Click", "btn_Close", "lbl_Detail", "lbl_Privacy", "lbl_Permission"];
    e.adContent = null;
    e.Img = null;
    e.Btn_Click = null;
    e.Btn_Down = null;
    e.lbl_ClickBtn = null;
    e.Btn_Ad = null;
    e.Btn_Close = null;
    e.Btn_Close_BG = null;
    e.lbl_Title = null;
    e.lbl_Desc = null;
    e.lbl_AppName = null;
    e.lbl_DeveloperName = null;
    e.lbl_Version = null;
    e.lbl_Detail = null;
    e.lbl_Privacy = null;
    e.lbl_Permission = null;
    e.appName = "";
    e.developerName = "";
    e.versionName = "";
    e.appDetailUrl = "";
    e.permissionUrl = "";
    e.privacyUrl = "";
    e.current_Ad = null;
    e.sysInfo = null;
    e.is_Show_Ok = false;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    $9huawei_Ad.default.Instance.ad_Data.Native_Handler = this;
    this.init_Data();
    this.init_Btn();
  };
  _ctor.prototype.init_Data = function () {
    this.adContent = this._view.ad;
    this.Img = this._view.img;
    this.Btn_Click = this._view.btn_Click;
    this.Btn_Down = this._view.btn_Down;
    this.lbl_ClickBtn = this._view.lbl_ClickBtn;
    this.Btn_Ad = this._view.btn_Ad;
    this.Btn_Close = this._view.btn_Close;
    this.Btn_Close_BG = this._view.btn_Close_BG;
    this.lbl_Title = this._view.lbl_Title;
    this.lbl_Desc = this._view.lbl_Desc;
    this.lbl_AppName = this._view.lbl_AppName;
    this.lbl_DeveloperName = this._view.lbl_DeveloperName;
    this.lbl_Version = this._view.lbl_Version;
    this.lbl_Detail = this._view.lbl_Detail;
    this.lbl_Privacy = this._view.lbl_Privacy;
    this.lbl_Permission = this._view.lbl_Permission;
  };
  _ctor.prototype.start = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      $9huawei_Ad.default.Instance.ad_Data.Is_Native = true;
      return void ($9huawei_Ad.default.Instance.ad_Data.Native_Node = this.node);
    }
    this.sysInfo = window.qg.getSystemInfoSync();
    console.info("huawei 原生广告 ----------------------- start");
    if ($9huawei_Ad.default.Instance.ad_Data.Is_Native) {
      $9huawei_Ad.default.Instance.ad_Data.Is_Native = false;
      return void this.node.destroy();
    }
    $9huawei_Ad.default.Instance.ad_Data.Is_Native = true;
    $9huawei_Ad.default.Instance.ad_Data.Native_Node = this.node;
    this.adContent.opacity = 0;
    this.is_Show_Ok = false;
    var t = this;
    console.info("创建 huawei 原生广告组件 pos_Id : ", $9huawei_Ad.default.Instance.ad_Data.pos_Native_Id);
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad = window.qg.createNativeAd({
      adUnitId: $9huawei_Ad.default.Instance.ad_Data.pos_Native_Id
    });
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.onLoad(function (e) {
      console.info("huawei 原生广告加载完成");
      if (e && e.adList) {
        t.current_Ad = e.adList[0];
        console.info("huawei 原生广告内容数据 ---------> " + JSON.stringify(t.current_Ad));
        t.display_Ad();
        $9huawei_Ad.default.Instance.ad_Data.Native_Ad.offLoad();
        $9huawei_Ad.default.Instance.ad_Data.Native_Ad.offError();
      }
    });
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.onError(function (e) {
      console.info("原生广告加载异常", JSON.stringify(e));
      t.is_Show_Ok = false;
      t.off_Native();
    });
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.load();
  };
  _ctor.prototype.display_Ad = function () {
    console.info("显示广告--------------------display_Ad");
    this.is_Show_Ok = true;
    var t = this;
    t.adContent.opacity = 255;
    t.current_Ad.adId;
    var e = t.current_Ad.imgUrlList[0];
    var n = t.current_Ad.title;
    t.current_Ad.source;
    var a = t.current_Ad.desc;
    var o = t.current_Ad.clickBtnTxt;
    t.appName = t.current_Ad.appName ? t.current_Ad.appName : "";
    t.developerName = t.current_Ad.developerName ? t.current_Ad.developerName : "";
    t.versionName = t.current_Ad.versionName ? t.current_Ad.versionName : "";
    t.appDetailUrl = t.current_Ad.appDetailUrl ? t.current_Ad.appDetailUrl : "";
    t.permissionUrl = t.current_Ad.permissionUrl ? t.current_Ad.permissionUrl : "";
    t.privacyUrl = t.current_Ad.privacyUrl ? t.current_Ad.privacyUrl : "";
    console.info("广告图片 imgURL ----------->" + e);
    t.set_Label(t.lbl_Title, n || "");
    t.set_Label(t.lbl_Desc, a || "");
    t.set_Label(t.lbl_ClickBtn, o || "");
    t.set_Label(t.lbl_AppName, t.appName);
    t.set_Label(t.lbl_DeveloperName, t.developerName);
    t.set_Label(t.lbl_Version, t.versionName);
    t.lbl_Version.active = "" != t.versionName;
    t.lbl_Detail.active = "" != t.appDetailUrl;
    t.lbl_Permission.active = "" != t.permissionUrl;
    t.lbl_Privacy.active = "" != t.privacyUrl;
    if (t.is_Download_Ad) {
      console.info("显示下载按钮 =============================== ");
      t.Btn_Down.active = false;
      t.showDownloadButton();
    }
    t.report_Ad_Show();
    cc.assetManager.loadRemote(e, {
      ext: ".image"
    }, function (e, n) {
      if (e) {
        cc.log(e.message || e);
      } else {
        console.info("原生广告图片-----------> 1");
        try {
          var a = new cc.SpriteFrame(n);
          t.Img.addComponent(cc.Sprite).spriteFrame = a;
          t.Img.setContentSize(650, 400);
          console.info("原生广告图片-----------> 2");
        } catch (o) {
          console.info("原生广告图片-----------> 3");
        }
      }
    });
  };
  Object.defineProperty(_ctor.prototype, "is_Download_Ad", {
    get: function () {
      return parseInt(this.current_Ad.creativeType) > 100;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.showDownloadButton = function () {
    console.info("showDownloadButton =================================== ");
    console.info("huawei  sysInfo ================= ", JSON.stringify(this.sysInfo));
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.showDownloadButton({
      adId: this.current_Ad.adId,
      style: {
        left: this.sysInfo.screenWidth * this.sysInfo.pixelRatio * .5 - 250,
        top: this.sysInfo.screenHeight * this.sysInfo.pixelRatio * .5 + 280,
        heightType: "short",
        width: 500,
        fixedWidth: true,
        minWidth: 200,
        maxWidth: 500,
        textSize: 50,
        horizontalPadding: 50,
        cornerRadius: 22,
        normalTextColor: "#FFFFFF",
        normalBackground: "#5291FF",
        pressedColor: "#0A59F7",
        normalStroke: 5,
        normalStrokeCorlor: "#FF000000",
        processingTextColor: "#5291FF",
        processingBackground: "#0F000000",
        processingColor: "#33007dff",
        processingStroke: 10,
        processingStrokeCorlor: "#0A59F7",
        installingTextColor: "#005BBA",
        installingBackground: "#FFFFFF",
        installingStroke: 15,
        installingStrokeCorlor: "#5291FF"
      },
      success: function () {
        console.info("showDownloadButton: success");
      },
      fail: function (t, e) {
        console.info("showDownloadButton fail: " + t + "," + e);
      },
      complete: function () {
        console.info("showDownloadButton : complete");
      }
    });
  };
  _ctor.prototype.hideDownloadButton = function () {
    console.info("huawei  隐藏下载按钮 ============================== hideDownloadButton");
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.hideDownloadButton({
      adId: this.current_Ad.adId,
      success: function () {
        console.info("hideDownloadButton: success");
      },
      fail: function (t, e) {
        console.info(" hideDownloadButton fail: " + t + "," + e);
      },
      complete: function () {
        console.info("hideDownloadButton : complete");
      }
    });
  };
  _ctor.prototype.init_Btn = function () {
    for (var t = 0; t < this._Arr_Btn_Name.length; t++) {
      this._view[this._Arr_Btn_Name[t]].on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
    }
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    switch (t.target.name) {
      case "btn_Click":
        console.info("huawei_ad_native  btn_Click ------------------> click 点击");
        this.report_Ad_Click();
        this.off_Native();
        break;
      case "btn_Close":
        console.info("huawei_ad_native  btn_Close ------------------> click 点击");
        this.off_Native();
        break;
      case "lbl_Detail":
        this.open_Deeplink(this.appDetailUrl);
        break;
      case "lbl_Privacy":
        this.open_Deeplink(this.privacyUrl);
        break;
      case "lbl_Permission":
        this.open_Deeplink(this.permissionUrl);
    }
  };
  _ctor.prototype.open_Deeplink = function (t) {
    this.current_Ad && t && "" != t && window.qg.openDeeplink({
      uri: t
    });
  };
  _ctor.prototype.report_Ad_Show = function () {
    console.info("huawei 上报广告曝光 ------> report_Ad_Show");
    $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.reportAdShow({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.report_Ad_Click = function () {
    console.info("huawei 上报广告点击 ------> report_Ad_Click");
    $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.reportAdClick({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.downLoad_Ad = function () {
    $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.startDownload({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.off_Native = function () {
    console.info("HW 原生广告 销毁");
    this.is_Show_Ok && this.is_Download_Ad && this.hideDownloadButton();
    if ($9Ad_Mgr.default.Instance.AD.ad_Data) {
      $9Ad_Mgr.default.Instance.AD.ad_Data.Is_Native = false;
      if ($9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad) {
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.offLoad(), $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.offError();
      }
      $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.destroy();
      $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad = null;
    }
    cc.isValid(this.node) && this.node.destroy();
  };
  _ctor.prototype.onDestroy = function () {};
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_huawei_Ad_Native_New;