var def_PromiseUtil;
var n;
(n = function () {}).awaitTo = function (t) {
  if (t) {
    return t.then(function (t) {
      return [null, t];
    }).catch(function (t) {
      return [t, null];
    });
  }
  Promise.resolve();
};
n.execute = function (t) {
  return new Promise(function (e, o) {
    if (t && 0 != t.length) {
      Promise.all(t).then(function () {
        e();
      }).catch(function () {
        o();
      });
    } else {
      e();
    }
  });
};
def_PromiseUtil = n;
exports.default = def_PromiseUtil;