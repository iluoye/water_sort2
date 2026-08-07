Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SET_TYPE = exports.CAMERA_ZOOM_RATIO_STATE = undefined;
var a;
var $9Common_Data = require("Common_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
(function (t) {
  t[t.UP = 0] = "UP";
  t[t.DOWN = 1] = "DOWN";
})(exports.CAMERA_ZOOM_RATIO_STATE || (exports.CAMERA_ZOOM_RATIO_STATE = {}));
(function (t) {
  t[t.MAIN = 0] = "MAIN";
  t[t.GAME = 1] = "GAME";
})(a = exports.SET_TYPE || (exports.SET_TYPE = {}));
var def_Game_Data = function () {
  function _ctor() {
    this.Game_Result = $9Common_Data.GAME_RESULT.NULL;
    this.Set_Type = a.MAIN;
  }
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_Win_Size", {
    get: function () {
      console.log("cc.winSize ===================== ", cc.winSize.width, " | ", cc.winSize.height);
      return cc.winSize;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_Frame_Size", {
    get: function () {
      console.log("cc.view.getFrameSize ================= ", cc.view.getFrameSize().width, "|", cc.view.getFrameSize().height);
      return cc.view.getFrameSize();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_DesignResolution_Size", {
    get: function () {
      console.log("cc.view.getDesignResolutionSize ================= ", cc.view.getDesignResolutionSize().width, "|", cc.view.getDesignResolutionSize().height);
      return cc.view.getDesignResolutionSize();
    },
    enumerable: false,
    configurable: true
  });
  _ctor._ins = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Game_Data;