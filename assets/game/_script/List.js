var i;
var n;
var a;
var r;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var ccp_disallowMultiple = cc__decorator.disallowMultiple;
var ccp_menu = cc__decorator.menu;
var ccp_executionOrder = cc__decorator.executionOrder;
var ccp_requireComponent = cc__decorator.requireComponent;
var $9ListItem = require("ListItem");
(r = i = i || {})[r.NODE = 1] = "NODE";
r[r.PREFAB = 2] = "PREFAB";
(function (t) {
  t[t.NORMAL = 1] = "NORMAL";
  t[t.ADHERING = 2] = "ADHERING";
  t[t.PAGE = 3] = "PAGE";
})(n = n || {});
(function (t) {
  t[t.NONE = 0] = "NONE";
  t[t.SINGLE = 1] = "SINGLE";
  t[t.MULT = 2] = "MULT";
})(a = a || {});
var def_List = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.templateType = i.NODE;
    e.tmpNode = null;
    e.tmpPrefab = null;
    e._slideMode = n.NORMAL;
    e.pageDistance = .3;
    e.pageChangeEvent = new cc.Component.EventHandler();
    e._virtual = true;
    e.cyclic = false;
    e.lackCenter = false;
    e.lackSlide = false;
    e._updateRate = 0;
    e.frameByFrameRenderNum = 0;
    e.renderEvent = new cc.Component.EventHandler();
    e.selectedMode = a.NONE;
    e.repeatEventSingle = false;
    e.selectedEvent = new cc.Component.EventHandler();
    e._selectedId = -1;
    e._forceUpdate = false;
    e._updateDone = true;
    e._numItems = 0;
    e._inited = false;
    e._needUpdateWidget = false;
    e._aniDelRuning = false;
    e._doneAfterUpdate = false;
    e.adhering = false;
    e._adheringBarrier = false;
    e.curPageNum = 0;
    return e;
  }
  __extends(_ctor, t);
  Object.defineProperty(_ctor.prototype, "slideMode", {
    get: function () {
      return this._slideMode;
    },
    set: function (t) {
      this._slideMode = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "virtual", {
    get: function () {
      return this._virtual;
    },
    set: function (t) {
      null != t && (this._virtual = t);
      0 != this._numItems && this._onScrolling();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "updateRate", {
    get: function () {
      return this._updateRate;
    },
    set: function (t) {
      0 <= t && t <= 6 && (this._updateRate = t);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "selectedId", {
    get: function () {
      return this._selectedId;
    },
    set: function (t) {
      var e;
      var o;
      var i;
      var n = this;
      switch (n.selectedMode) {
        case a.SINGLE:
          (n.repeatEventSingle || t != n._selectedId) && (e = n.getItemByListId(t), o = undefined, 0 <= n._selectedId ? n._lastSelectedId = n._selectedId : n._lastSelectedId = null, n._selectedId = t, e && ((o = e.getComponent($9ListItem.default)).selected = true), 0 <= n._lastSelectedId && n._lastSelectedId != n._selectedId && (i = n.getItemByListId(n._lastSelectedId)) && (i.getComponent($9ListItem.default).selected = false), n.selectedEvent) && cc.Component.EventHandler.emitEvents([n.selectedEvent], e, t % this._actualNumItems, null == n._lastSelectedId ? null : n._lastSelectedId % this._actualNumItems);
          break;
        case a.MULT:
          if (!(e = n.getItemByListId(t))) {
            return;
          }
          o = e.getComponent($9ListItem.default);
          0 <= n._selectedId && (n._lastSelectedId = n._selectedId);
          n._selectedId = t;
          var r = !o.selected;
          o.selected = r;
          var s = n.multSelected.indexOf(t);
          if (r && s < 0) {
            n.multSelected.push(t);
          } else {
            !r && 0 <= s && n.multSelected.splice(s, 1);
          }
          n.selectedEvent && cc.Component.EventHandler.emitEvents([n.selectedEvent], e, t % this._actualNumItems, null == n._lastSelectedId ? null : n._lastSelectedId % this._actualNumItems, r);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "numItems", {
    get: function () {
      return this._actualNumItems;
    },
    set: function (t) {
      var e = this;
      if (e.checkInited(false)) {
        if (null == t || t < 0) {
          cc.error("numItems set the wrong::", t);
        } else {
          e._actualNumItems = e._numItems = t;
          e._forceUpdate = true;
          if (e._virtual) {
            e._resizeContent();
            e.cyclic && (e._numItems = e._cyclicNum * e._numItems);
            e._onScrolling();
            e.frameByFrameRenderNum || e.slideMode != n.PAGE || (e.curPageNum = e.nearestListId);
          } else {
            if (e.cyclic) {
              e._resizeContent();
              e._numItems = e._cyclicNum * e._numItems;
            }
            var o = e.content.getComponent(cc.Layout);
            o && (o.enabled = true);
            e._delRedundantItem();
            if ((e.firstListId = 0) < e.frameByFrameRenderNum) {
              var i = e.frameByFrameRenderNum > e._numItems ? e._numItems : e.frameByFrameRenderNum;
              for (var a = 0; a < i; a++) {
                e._createOrUpdateItem2(a);
              }
              if (e.frameByFrameRenderNum < e._numItems) {
                e._updateCounter = e.frameByFrameRenderNum;
                e._updateDone = false;
              }
            } else {
              for (a = 0; a < e._numItems; a++) {
                e._createOrUpdateItem2(a);
              }
              e.displayItemNum = e._numItems;
            }
          }
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "scrollView", {
    get: function () {
      return this._scrollView;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onLoad = function () {
    this._init();
  };
  _ctor.prototype.onDestroy = function () {
    var t = this;
    cc.isValid(t._itemTmp) && t._itemTmp.destroy();
    cc.isValid(t.tmpNode) && t.tmpNode.destroy();
    t._pool && t._pool.clear();
  };
  _ctor.prototype.onEnable = function () {
    this._registerEvent();
    this._init();
    if (this._aniDelRuning && (this._aniDelRuning = false, this._aniDelItem && (this._aniDelBeforePos && (this._aniDelItem.position = this._aniDelBeforePos, delete this._aniDelBeforePos), this._aniDelBeforeScale && (this._aniDelItem.scale = this._aniDelBeforeScale, delete this._aniDelBeforeScale), delete this._aniDelItem), this._aniDelCB)) {
      this._aniDelCB();
      delete this._aniDelCB;
    }
  };
  _ctor.prototype.onDisable = function () {
    this._unregisterEvent();
  };
  _ctor.prototype._registerEvent = function () {
    var t = this;
    t.node.on(cc.Node.EventType.TOUCH_START, t._onTouchStart, t, true);
    t.node.on("touch-up", t._onTouchUp, t);
    t.node.on(cc.Node.EventType.TOUCH_CANCEL, t._onTouchCancelled, t, true);
    t.node.on("scroll-began", t._onScrollBegan, t, true);
    t.node.on("scroll-ended", t._onScrollEnded, t, true);
    t.node.on("scrolling", t._onScrolling, t, true);
    t.node.on(cc.Node.EventType.SIZE_CHANGED, t._onSizeChanged, t);
  };
  _ctor.prototype._unregisterEvent = function () {
    var t = this;
    t.node.off(cc.Node.EventType.TOUCH_START, t._onTouchStart, t, true);
    t.node.off("touch-up", t._onTouchUp, t);
    t.node.off(cc.Node.EventType.TOUCH_CANCEL, t._onTouchCancelled, t, true);
    t.node.off("scroll-began", t._onScrollBegan, t, true);
    t.node.off("scroll-ended", t._onScrollEnded, t, true);
    t.node.off("scrolling", t._onScrolling, t, true);
    t.node.off(cc.Node.EventType.SIZE_CHANGED, t._onSizeChanged, t);
  };
  _ctor.prototype._init = function () {
    var t = this;
    if (!t._inited) {
      t._scrollView = t.node.getComponent(cc.ScrollView);
      t.content = t._scrollView.content;
      if (t.content) {
        t._layout = t.content.getComponent(cc.Layout);
        t._align = t._layout.type;
        t._resizeMode = t._layout.resizeMode;
        t._startAxis = t._layout.startAxis;
        t._topGap = t._layout.paddingTop;
        t._rightGap = t._layout.paddingRight;
        t._bottomGap = t._layout.paddingBottom;
        t._leftGap = t._layout.paddingLeft;
        t._columnGap = t._layout.spacingX;
        t._lineGap = t._layout.spacingY;
        t._colLineNum;
        t._verticalDir = t._layout.verticalDirection;
        t._horizontalDir = t._layout.horizontalDirection;
        t.setTemplateItem(cc.instantiate(t.templateType == i.PREFAB ? t.tmpPrefab : t.tmpNode));
        if (!(t._slideMode != n.ADHERING && t._slideMode != n.PAGE)) {
          t._scrollView.inertia = false;
          t._scrollView._onMouseWheel = function () {};
        }
        t.virtual || (t.lackCenter = false);
        t._lastDisplayData = [];
        t.displayData = [];
        t._pool = new cc.NodePool();
        t._forceUpdate = false;
        t._updateCounter = 0;
        t._updateDone = true;
        t.curPageNum = 0;
        if (t.cyclic) {
          t._scrollView._processAutoScrolling = this._processAutoScrolling.bind(t);
          t._scrollView._startBounceBackIfNeeded = function () {
            return false;
          };
        }
        switch (t._align) {
          case cc.Layout.Type.HORIZONTAL:
            switch (t._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                t._alignCalcType = 1;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                t._alignCalcType = 2;
            }
            break;
          case cc.Layout.Type.VERTICAL:
            switch (t._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                t._alignCalcType = 3;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                t._alignCalcType = 4;
            }
            break;
          case cc.Layout.Type.GRID:
            switch (t._startAxis) {
              case cc.Layout.AxisDirection.HORIZONTAL:
                switch (t._verticalDir) {
                  case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                    t._alignCalcType = 3;
                    break;
                  case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                    t._alignCalcType = 4;
                }
                break;
              case cc.Layout.AxisDirection.VERTICAL:
                switch (t._horizontalDir) {
                  case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                    t._alignCalcType = 1;
                    break;
                  case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                    t._alignCalcType = 2;
                }
            }
        }
        t.content.removeAllChildren();
        t._inited = true;
      } else {
        cc.error(t.node.name + "'s cc.ScrollView unset content!");
      }
    }
  };
  _ctor.prototype._processAutoScrolling = function (t) {
    var e;
    this._scrollView._autoScrollAccumulatedTime += +t;
    var o = Math.min(1, this._scrollView._autoScrollAccumulatedTime / this._scrollView._autoScrollTotalTime);
    this._scrollView._autoScrollAttenuate && (o = (e = o - 1) * e * e * e * e + 1);
    var i = this._scrollView._autoScrollStartPosition.add(this._scrollView._autoScrollTargetDelta.mul(o));
    var n = this._scrollView.getScrollEndedEventTiming();
    var a = Math.abs(o - 1) <= n;
    if (Math.abs(o - 1) <= this._scrollView.getScrollEndedEventTiming() && !this._scrollView._isScrollEndedWithThresholdEventFired) {
      this._scrollView._dispatchEvent("scroll-ended-with-threshold");
      this._scrollView._isScrollEndedWithThresholdEventFired = true;
    }
    a && (this._scrollView._autoScrolling = false);
    var r = i.sub(this._scrollView.getContentPosition());
    this._scrollView._moveContent(this._scrollView._clampDelta(r), a);
    this._scrollView._dispatchEvent("scrolling");
    if (!this._scrollView._autoScrolling) {
      this._scrollView._isBouncing = false;
      this._scrollView._scrolling = false;
      this._scrollView._dispatchEvent("scroll-ended");
    }
  };
  _ctor.prototype.setTemplateItem = function (t) {
    if (t) {
      var e;
      var o = this;
      o._itemTmp = t;
      if (o._resizeMode == cc.Layout.ResizeMode.CHILDREN) {
        o._itemSize = o._layout.cellSize;
      } else {
        o._itemSize = cc.size(t.width, t.height);
      }
      t.getComponent($9ListItem.default) || (o.selectedMode = a.NONE);
      (e = t.getComponent(cc.Widget)) && e.enabled && (o._needUpdateWidget = true);
      o.selectedMode == a.MULT && (o.multSelected = []);
      switch (o._align) {
        case cc.Layout.Type.HORIZONTAL:
          o._colLineNum = 1;
          o._sizeType = false;
          break;
        case cc.Layout.Type.VERTICAL:
          o._colLineNum = 1;
          o._sizeType = true;
          break;
        case cc.Layout.Type.GRID:
          switch (o._startAxis) {
            case cc.Layout.AxisDirection.HORIZONTAL:
              var i = o.content.width - o._leftGap - o._rightGap;
              o._colLineNum = Math.floor((i + o._columnGap) / (o._itemSize.width + o._columnGap));
              o._sizeType = true;
              break;
            case cc.Layout.AxisDirection.VERTICAL:
              var n = o.content.height - o._topGap - o._bottomGap;
              o._colLineNum = Math.floor((n + o._lineGap) / (o._itemSize.height + o._lineGap));
              o._sizeType = false;
          }
      }
    }
  };
  _ctor.prototype.checkInited = function (t) {
    undefined === t && (t = true);
    return !!this._inited || (t && cc.error("List initialization not completed!"), false);
  };
  _ctor.prototype._resizeContent = function () {
    var t;
    var e;
    var o;
    var i;
    var n = this;
    switch (n._align) {
      case cc.Layout.Type.HORIZONTAL:
        e = n._customSize ? (t = n._getFixedSize(null), n._leftGap + t.val + n._itemSize.width * (n._numItems - t.count) + n._columnGap * (n._numItems - 1) + n._rightGap) : n._leftGap + n._itemSize.width * n._numItems + n._columnGap * (n._numItems - 1) + n._rightGap;
        break;
      case cc.Layout.Type.VERTICAL:
        e = n._customSize ? (t = n._getFixedSize(null), n._topGap + t.val + n._itemSize.height * (n._numItems - t.count) + n._lineGap * (n._numItems - 1) + n._bottomGap) : n._topGap + n._itemSize.height * n._numItems + n._lineGap * (n._numItems - 1) + n._bottomGap;
        break;
      case cc.Layout.Type.GRID:
        n.lackCenter && (n.lackCenter = false);
        switch (n._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            var a = Math.ceil(n._numItems / n._colLineNum);
            e = n._topGap + n._itemSize.height * a + n._lineGap * (a - 1) + n._bottomGap;
            break;
          case cc.Layout.AxisDirection.VERTICAL:
            var r = Math.ceil(n._numItems / n._colLineNum);
            e = n._leftGap + n._itemSize.width * r + n._columnGap * (r - 1) + n._rightGap;
        }
    }
    var s = n.content.getComponent(cc.Layout);
    s && (s.enabled = false);
    n._allItemSize = e;
    n._allItemSizeNoEdge = n._allItemSize - (n._sizeType ? n._topGap + n._bottomGap : n._leftGap + n._rightGap);
    if (n.cyclic) {
      o = n._sizeType ? n.node.height : n.node.width;
      n._cyclicPos1 = 0;
      o -= n._cyclicPos1;
      n._cyclicNum = Math.ceil(o / n._allItemSizeNoEdge) + 1;
      i = n._sizeType ? n._lineGap : n._columnGap;
      n._cyclicPos2 = n._cyclicPos1 + n._allItemSizeNoEdge + i;
      n._cyclicAllItemSize = n._allItemSize + n._allItemSizeNoEdge * (n._cyclicNum - 1) + i * (n._cyclicNum - 1);
      n._cycilcAllItemSizeNoEdge = n._allItemSizeNoEdge * n._cyclicNum;
      n._cycilcAllItemSizeNoEdge += i * (n._cyclicNum - 1);
    }
    n._lack = !n.cyclic && n._allItemSize < (n._sizeType ? n.node.height : n.node.width);
    var c = n._lack && n.lackCenter || !n.lackSlide ? .1 : 0;
    var l = null;
    (l = n._lack ? (n._sizeType ? n.node.height : n.node.width) - c : n.cyclic ? n._cyclicAllItemSize : n._allItemSize) < 0 && (l = 0);
    if (n._sizeType) {
      n.content.height = l;
    } else {
      n.content.width = l;
    }
  };
  _ctor.prototype._onScrolling = function (t) {
    undefined === t && (t = null);
    null == this.frameCount && (this.frameCount = this._updateRate);
    if (!this._forceUpdate && t && "scroll-ended" != t.type && 0 < this.frameCount) {
      this.frameCount--;
    } else {
      this.frameCount = this._updateRate;
      if (!this._aniDelRuning) {
        if (this.cyclic) {
          var e;
          var o = this.content.getPosition();
          o = this._sizeType ? o.y : o.x;
          var i = this._allItemSizeNoEdge + (this._sizeType ? this._lineGap : this._columnGap);
          e = this._sizeType ? cc.v2(0, i) : cc.v2(i, 0);
          switch (this._alignCalcType) {
            case 1:
              if (o > -this._cyclicPos1) {
                this.content.x = -this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(e));
              } else {
                o < -this._cyclicPos2 && (this.content.x = -this._cyclicPos1, this._scrollView.isAutoScrolling()) && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(e));
              }
              break;
            case 2:
              if (o < this._cyclicPos1) {
                this.content.x = this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(e));
              } else {
                o > this._cyclicPos2 && (this.content.x = this._cyclicPos1, this._scrollView.isAutoScrolling()) && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(e));
              }
              break;
            case 3:
              if (o < this._cyclicPos1) {
                this.content.y = this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(e));
              } else {
                o > this._cyclicPos2 && (this.content.y = this._cyclicPos1, this._scrollView.isAutoScrolling()) && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(e));
              }
              break;
            case 4:
              if (o > -this._cyclicPos1) {
                this.content.y = -this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(e));
              } else {
                o < -this._cyclicPos2 && (this.content.y = -this._cyclicPos1, this._scrollView.isAutoScrolling()) && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(e));
              }
          }
        }
        var n;
        var a;
        var r;
        var s;
        this._calcViewPos();
        if (this._sizeType) {
          n = this.viewTop;
          r = this.viewBottom;
        } else {
          a = this.viewRight;
          s = this.viewLeft;
        }
        if (this._virtual) {
          var c;
          this.displayData = [];
          var l = 0;
          var p = this._numItems - 1;
          if (this._customSize) {
            for (var u = false; l <= p && !u; l++) {
              c = this._calcItemPos(l);
              switch (this._align) {
                case cc.Layout.Type.HORIZONTAL:
                  if (c.right >= s && c.left <= a) {
                    this.displayData.push(c);
                  } else {
                    0 != l && 0 < this.displayData.length && (u = true);
                  }
                  break;
                case cc.Layout.Type.VERTICAL:
                  if (c.bottom <= n && c.top >= r) {
                    this.displayData.push(c);
                  } else {
                    0 != l && 0 < this.displayData.length && (u = true);
                  }
                  break;
                case cc.Layout.Type.GRID:
                  switch (this._startAxis) {
                    case cc.Layout.AxisDirection.HORIZONTAL:
                      if (c.bottom <= n && c.top >= r) {
                        this.displayData.push(c);
                      } else {
                        0 != l && 0 < this.displayData.length && (u = true);
                      }
                      break;
                    case cc.Layout.AxisDirection.VERTICAL:
                      if (c.right >= s && c.left <= a) {
                        this.displayData.push(c);
                      } else {
                        0 != l && 0 < this.displayData.length && (u = true);
                      }
                  }
              }
            }
          } else {
            var h = this._itemSize.width + this._columnGap;
            var d = this._itemSize.height + this._lineGap;
            switch (this._alignCalcType) {
              case 1:
                l = (s - this._leftGap) / h;
                p = (a - this._leftGap) / h;
                break;
              case 2:
                l = (-a - this._rightGap) / h;
                p = (-s - this._rightGap) / h;
                break;
              case 3:
                l = (-n - this._topGap) / d;
                p = (-r - this._topGap) / d;
                break;
              case 4:
                l = (r - this._bottomGap) / d;
                p = (n - this._bottomGap) / d;
            }
            l = Math.floor(l) * this._colLineNum;
            p = Math.ceil(p) * this._colLineNum;
            l < 0 && (l = 0);
            for (--p >= this._numItems && (p = this._numItems - 1); l <= p; l++) {
              this.displayData.push(this._calcItemPos(l));
            }
          }
          this._delRedundantItem();
          if (this.displayData.length <= 0 || !this._numItems) {
            this._lastDisplayData = [];
          } else {
            this.firstListId = this.displayData[0].id;
            this.displayItemNum = this.displayData.length;
            var _ = this._lastDisplayData.length;
            var f = this.displayItemNum != _;
            if (f) {
              0 < this.frameByFrameRenderNum && this._lastDisplayData.sort(function (t, e) {
                return t - e;
              });
              f = this.firstListId != this._lastDisplayData[0] || this.displayData[this.displayItemNum - 1].id != this._lastDisplayData[_ - 1];
            }
            if (this._forceUpdate || f) {
              if (0 < this.frameByFrameRenderNum) {
                if (0 < this._numItems) {
                  if (this._updateDone) {
                    this._updateCounter = 0;
                  } else {
                    this._doneAfterUpdate = true;
                  }
                  this._updateDone = false;
                } else {
                  this._updateCounter = 0;
                  this._updateDone = true;
                }
              } else {
                this._lastDisplayData = [];
                for (var m = 0; m < this.displayItemNum; m++) {
                  this._createOrUpdateItem(this.displayData[m]);
                }
                this._forceUpdate = false;
              }
            }
            this._calcNearestItem();
          }
        }
      }
    }
  };
  _ctor.prototype._calcViewPos = function () {
    var t = this.content.getPosition();
    switch (this._alignCalcType) {
      case 1:
        this.elasticLeft = 0 < t.x ? t.x : 0;
        this.viewLeft = (t.x < 0 ? -t.x : 0) - this.elasticLeft;
        this.viewRight = this.viewLeft + this.node.width;
        this.elasticRight = this.viewRight > this.content.width ? Math.abs(this.viewRight - this.content.width) : 0;
        this.viewRight += this.elasticRight;
        break;
      case 2:
        this.elasticRight = t.x < 0 ? -t.x : 0;
        this.viewRight = (0 < t.x ? -t.x : 0) + this.elasticRight;
        this.viewLeft = this.viewRight - this.node.width;
        this.elasticLeft = this.viewLeft < -this.content.width ? Math.abs(this.viewLeft + this.content.width) : 0;
        this.viewLeft -= this.elasticLeft;
        break;
      case 3:
        this.elasticTop = t.y < 0 ? Math.abs(t.y) : 0;
        this.viewTop = (0 < t.y ? -t.y : 0) + this.elasticTop;
        this.viewBottom = this.viewTop - this.node.height;
        this.elasticBottom = this.viewBottom < -this.content.height ? Math.abs(this.viewBottom + this.content.height) : 0;
        this.viewBottom += this.elasticBottom;
        break;
      case 4:
        this.elasticBottom = 0 < t.y ? Math.abs(t.y) : 0;
        this.viewBottom = (t.y < 0 ? -t.y : 0) - this.elasticBottom;
        this.viewTop = this.viewBottom + this.node.height;
        this.elasticTop = this.viewTop > this.content.height ? Math.abs(this.viewTop - this.content.height) : 0;
        this.viewTop -= this.elasticTop;
    }
  };
  _ctor.prototype._calcItemPos = function (t) {
    var e;
    var o;
    var i;
    var n;
    var a;
    var r;
    var s;
    var c;
    switch (this._align) {
      case cc.Layout.Type.HORIZONTAL:
        switch (this._horizontalDir) {
          case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
            c = this._customSize ? (r = this._getFixedSize(t), s = this._leftGap + (this._itemSize.width + this._columnGap) * (t - r.count) + (r.val + this._columnGap * r.count), 0 < (l = this._customSize[t]) ? l : this._itemSize.width) : (s = this._leftGap + (this._itemSize.width + this._columnGap) * t, this._itemSize.width);
            return {
              id: t,
              left: s = this.lackCenter ? (s -= this._leftGap) + (this.content.width / 2 - this._allItemSizeNoEdge / 2) : s,
              right: i = s + c,
              x: s + this._itemTmp.anchorX * c,
              y: this._itemTmp.y
            };
          case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
            c = this._customSize ? (r = this._getFixedSize(t), i = -this._rightGap - (this._itemSize.width + this._columnGap) * (t - r.count) - (r.val + this._columnGap * r.count), 0 < (l = this._customSize[t]) ? l : this._itemSize.width) : (i = -this._rightGap - (this._itemSize.width + this._columnGap) * t, this._itemSize.width);
            return {
              id: t,
              right: i = this.lackCenter ? (i += this._rightGap) - (this.content.width / 2 - this._allItemSizeNoEdge / 2) : i,
              left: s = i - c,
              x: s + this._itemTmp.anchorX * c,
              y: this._itemTmp.y
            };
        }
        break;
      case cc.Layout.Type.VERTICAL:
        switch (this._verticalDir) {
          case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
            p = this._customSize ? (r = this._getFixedSize(t), e = -this._topGap - (this._itemSize.height + this._lineGap) * (t - r.count) - (r.val + this._lineGap * r.count), 0 < (l = this._customSize[t]) ? l : this._itemSize.height) : (e = -this._topGap - (this._itemSize.height + this._lineGap) * t, this._itemSize.height);
            return {
              id: t,
              top: e = this.lackCenter ? (e += this._topGap) - (this.content.height / 2 - this._allItemSizeNoEdge / 2) : e,
              bottom: o = e - p,
              x: this._itemTmp.x,
              y: o + this._itemTmp.anchorY * p
            };
          case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
            var l;
            var p = this._customSize ? (r = this._getFixedSize(t), o = this._bottomGap + (this._itemSize.height + this._lineGap) * (t - r.count) + (r.val + this._lineGap * r.count), 0 < (l = this._customSize[t]) ? l : this._itemSize.height) : (o = this._bottomGap + (this._itemSize.height + this._lineGap) * t, this._itemSize.height);
            return {
              id: t,
              top: e = (o = this.lackCenter ? (o -= this._bottomGap) + (this.content.height / 2 - this._allItemSizeNoEdge / 2) : o) + p,
              bottom: o,
              x: this._itemTmp.x,
              y: o + this._itemTmp.anchorY * p
            };
        }
      case cc.Layout.Type.GRID:
        var u = Math.floor(t / this._colLineNum);
        switch (this._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                a = (o = (e = -this._topGap - (this._itemSize.height + this._lineGap) * u) - this._itemSize.height) + this._itemTmp.anchorY * this._itemSize.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                e = (o = this._bottomGap + (this._itemSize.height + this._lineGap) * u) + this._itemSize.height;
                a = o + this._itemTmp.anchorY * this._itemSize.height;
            }
            n = this._leftGap + t % this._colLineNum * (this._itemSize.width + this._columnGap);
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                n = (n += this._itemTmp.anchorX * this._itemSize.width) - this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                n = -1 * ((n += (1 - this._itemTmp.anchorX) * this._itemSize.width) - (1 - this.content.anchorX) * this.content.width);
            }
            return {
              id: t,
              top: e,
              bottom: o,
              x: n,
              y: a
            };
          case cc.Layout.AxisDirection.VERTICAL:
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                i = (s = this._leftGap + (this._itemSize.width + this._columnGap) * u) + this._itemSize.width;
                n = s + this._itemTmp.anchorX * this._itemSize.width;
                n -= this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                n = (s = (i = -this._rightGap - (this._itemSize.width + this._columnGap) * u) - this._itemSize.width) + this._itemTmp.anchorX * this._itemSize.width;
                n += (1 - this.content.anchorX) * this.content.width;
            }
            a = -this._topGap - t % this._colLineNum * (this._itemSize.height + this._lineGap);
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                a = (a -= (1 - this._itemTmp.anchorY) * this._itemSize.height) + (1 - this.content.anchorY) * this.content.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                a = -1 * ((a -= this._itemTmp.anchorY * this._itemSize.height) + this.content.anchorY * this.content.height);
            }
            return {
              id: t,
              left: s,
              right: i,
              x: n,
              y: a
            };
        }
    }
  };
  _ctor.prototype._calcExistItemPos = function (t) {
    var e;
    var o = this.getItemByListId(t);
    if (o) {
      return e = {
        id: t,
        x: o.x,
        y: o.y
      }, this._sizeType ? (e.top = o.y + o.height * (1 - o.anchorY), e.bottom = o.y - o.height * o.anchorY) : (e.left = o.x - o.width * o.anchorX, e.right = o.x + o.width * (1 - o.anchorX)), e;
    } else {
      return null;
    }
  };
  _ctor.prototype.getItemPos = function (t) {
    if (this._virtual || this.frameByFrameRenderNum) {
      return this._calcItemPos(t);
    } else {
      return this._calcExistItemPos(t);
    }
  };
  _ctor.prototype._getFixedSize = function (t) {
    if (!this._customSize) {
      return null;
    }
    var e;
    null == t && (t = this._numItems);
    var o = 0;
    var i = 0;
    for (e in this._customSize) {
      if (parseInt(e) < t) {
        o += this._customSize[e];
        i++;
      }
    }
    return {
      val: o,
      count: i
    };
  };
  _ctor.prototype._onScrollBegan = function () {
    if (this._sizeType) {
      this._beganPos = this.viewTop;
    } else {
      this._beganPos = this.viewLeft;
    }
  };
  _ctor.prototype._onScrollEnded = function () {
    var t;
    var e = this;
    e.curScrollIsTouch = false;
    null != e.scrollToListId && (t = e.getItemByListId(e.scrollToListId), e.scrollToListId = null, t) && cc.tween(t).to(.1, {
      scale: 1.06
    }).to(.1, {
      scale: 1
    }).start();
    e._onScrolling();
    if (e._slideMode != n.ADHERING || e.adhering) {
      if (e._slideMode == n.PAGE) {
        if (null != e._beganPos && e.curScrollIsTouch) {
          this._pageAdhere();
        } else {
          e.adhere();
        }
      }
    } else {
      e.adhere();
    }
  };
  _ctor.prototype._onTouchStart = function (t) {
    this.curScrollIsTouch = true;
    if (t.eventPhase !== cc.Event.AT_TARGET || t.target !== this.node) {
      for (var e = t.target; null == e._listId && e.parent;) {
        e = e.parent;
      }
      if (null != e._listId) {
        this._scrollItem = e;
      } else {
        this._scrollItem = t.target;
      }
    }
  };
  _ctor.prototype._onTouchUp = function () {
    var t = this;
    t._scrollPos = null;
    if (t._slideMode == n.ADHERING) {
      this.adhering && (this._adheringBarrier = true);
      t.adhere();
    } else if (t._slideMode == n.PAGE) {
      if (null != t._beganPos) {
        this._pageAdhere();
      } else {
        t.adhere();
      }
    }
    this._scrollItem = null;
  };
  _ctor.prototype._onTouchCancelled = function () {
    var t = this;
    t._scrollPos = null;
    if (t._slideMode == n.ADHERING) {
      t.adhering && (t._adheringBarrier = true);
      t.adhere();
    } else if (t._slideMode == n.PAGE) {
      if (null != t._beganPos) {
        t._pageAdhere();
      } else {
        t.adhere();
      }
    }
    this._scrollItem = null;
  };
  _ctor.prototype._onSizeChanged = function () {
    this.checkInited(false) && this._onScrolling();
  };
  _ctor.prototype._onItemAdaptive = function (t) {
    var e;
    if ((!this._sizeType && t.width != this._itemSize.width || this._sizeType && t.height != this._itemSize.height) && (this._customSize || (this._customSize = {}), e = this._sizeType ? t.height : t.width, this._customSize[t._listId] != e) && (this._customSize[t._listId] = e, this._resizeContent(), this.updateAll(), null != this._scrollToListId)) {
      this._scrollPos = null;
      this.unschedule(this._scrollToSo);
      this.scrollTo(this._scrollToListId, Math.max(0, this._scrollToEndTime - new Date().getTime() / 1e3));
    }
  };
  _ctor.prototype._pageAdhere = function () {
    var t = this;
    if (t.cyclic || !(0 < t.elasticTop || 0 < t.elasticRight || 0 < t.elasticBottom || 0 < t.elasticLeft)) {
      var e;
      e = t._sizeType ? t.viewTop : t.viewLeft;
      var o = (t._sizeType ? t.node.height : t.node.width) * t.pageDistance;
      if (Math.abs(t._beganPos - e) > o) {
        switch (t._alignCalcType) {
          case 1:
          case 4:
            if (t._beganPos > e) {
              t.prePage(.5);
            } else {
              t.nextPage(.5);
            }
            break;
          case 2:
          case 3:
            if (t._beganPos < e) {
              t.prePage(.5);
            } else {
              t.nextPage(.5);
            }
        }
      } else {
        t.elasticTop <= 0 && t.elasticRight <= 0 && t.elasticBottom <= 0 && t.elasticLeft <= 0 && t.adhere();
      }
      t._beganPos = null;
    }
  };
  _ctor.prototype.adhere = function () {
    var t;
    var e = this;
    if (e.checkInited() && !(0 < e.elasticTop || 0 < e.elasticRight || 0 < e.elasticBottom || 0 < e.elasticLeft)) {
      e.adhering = true;
      e._calcNearestItem();
      t = (e._sizeType ? e._topGap : e._leftGap) / (e._sizeType ? e.node.height : e.node.width);
      e.scrollTo(e.nearestListId, .7, t);
    }
  };
  _ctor.prototype.update = function () {
    if (!(this.frameByFrameRenderNum <= 0 || this._updateDone)) {
      if (this._virtual) {
        var t = this._updateCounter + this.frameByFrameRenderNum > this.displayItemNum ? this.displayItemNum : this._updateCounter + this.frameByFrameRenderNum;
        for (var e = this._updateCounter; e < t; e++) {
          var o = this.displayData[e];
          o && this._createOrUpdateItem(o);
        }
        if (this._updateCounter >= this.displayItemNum - 1) {
          if (this._doneAfterUpdate) {
            this._updateCounter = 0;
            this._updateDone = false;
            this._doneAfterUpdate = false;
          } else {
            this._updateDone = true;
            this._delRedundantItem();
            this._forceUpdate = false;
            this._calcNearestItem();
            this.slideMode == n.PAGE && (this.curPageNum = this.nearestListId);
          }
        } else {
          this._updateCounter += this.frameByFrameRenderNum;
        }
      } else if (this._updateCounter < this._numItems) {
        t = this._updateCounter + this.frameByFrameRenderNum > this._numItems ? this._numItems : this._updateCounter + this.frameByFrameRenderNum;
        for (e = this._updateCounter; e < t; e++) {
          this._createOrUpdateItem2(e);
        }
        this._updateCounter += this.frameByFrameRenderNum;
      } else {
        this._updateDone = true;
        this._calcNearestItem();
        this.slideMode == n.PAGE && (this.curPageNum = this.nearestListId);
      }
    }
  };
  _ctor.prototype._createOrUpdateItem = function (t) {
    var e;
    var o;
    var i;
    var n = this.getItemByListId(t.id);
    if (n) {
      this._forceUpdate && this.renderEvent && (n.setPosition(cc.v2(t.x, t.y)), this._resetItemSize(n), this.renderEvent) && cc.Component.EventHandler.emitEvents([this.renderEvent], n, t.id % this._actualNumItems);
    } else {
      n = (e = 0 < this._pool.size()) ? this._pool.get() : cc.instantiate(this._itemTmp);
      if (!(e && cc.isValid(n))) {
        n = cc.instantiate(this._itemTmp), e = false;
      }
      if (n._listId != t.id) {
        n._listId = t.id, n.setContentSize(this._itemSize);
      }
      n.setPosition(cc.v2(t.x, t.y));
      this._resetItemSize(n);
      this.content.addChild(n);
      e && this._needUpdateWidget && (o = n.getComponent(cc.Widget)) && o.updateAlignment();
      n.setSiblingIndex(this.content.childrenCount - 1);
      i = n.getComponent($9ListItem.default);
      if (n.listItem = i) {
        i.listId = t.id, i.list = this, i._registerEvent();
      }
      this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], n, t.id % this._actualNumItems);
    }
    this._resetItemSize(n);
    this._updateListItem(n.listItem);
    this._lastDisplayData.indexOf(t.id) < 0 && this._lastDisplayData.push(t.id);
  };
  _ctor.prototype._createOrUpdateItem2 = function (t) {
    var e;
    var o = this.content.children[t];
    if (o) {
      this._forceUpdate && this.renderEvent && (o._listId = t, e && (e.listId = t), this.renderEvent) && cc.Component.EventHandler.emitEvents([this.renderEvent], o, t % this._actualNumItems);
    } else {
      (o = cc.instantiate(this._itemTmp))._listId = t;
      this.content.addChild(o);
      e = o.getComponent($9ListItem.default);
      if (o.listItem = e) {
        e.listId = t, e.list = this, e._registerEvent();
      }
      this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], o, t % this._actualNumItems);
    }
    this._updateListItem(e);
    this._lastDisplayData.indexOf(t) < 0 && this._lastDisplayData.push(t);
  };
  _ctor.prototype._updateListItem = function (t) {
    if (t && this.selectedMode > a.NONE) {
      var e = t.node;
      switch (this.selectedMode) {
        case a.SINGLE:
          t.selected = this.selectedId == e._listId;
          break;
        case a.MULT:
          t.selected = 0 <= this.multSelected.indexOf(e._listId);
      }
    }
  };
  _ctor.prototype._resetItemSize = function () {};
  _ctor.prototype._updateItemPos = function (t) {
    var e = null;
    e = isNaN(t) ? t : this.getItemByListId(t);
    var o = this.getItemPos(e._listId);
    e.setPosition(o.x, o.y);
  };
  _ctor.prototype.setMultSelected = function (t, e) {
    var o = this;
    if (o.checkInited()) {
      Array.isArray(t) || (t = [t]);
      if (null == e) {
        o.multSelected = t;
      } else {
        var i = undefined;
        var n = undefined;
        if (e) {
          for (var a = t.length - 1; 0 <= a; a--) {
            i = t[a];
            (n = o.multSelected.indexOf(i)) < 0 && o.multSelected.push(i);
          }
        } else {
          for (a = t.length - 1; 0 <= a; a--) {
            i = t[a];
            0 <= (n = o.multSelected.indexOf(i)) && o.multSelected.splice(n, 1);
          }
        }
      }
      o._forceUpdate = true;
      o._onScrolling();
    }
  };
  _ctor.prototype.getMultSelected = function () {
    return this.multSelected;
  };
  _ctor.prototype.hasMultSelected = function (t) {
    return this.multSelected && 0 <= this.multSelected.indexOf(t);
  };
  _ctor.prototype.updateItem = function (t) {
    if (this.checkInited()) {
      var e = 0;
      for (var o = (t = Array.isArray(t) ? t : [t]).length; e < o; e++) {
        var i = t[e];
        var n = this.getItemByListId(i);
        n && cc.Component.EventHandler.emitEvents([this.renderEvent], n, i % this._actualNumItems);
      }
    }
  };
  _ctor.prototype.updateAll = function () {
    this.checkInited() && (this.numItems = this.numItems);
  };
  _ctor.prototype.getItemByListId = function (t) {
    if (this.content) {
      for (var e = this.content.childrenCount - 1; 0 <= e; e--) {
        var o = this.content.children[e];
        if (o._listId == t) {
          return o;
        }
      }
    }
  };
  _ctor.prototype._getOutsideItem = function () {
    var t;
    var e = [];
    for (var o = this.content.childrenCount - 1; 0 <= o; o--) {
      t = this.content.children[o];
      this.displayData.find(function (e) {
        return e.id == t._listId;
      }) || e.push(t);
    }
    return e;
  };
  _ctor.prototype._delRedundantItem = function () {
    if (this._virtual) {
      var t = this._getOutsideItem();
      for (var e = t.length - 1; 0 <= e; e--) {
        var o = t[e];
        if (!this._scrollItem || o._listId != this._scrollItem._listId) {
          o.isCached = true;
          this._pool.put(o);
          for (var i = this._lastDisplayData.length - 1; 0 <= i; i--) {
            if (this._lastDisplayData[i] == o._listId) {
              this._lastDisplayData.splice(i, 1);
              break;
            }
          }
        }
      }
    } else {
      for (; this.content.childrenCount > this._numItems;) {
        this._delSingleItem(this.content.children[this.content.childrenCount - 1]);
      }
    }
  };
  _ctor.prototype._delSingleItem = function (t) {
    t.removeFromParent();
    t.destroy && t.destroy();
  };
  _ctor.prototype.aniDelItem = function (t, e, o) {
    var i;
    var n;
    var r;
    var s;
    var c = this;
    if (c.checkInited() && !c.cyclic && c._virtual) {
      if (e) {
        if (c._aniDelRuning) {
          return console.warn("Please wait for the current deletion to finish!");
        } else {
          return void ((n = c.getItemByListId(t)) ? (i = n.getComponent($9ListItem.default), c._aniDelRuning = true, c._aniDelCB = e, c._aniDelItem = n, c._aniDelBeforePos = n.position, c._aniDelBeforeScale = n.scale, r = c.displayData[c.displayData.length - 1].id, s = i.selected, i.showAni(o, function () {
            var o;
            var i;
            if (null != (o = r < c._numItems - 2 ? r + 1 : o)) {
              i = c._calcItemPos(o);
              c.displayData.push(i);
              if (c._virtual) {
                c._createOrUpdateItem(i);
              } else {
                c._createOrUpdateItem2(o);
              }
            } else {
              c._numItems--;
            }
            if (c.selectedMode == a.SINGLE) {
              if (s) {
                c._selectedId = -1;
              } else {
                0 <= c._selectedId - 1 && c._selectedId--;
              }
            } else if (c.selectedMode == a.MULT && c.multSelected.length) {
              var n = c.multSelected.indexOf(t);
              0 <= n && c.multSelected.splice(n, 1);
              for (var l = c.multSelected.length - 1; 0 <= l; l--) {
                (p = c.multSelected[l]) >= t && c.multSelected[l]--;
              }
            }
            if (c._customSize) {
              var p;
              c._customSize[t] && delete c._customSize[t];
              var u = {};
              for (p in c._customSize) {
                var h = c._customSize[p];
                var d = parseInt(p);
                u[d - (t <= d ? 1 : 0)] = h;
              }
              c._customSize = u;
            }
            l = null != o ? o : r;
            c._aniDelRuning = false;
            e(t);
            c._aniDelCB = null;
          }, true)) : e(t));
        }
      } else {
        return cc.error("CallFunc are not allowed to be NULL, You need to delete the corresponding index in the data array in the CallFunc!");
      }
    } else {
      return cc.error("This function is not allowed to be called!");
    }
  };
  _ctor.prototype.scrollTo = function (t, e, o, i) {
    undefined === e && (e = .5);
    undefined === o && (o = null);
    undefined === i && (i = false);
    var n = this;
    if (n.checkInited(false)) {
      var a;
      var r;
      if (null == e) {
        e = .5;
      } else {
        e < 0 && (e = 0);
      }
      if (t < 0) {
        t = 0;
      } else {
        t >= n._numItems && (t = n._numItems - 1);
      }
      !n._virtual && n._layout && n._layout.enabled && n._layout.updateLayout();
      var s = n.getItemPos(t);
      if (!s) {
        return false;
      }
      switch (n._alignCalcType) {
        case 1:
          a = s.left;
          a -= null != o ? n.node.width * o : n._leftGap;
          s = cc.v2(a, 0);
          break;
        case 2:
          a = s.right - n.node.width;
          a += null != o ? n.node.width * o : n._rightGap;
          s = cc.v2(a + n.content.width, 0);
          break;
        case 3:
          r = s.top;
          r += null != o ? n.node.height * o : n._topGap;
          s = cc.v2(0, -r);
          break;
        case 4:
          r = s.bottom + n.node.height;
          r -= null != o ? n.node.height * o : n._bottomGap;
          s = cc.v2(0, -r + n.content.height);
      }
      var c = n.content.getPosition();
      c = Math.abs(n._sizeType ? c.y : c.x);
      var l = n._sizeType ? s.y : s.x;
      .5 < Math.abs((null != n._scrollPos ? n._scrollPos : c) - l) && (n._scrollView.scrollToOffset(s, e), n._scrollToListId = t, n._scrollToEndTime = new Date().getTime() / 1e3 + e, n._scrollToSo = n.scheduleOnce(function () {
        var e;
        n._adheringBarrier || (n.adhering = n._adheringBarrier = false);
        n._scrollPos = n._scrollToListId = n._scrollToEndTime = n._scrollToSo = null;
        i && (e = n.getItemByListId(t)) && cc.tween(e).to(.1, {
          scale: 1.05
        }).to(.1, {
          scale: 1
        }).start();
      }, e + .1), e <= 0) && n._onScrolling();
    }
  };
  _ctor.prototype._calcNearestItem = function () {
    var t;
    var e;
    var o = this;
    o.nearestListId = null;
    o._virtual && o._calcViewPos();
    var i = o.viewTop;
    var n = o.viewRight;
    var a = o.viewBottom;
    var r = o.viewLeft;
    var s = false;
    for (var c = 0; c < o.content.childrenCount && !s; c += o._colLineNum) {
      if (t = o._virtual ? o.displayData[c] : o._calcExistItemPos(c)) {
        e = o._sizeType ? (t.top + t.bottom) / 2 : (t.left + t.right) / 2;
        switch (o._alignCalcType) {
          case 1:
            if (t.right >= r) {
              o.nearestListId = t.id;
              e < r && (o.nearestListId += o._colLineNum);
              s = true;
            }
            break;
          case 2:
            if (t.left <= n) {
              o.nearestListId = t.id;
              n < e && (o.nearestListId += o._colLineNum);
              s = true;
            }
            break;
          case 3:
            if (t.bottom <= i) {
              o.nearestListId = t.id;
              i < e && (o.nearestListId += o._colLineNum);
              s = true;
            }
            break;
          case 4:
            if (t.top >= a) {
              o.nearestListId = t.id;
              e < a && (o.nearestListId += o._colLineNum);
              s = true;
            }
        }
      }
    }
    if ((t = o._virtual ? o.displayData[o.displayItemNum - 1] : o._calcExistItemPos(o._numItems - 1)) && t.id == o._numItems - 1) {
      e = o._sizeType ? (t.top + t.bottom) / 2 : (t.left + t.right) / 2;
      switch (o._alignCalcType) {
        case 1:
          e < n && (o.nearestListId = t.id);
          break;
        case 2:
          r < e && (o.nearestListId = t.id);
          break;
        case 3:
          a < e && (o.nearestListId = t.id);
          break;
        case 4:
          e < i && (o.nearestListId = t.id);
      }
    }
  };
  _ctor.prototype.prePage = function (t) {
    undefined === t && (t = .5);
    this.checkInited() && this.skipPage(this.curPageNum - 1, t);
  };
  _ctor.prototype.nextPage = function (t) {
    undefined === t && (t = .5);
    this.checkInited() && this.skipPage(this.curPageNum + 1, t);
  };
  _ctor.prototype.skipPage = function (t, e) {
    var o = this;
    if (o.checkInited()) {
      if (o._slideMode != n.PAGE) {
        return cc.error("This function is not allowed to be called, Must SlideMode = PAGE!");
      } else {
        return void (t < 0 || t >= o._numItems || o.curPageNum != t && (o.curPageNum = t, o.pageChangeEvent && cc.Component.EventHandler.emitEvents([o.pageChangeEvent], t), o.scrollTo(t, e)));
      }
    }
  };
  _ctor.prototype.calcCustomSize = function (t) {
    var e = this;
    if (e.checkInited()) {
      if (!e._itemTmp) {
        return cc.error("Unset template item!");
      }
      if (!e.renderEvent) {
        return cc.error("Unset Render-Event!");
      }
      e._customSize = {};
      var o = cc.instantiate(e._itemTmp);
      e.content.addChild(o);
      for (var i = 0; i < t; i++) {
        cc.Component.EventHandler.emitEvents([e.renderEvent], o, i);
        o.height == e._itemSize.height && o.width == e._itemSize.width || (e._customSize[i] = e._sizeType ? o.height : o.width);
      }
      Object.keys(e._customSize).length || (e._customSize = null);
      o.removeFromParent();
      o.destroy && o.destroy();
      return e._customSize;
    }
  };
  __decorate([ccp_property({
    type: cc.Enum(i)
  })], _ctor.prototype, "templateType", undefined);
  __decorate([ccp_property({
    type: cc.Node,
    visible: function () {
      return this.templateType == i.NODE;
    }
  })], _ctor.prototype, "tmpNode", undefined);
  __decorate([ccp_property({
    type: cc.Prefab,
    visible: function () {
      return this.templateType == i.PREFAB;
    }
  })], _ctor.prototype, "tmpPrefab", undefined);
  __decorate([ccp_property()], _ctor.prototype, "_slideMode", undefined);
  __decorate([ccp_property({
    type: cc.Enum(n)
  })], _ctor.prototype, "slideMode", null);
  __decorate([ccp_property({
    type: cc.Float,
    range: [0, 1, .1],
    slide: true,
    visible: function () {
      return this._slideMode == n.PAGE;
    }
  })], _ctor.prototype, "pageDistance", undefined);
  __decorate([ccp_property({
    type: cc.Component.EventHandler,
    visible: function () {
      return this._slideMode == n.PAGE;
    }
  })], _ctor.prototype, "pageChangeEvent", undefined);
  __decorate([ccp_property()], _ctor.prototype, "_virtual", undefined);
  __decorate([ccp_property({
    type: cc.Boolean
  })], _ctor.prototype, "virtual", null);
  __decorate([ccp_property({
    visible: function () {
      var t = this.slideMode == n.NORMAL;
      t || (this.cyclic = false);
      return t;
    }
  })], _ctor.prototype, "cyclic", undefined);
  __decorate([ccp_property({
    visible: function () {
      return this.virtual;
    }
  })], _ctor.prototype, "lackCenter", undefined);
  __decorate([ccp_property({
    visible: function () {
      var t = this.virtual && !this.lackCenter;
      t || (this.lackSlide = false);
      return t;
    }
  })], _ctor.prototype, "lackSlide", undefined);
  __decorate([ccp_property({
    type: cc.Integer
  })], _ctor.prototype, "_updateRate", undefined);
  __decorate([ccp_property({
    type: cc.Integer,
    range: [0, 6, 1],
    slide: true
  })], _ctor.prototype, "updateRate", null);
  __decorate([ccp_property({
    type: cc.Integer,
    range: [0, 12, 1],
    slide: true
  })], _ctor.prototype, "frameByFrameRenderNum", undefined);
  __decorate([ccp_property({
    type: cc.Component.EventHandler
  })], _ctor.prototype, "renderEvent", undefined);
  __decorate([ccp_property({
    type: cc.Enum(a)
  })], _ctor.prototype, "selectedMode", undefined);
  __decorate([ccp_property({
    visible: function () {
      return this.selectedMode == a.SINGLE;
    }
  })], _ctor.prototype, "repeatEventSingle", undefined);
  __decorate([ccp_property({
    type: cc.Component.EventHandler,
    visible: function () {
      return this.selectedMode > a.NONE;
    }
  })], _ctor.prototype, "selectedEvent", undefined);
  __decorate([ccp_property({
    serializable: false
  })], _ctor.prototype, "_numItems", undefined);
  return __decorate([ccp_ccclass, ccp_disallowMultiple(), ccp_menu("自定义组件/List"), ccp_requireComponent(cc.ScrollView), ccp_executionOrder(-5e3)], _ctor);
}(cc.Component);
exports.default = def_List;