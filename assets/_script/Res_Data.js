Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Res_Data = function () {
  function _ctor() {}
  Object.defineProperty(_ctor, "PATH", {
    get: function () {
      return {
        _PREFAB: "prefab",
        _JSON: "json",
        _IMG: "images",
        _IMG_LIST: "imgList",
        _AUDIO: "audio",
        _ANIMATIONS: "animations"
      };
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "RESOURCES_PATH", {
    get: function () {
      return {
        _PREFAB: "prefab"
      };
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "BUNDLE_NAME", {
    get: function () {
      return {
        ShaWeiMaTieJiangPu: "ShaWeiMaTieJiangPu"
      };
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "RES_NAME", {
    get: function () {
      return {
        Images: "images",
        Audio: "audio",
        Animations: "animations"
      };
    },
    enumerable: false,
    configurable: true
  });
  _ctor.sub_Pre = "subpackage/";
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Res_Data;