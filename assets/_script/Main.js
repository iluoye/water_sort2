var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Main = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.loadingPre = null;
    e.loading = null;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            window.version = "1.0.1";
            window.test = 0;
            this.loading = cc.instantiate(this.loadingPre);
            this.node.addChild(this.loading);
            cc.game.on("first_view_show", this.onLoadingComplete, this);
            return [4, this.loadGame()];
          case 1:
            t.sent();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.loadGame = function () {
    var t = this;
    return new Promise(function (e) {
      cc.assetManager.loadBundle("game", function () {
        t.node.addComponent("AppStart");
        cc.game.emit("launch_load_progress", {
          value: .5,
          desc: ""
        });
        e();
      });
    });
  };
  _ctor.prototype.onLoadingComplete = function () {
    this.loading.destroy();
  };
  __decorate([ccp_property(cc.Prefab)], _ctor.prototype, "loadingPre", undefined);
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Main;