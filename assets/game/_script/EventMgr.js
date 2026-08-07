var exp_EventMgr;
var n;
exports.EventMgr = undefined;
(n = function () {
  if (n._instance) {
    console.error("EventMgr 已实例化");
  } else {
    n._instance = this;
  }
}).prototype.on = function (t, e, o, i) {
  if (t && o) {
    cc.game.on(t, e, o, i);
  } else {
    console.error("事件对象|类型为空===> type = ", t, "target =", o);
  }
};
n.prototype.once = function (t, e, o) {
  if (t && o) {
    cc.game.once(t, e, o);
  } else {
    console.error("事件对象|类型为空===> type = ", t, "target =", o);
  }
};
n.prototype.off = function (t, e, o) {
  if (t && o) {
    cc.game.off(t, e, o);
  } else {
    console.error("事件对象|类型为空===> type = ", t, "target =", o);
  }
};
n.prototype.targetOff = function (t) {
  if (t) {
    cc.game.targetOff(t);
  } else {
    console.error("事件对象===>  target =", t);
  }
};
n.prototype.emit = function (t, e, o, i, n, a) {
  cc.game.emit(t, e, o, i, n, a);
};
exp_EventMgr = n;
exports.EventMgr = exp_EventMgr;