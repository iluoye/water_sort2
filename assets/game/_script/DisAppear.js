var def_DisAppear;
var n;
var a;
var r;
var s;
n = (a = cc._decorator).ccclass;
a.property;
r = cc.Component;
s = function () {
  return null !== r && r.apply(this, arguments) || this;
};
__extends(s, r);
s.prototype.onDisable = function () {
  console.log("[ 11 ] >", 11);
};
def_DisAppear = __decorate([n], s);
exports.default = def_DisAppear;