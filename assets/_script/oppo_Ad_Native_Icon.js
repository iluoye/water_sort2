Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var $9oppo_Ad = require("oppo_Ad");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_oppo_Ad_Native_Icon = function (t) {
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
    e._ad_style = null;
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
    console.log("oppo 原生Icon ----------------------- start");
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      $9oppo_Ad.default.Instance.ad_Data.isNative_Icon = true;
      $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Node = this.node;
      return void this.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
        console.log("oppo  原生广告Icon 点击 -----------> 关闭btn");
        this.off_Native();
      }, this);
    }
    if ($9oppo_Ad.default.Instance.ad_Data.isNative_Icon) {
      $9oppo_Ad.default.Instance.ad_Data.isNative_Icon = false;
      return void this.node.destroy();
    }
    $9oppo_Ad.default.Instance.ad_Data.isNative_Icon = true;
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Node = this.node;
    this.adContent.opacity = 0;
    var t = this;
    console.log("创建 oppo 原生广告组件");
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad = window.qg.createNativeAd({
      adUnitId: $9oppo_Ad.default.Instance.ad_Data.native_Id
    });
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.onLoad(function (e) {
      console.log("oppo 原生广告加载完成");
      if (e && e.adList) {
        t.current_Ad = e.adList[0];
        console.log("oppo 原生广告内容数据 ---------> " + JSON.stringify(t.current_Ad));
        t.display_Ad();
        $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.offLoad();
        $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.offError();
      }
    });
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.onError(function (e) {
      console.log("原生广告加载异常", JSON.stringify(e));
      t.off_Native();
    });
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.load();
    t.Btn_Close.on(cc.Node.EventType.TOUCH_END, function () {
      console.log("oppo  原生广告 点击 -----------> 关闭btn");
      t.off_Native();
    }, t);
  };
  _ctor.prototype.init_Ad_Style = function (t) {
    console.log("oppo 原生Icon广告初始化样式  init_Ad_Style ---> ", t);
    this._ad_style = t || $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Style;
    console.log("this._ad_style _pos --> ", this._ad_style._pos);
    this.adContent.position = this._ad_style._pos;
    if (this._ad_style._img_size && this._ad_style._img_size.width > 0) {
      console.log("this._ad_style _img_size --> ", this._ad_style._img_size);
      this.adContent.width = this._ad_style._img_size.width;
      this.adContent.height = this._ad_style._img_size.height;
    } else {
      this.adContent.width = $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Width;
      this.adContent.height = $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Height;
    }
    this.Btn_Click.width = this.adContent.width;
    this.Btn_Click.height = this.adContent.height;
    this.Btn_Close.x = .5 * (this.adContent.width - this.Btn_Close_BG.width) - 2;
    this.Btn_Close.y = .5 * (this.adContent.height - this.Btn_Close_BG.height) - 2;
    this.Btn_Ad.x = .5 * (this.adContent.width - this.Btn_Ad.width) - 2;
    this.Btn_Ad.y = -1 * (this.adContent.height - this.Btn_Ad.height) * .5 + 2;
    this.lbl_Title.width = this.adContent.width - 10;
    this.lbl_Title.y = .5 * (this.adContent.height - this.lbl_Title.height) - 2;
    this.lbl_Desc.width = this.adContent.width - 20;
    this.lbl_Desc.y = -1 * (this.adContent.height - this.lbl_Desc.height) * .5 + 2;
  };
  _ctor.prototype.display_Ad = function () {
    console.log("显示广告--------------------display_Ad");
    var t = this;
    t.report_Ad_Show();
    t.current_Ad.adId;
    var e = "";
    t.current_Ad.imgUrlList && t.current_Ad.imgUrlList[0] && (e = t.current_Ad.imgUrlList[0]);
    var n = t.current_Ad.title;
    var a = t.current_Ad.desc;
    console.log("广告图片 imgURL ----------->" + e);
    if (!e) {
      console.log("------> oppo原生没有广告图片路径");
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
            t.Img.setContentSize($9oppo_Ad.default.Instance.ad_Data.Native_Icon_Width, $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Height);
          }
          t.adContent.opacity = 255;
          console.log("原生广告图片-----------> 2");
        } catch (i) {
          console.log("原生广告图片-----------> 3");
          t.adContent.opacity = 255;
        }
      }
    });
  };
  _ctor.prototype.report_Ad_Show = function () {
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.reportAdShow({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.report_Ad_Click = function () {
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.reportAdClick({
      adId: this.current_Ad.adId
    });
  };
  _ctor.prototype.off_Native = function () {
    console.log("oppo 原生Icon 销毁");
    $9oppo_Ad.default.Instance.ad_Data.isNative_Icon = false;
    if ($9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad) {
      $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.offLoad();
      $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad.offError();
    }
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Ad = null;
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Node && $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Node.destroy();
    $9oppo_Ad.default.Instance.ad_Data.Native_Icon_Node = null;
    this.node.destroy();
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_oppo_Ad_Native_Icon;