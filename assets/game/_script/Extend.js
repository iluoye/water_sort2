cc.Node.prototype.uid = "";
cc.Asset.prototype.uid = 0;
cc.ActionInterval.prototype.step = function (t) {
  var e;
  if (!this.paused) {
    if (this._firstTick && !this._goto) {
      this._firstTick = false, this._elapsed = 0;
    } else {
      this._elapsed += t;
    }
    e = this._elapsed / (1.192092896e-7 < this._duration ? this._duration : 1.192092896e-7);
    this.update(0 < (e = e < 1 ? e : 1) ? e : 0);
    if (this._repeatMethod && 1 < this._timesForRepeat && this.isDone()) {
      this._repeatForever || this._timesForRepeat--, this.startWithTarget(this.target), this.step(this._elapsed - this._duration);
    }
  }
};
cc.Tween.prototype.pause = function () {
  this._finalAction && (this._finalAction.paused = true);
};
cc.Tween.prototype.resume = function () {
  this._finalAction && (this._finalAction.paused = false);
};
cc.Tween.prototype.speed = function (t) {
  if (this._finalAction) {
    this._finalAction._speedMethod = true;
    this._finalAction._speed = t;
  }
};
cc.Tween.prototype.duration = function () {
  return this._finalAction && this._finalAction._duration;
};
cc.Tween.prototype.elapsed = function () {
  return this._finalAction && this._finalAction._elapsed;
};