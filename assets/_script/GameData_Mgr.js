Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Pool_Mgr = require("Pool_Mgr");
var $9My_Data = require("My_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_GameData_Mgr = function () {
  function _ctor() {}
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.init = function () {
    $9Pool_Mgr.default.Instance.init();
  };
  _ctor.prototype.get_Mode_Data = function (t) {
    if (!t) {
      return null;
    }
    var e;
    for (var n = 0; n < $9My_Data.default.Instance._Arr_Mode_Data.length; n++) {
      if ($9My_Data.default.Instance._Arr_Mode_Data[n].id == t) {
        e = $9My_Data.default.Instance._Arr_Mode_Data[n];
        break;
      }
    }
    if (null == e) {
      return null;
    } else {
      return e;
    }
  };
  _ctor.instance = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_GameData_Mgr;