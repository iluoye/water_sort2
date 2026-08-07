var i;
var n;
var def_AvatarSprite;
var r;
var s;
var c;
i = require("AvatarAssembler");
n = (r = cc._decorator).ccclass;
r.property;
s = cc.Sprite;
c = function () {
  return null !== s && s.apply(this, arguments) || this;
};
__extends(c, s);
c.prototype._resetAssembler = function () {
  this.setVertsDirty();
  (this._assembler = new i.default()).init(this);
};
def_AvatarSprite = __decorate([n], c);
exports.default = def_AvatarSprite;