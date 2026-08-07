var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_LoadingView = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.bar = null;
    e.versionLabel = null;
    e.progress = 0;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function () {
        this.bar.fillRange = 0;
        cc.game.on("launch_load_progress", this.updateProgress, this);
        this.versionLabel.string = "版本号：v" + window.version;
        return [2];
      });
    });
  };
  _ctor.prototype.onDisable = function () {
    cc.game.off("launch_load_progress", this.updateProgress, this);
  };
  _ctor.prototype.updateProgress = function (t) {
    this.progress = Math.max(t.value, this.progress);
    this.bar.fillRange = this.progress;
  };
  _ctor.prototype.update = function () {
    if (this.progress <= .7) {
      this.updateProgress({
        value: this.progress + .005
      });
    } else {
      this.progress <= .95 && this.updateProgress({
        value: this.progress + .002
      });
    }
  };
  __decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bar", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "versionLabel", undefined);
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_LoadingView;