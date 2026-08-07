Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var $9huawei_Ad = require("huawei_Ad");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawei_Ad_Native = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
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
    e.current_Ad = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this.adContent = this.node.getChildByName("ad");
    this.Img = this.adContent.getChildByName("img");
    this.Btn_Click = this.adContent.getChildByName("btn_Click");
    this.Btn_Down = this.Btn_Click.getChildByName("btn_Down");
    this.lbl_ClickBtn = this.Btn_Down.getChildByName("lbl_ClickBtn").getComponent(cc.Label);
    this.Btn_Ad = this.adContent.getChildByName("btn_Ad");
    this.Btn_Close = this.adContent.getChildByName("btn_Close");
    this.Btn_Close_BG = this.Btn_Close.getChildByName("btn_Close_BG");
    this.lbl_Title = this.adContent.getChildByName("lbl_Title");
    this.lbl_Desc = this.adContent.getChildByName("lbl_Desc");
  };
  _ctor.prototype.start = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      $9huawei_Ad.default.Instance.ad_Data.Is_Native = true;
      $9huawei_Ad.default.Instance.ad_Data.Native_Node = this.node;
      return void this.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
        console.info("huawei  原生广告 点击 -----------> 关闭btn");
        this.off_Native();
      }, this);
    }
    console.info("huawei 原生广告 ----------------------- start");
    if ($9huawei_Ad.default.Instance.ad_Data.Is_Native) {
      $9huawei_Ad.default.Instance.ad_Data.Is_Native = false;
      return void this.node.destroy();
    }
    $9huawei_Ad.default.Instance.ad_Data.Is_Native = true;
    $9huawei_Ad.default.Instance.ad_Data.Native_Node = this.node;
    this.adContent.opacity = 0;
    var t = this;
    console.info("创建 huawei 原生广告组件");
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad = window.qg.createNativeAd({
      adUnitId: $9huawei_Ad.default.Instance.ad_Data.native_Id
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
      t.off_Native();
    });
    $9huawei_Ad.default.Instance.ad_Data.Native_Ad.load();
    t.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
      console.info("huawei  原生广告 点击 -----------> 关闭btn");
      t.off_Native();
    }, t);
  };
  _ctor.prototype.display_Ad = function () {
    console.info("显示广告--------------------display_Ad");
    var t = this;
    t.adContent.opacity = 255;
    t.current_Ad.adId;
    var e = t.current_Ad.imgUrlList[0];
    var n = t.current_Ad.title;
    var a = t.current_Ad.source;
    var o = t.current_Ad.clickBtnTxt;
    console.info("广告图片 imgURL ----------->" + e);
    t.lbl_Title.getComponent(cc.Label).string = n || "";
    t.lbl_Desc.getComponent(cc.Label).string = a || "";
    t.lbl_ClickBtn.string = o || "";
    t.report_Ad_Show();
    t.Btn_Click.on(cc.Node.EventType.TOUCH_END, function () {
      console.info("Btn_Click ------------------> click 点击");
      t.report_Ad_Click();
      t.off_Native();
    });
    cc.loader.load({
      url: e,
      type: "png"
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
    if ($9Ad_Mgr.default.Instance.AD.ad_Data) {
      $9Ad_Mgr.default.Instance.AD.ad_Data.Is_Native = false;
      if ($9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad) {
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.offLoad(), $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.offError();
      }
      $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad = null;
      $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Node && $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Node.destroy();
      $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Node = null;
      this.node.destroy();
    }
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_huawei_Ad_Native;