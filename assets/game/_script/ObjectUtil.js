var def_ObjectUtil;
var n;
(n = function () {}).identifyType = function (t) {
  if (null === t) {
    return "null";
  } else {
    if (undefined === t) {
      return "undefined";
    } else {
      if ("string" == typeof t) {
        return "string";
      } else {
        if ("number" == typeof t) {
          return "number";
        } else {
          if ("boolean" == typeof t) {
            return "boolean";
          } else {
            if (Array.isArray(t)) {
              return "array";
            } else {
              if (t instanceof Date) {
                return "Date";
              } else {
                if (t instanceof RegExp) {
                  return "RegExp";
                } else {
                  if ("function" == typeof t) {
                    return "function";
                  } else {
                    return "object";
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
def_ObjectUtil = n;
exports.default = def_ObjectUtil;