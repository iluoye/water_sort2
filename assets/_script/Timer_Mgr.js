Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Timer_Mgr = function () {
  function _ctor() {
    this.Init();
  }
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      this.instance || (this.instance = new e());
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Init = function () {
    this._scheduler = cc.director.getScheduler();
    this._scheduler.enableForTarget(this);
  };
  _ctor.prototype.Start_Timer = function () {};
  _ctor.prototype.Do_Once = function (t, e) {
    this.Schedule(t, 0, 0, e);
  };
  _ctor.prototype.Do_Loop = function (t, e, n, a) {
    this.Schedule(t, e || .01, n || cc.macro.REPEAT_FOREVER, a || 0);
  };
  _ctor.prototype.Schedule = function (t, e, n, a, o) {
    undefined === o && (o = false);
    this._scheduler.schedule(t, this, e, n, a, o);
  };
  _ctor.prototype.Pause = function () {
    this._scheduler.pauseTarget(this);
  };
  _ctor.prototype.Resume = function () {
    this._scheduler.resumeTarget(this);
  };
  _ctor.prototype.Remove = function (t) {
    if (t) {
      console.log("Timer_Mgr  Remove  this", this, t);
      this._scheduler.unschedule(t, this);
    }
  };
  _ctor.prototype.RemoveAll = function () {
    this._scheduler.unscheduleAllForTarget(this);
  };
  _ctor.id = new Date().getTime();
  return e = __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Timer_Mgr;