Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9XiaoMi_Ad = require("XiaoMi_Ad");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_XiaoMi_Ad_Native = function (t) {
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
    e._ad_style = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this.adContent = this._view.ad;
    this.Img = this._view.img;
    this.Btn_Click = this._view.btn_Click;
    this.Btn_Down = this._view.btn_Down;
    this.lbl_ClickBtn = this._view.lbl_ClickBtn.getComponent(cc.Label);
    this.Btn_Ad = this._view.btn_Ad;
    this.Btn_Close = this._view.btn_Close;
    this.Btn_Close_BG = this._view.btn_Close_BG;
    this.lbl_Title = this._view.lbl_Title;
    this.lbl_Desc = this._view.lbl_Desc;
  };
  _ctor.prototype.start = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      $9XiaoMi_Ad.default.Instance.ad_Data.isNative = true;
      $9XiaoMi_Ad.default.Instance.ad_Data.Native_Node = this.node;
      return void this.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
        console.log("小米  原生广告 点击 -----------> 关闭btn");
        this.off_Native();
      }, this);
    }
    console.log("小米 原生广告 ----------------------- start");
    if ($9XiaoMi_Ad.default.Instance.ad_Data.isNative) {
      $9XiaoMi_Ad.default.Instance.ad_Data.isNative = false;
      return void this.node.destroy();
    }
    $9XiaoMi_Ad.default.Instance.ad_Data.isNative = true;
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Node = this.node;
    this.adContent.opacity = 0;
    var t = this;
    console.log("创建 小米 原生广告组件");
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad = window.qg.createNativeAd({
      adUnitId: $9XiaoMi_Ad.default.Instance.ad_Data.native_Id
    });
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.onLoad(function (e) {
      console.log("小米 原生广告加载完成");
      if (e && e.adList) {
        t.current_Ad = e.adList[0];
        console.log("小米 原生广告内容数据 ---------> " + JSON.stringify(t.current_Ad));
        t.display_Ad();
        $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.offLoad();
        $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.offError();
      }
    });
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.onError(function (e) {
      console.log("原生广告加载异常", JSON.stringify(e));
      t.off_Native();
    });
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.load();
    t.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
      console.log("小米  原生广告 点击 -----------> 关闭btn");
      t.off_Native();
    }, t);
  };
  _ctor.prototype.init_Ad_Style = function (t) {
    console.log("小米 原生广告初始化样式  init_Ad_Style");
    console.log("ad_Style ---> ", t);
    if (t) {
      this._ad_style = t;
      console.log("this._ad_style _pos --> ", this._ad_style._pos);
      this.adContent.position = this._ad_style._pos;
      if (this._ad_style._img_size && this._ad_style._img_size.width > 0) {
        console.log("this._ad_style _img_size --> ", this._ad_style._img_size), this.adContent.width = this._ad_style._img_size.width, this.adContent.height = this._ad_style._img_size.height;
      } else {
        this.adContent.width = $9XiaoMi_Ad.default.Instance.ad_Data.Native_Width, this.adContent.height = $9XiaoMi_Ad.default.Instance.ad_Data.Native_Height;
      }
      this.Btn_Click.width = this.adContent.width;
      this.Btn_Click.height = this.adContent.height;
      this.Btn_Close.x = .5 * (this.adContent.width - this.Btn_Close_BG.width) - 2;
      this.Btn_Close.y = .5 * (this.adContent.height - this.Btn_Close_BG.height) - 2;
      this.Btn_Ad.x = .5 * (this.adContent.width - this.Btn_Ad.width) - 2;
      this.Btn_Ad.y = -1 * (this.adContent.height - this.Btn_Ad.height) * .5 + 2;
    }
    this.lbl_Title.width = this.adContent.width - 10;
    this.lbl_Title.y = .5 * (this.adContent.height - this.lbl_Title.height) - 2;
    this.lbl_Desc.width = this.adContent.width - 30;
    this.lbl_Desc.y = -1 * (this.adContent.height - this.lbl_Desc.height) * .5 + 5;
  };
  _ctor.prototype.display_Ad = function () {
    console.log("显示广告--------------------display_Ad");
    var t = this;
    t.report_Ad_Show();
    t.current_Ad.adId;
    var e = t.current_Ad.imgUrlList[0];
    var n = t.current_Ad.title;
    var a = t.current_Ad.desc;
    console.log("广告图片 imgURL ----------->" + e);
    if (!e) {
      console.log("------> 小米 原生没有广告图片路径");
      t.Img.opacity = 0;
      t.adContent.opacity = 255;
    }
    t.lbl_Title.getComponent(cc.Label).string = n || "";
    t.lbl_Desc.getComponent(cc.Label).string = a || "";
    t.Btn_Click.on(cc.Node.EventType.TOUCH_END, function () {
      console.log("Btn_Click ------------------> click 点击");
      t.report_Ad_Click();
      t.off_Native();
    });
    t.Btn_Down.on(cc.Node.EventType.TOUCH_END, function () {
      console.log("Btn_Down ------------------> click 点击");
      t.report_Ad_Click();
      t.off_Native();
    });
    cc.loader.load({
      url: e,
      type: "png"
    }, function (e, n) {
      if (e) {
        console.log("------> 原生广告图片加载error ------> ", e.message || e);
      } else {
        console.log("原生广告图片-----------> 1");
        try {
          var a = new cc.SpriteFrame(n);
          t.Img.addComponent(cc.Sprite).spriteFrame = a;
          if (t._ad_style && t._ad_style._img_size && t._ad_style._img_size.width > 0) {
            t.Img.setContentSize(t._ad_style._img_size.width, t._ad_style._img_size.height);
          } else {
            t.Img.setContentSize($9XiaoMi_Ad.default.Instance.ad_Data.Native_Width, $9XiaoMi_Ad.default.Instance.ad_Data.Native_Height);
          }
          t.adContent.opacity = 255;
          console.log("原生广告图片-----------> 2");
        } catch (o) {
          console.log("原生广告图片-----------> 3");
          t.adContent.opacity = 255;
        }
      }
    });
  };
  _ctor.prototype.report_Ad_Show = function () {
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.reportAdShow({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.report_Ad_Click = function () {
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.reportAdClick({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.off_Native = function () {
    console.log("小米 原生广告 销毁");
    $9XiaoMi_Ad.default.Instance.ad_Data.isNative = false;
    if ($9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad) {
      $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.offLoad();
      $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad.offError();
    }
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Ad = null;
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Node && $9XiaoMi_Ad.default.Instance.ad_Data.Native_Node.destroy();
    $9XiaoMi_Ad.default.Instance.ad_Data.Native_Node = null;
    this.node.destroy();
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_XiaoMi_Ad_Native;