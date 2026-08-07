exports.GameConst = undefined;
exports.GameConst = new function () {
  this.colorMap = {
    1: [[cc.color().fromHEX("#ff0507"), cc.color().fromHEX("#ff6e6e")], [cc.color().fromHEX("#d8d403"), cc.color().fromHEX("#f5f378")], [cc.color().fromHEX("#003cd2"), cc.color().fromHEX("#4074f7")], [cc.color().fromHEX("#01b700"), cc.color().fromHEX("#33e833")], [cc.color().fromHEX("#069eb6"), cc.color().fromHEX("#2cbdd4")], [cc.color().fromHEX("#f6700f"), cc.color().fromHEX("#ff9a28")], [cc.color().fromHEX("#3e006b"), cc.color().fromHEX("#7b31b0")], [cc.color().fromHEX("#a8b4ce"), cc.color().fromHEX("#cfddfc")]],
    2: [[cc.color().fromHEX("#2bd300"), cc.color().fromHEX("#81ff61")], [cc.color().fromHEX("#00a0ff"), cc.color().fromHEX("#8dd4ff")], [cc.color().fromHEX("#ff8b04"), cc.color().fromHEX("#ffac4b")], [cc.color().fromHEX("#eed603"), cc.color().fromHEX("#ffef66")], [cc.color().fromHEX("#7b00ff"), cc.color().fromHEX("#b067ff")], [cc.color().fromHEX("#ff3a8c"), cc.color().fromHEX("#ff7eb4")], [cc.color().fromHEX("#FF81B4"), cc.color().fromHEX("#FFAFD1")]],
    3: [[cc.color().fromHEX("#aedd1f"), cc.color().fromHEX("#e0ff81")], [cc.color().fromHEX("#40c2ff"), cc.color().fromHEX("#a9e4ff")], [cc.color().fromHEX("#43d9b4"), cc.color().fromHEX("#a4eddb")], [cc.color().fromHEX("#f3da00"), cc.color().fromHEX("#ffef66")], [cc.color().fromHEX("#a36dff"), cc.color().fromHEX("#d3b9ff")], [cc.color().fromHEX("#ed6190"), cc.color().fromHEX("#ff92c0")], [cc.color().fromHEX("#FF6AAC"), cc.color().fromHEX("#FFA3CC")]]
  };
  this.BottleWidth = 97;
  this.Half_BottleWidth = .5 * this.BottleWidth;
  this.BottleHeight = 240;
  this.Half_BottleHeight = .5 * this.BottleHeight;
  this.GridHeight = 46;
  this.BottleAngles = [89.5, 78, 66, 54, 42];
  this.WaterMaxY = [0, 46, 92, 138, 184, 230];
  this.b1_points = [cc.v3(-21, 160), cc.v3(-21, 13), cc.v3(-17, 6), cc.v3(-8, 0), cc.v3(8, 0), cc.v3(15, 4), cc.v3(21, 13), cc.v3(21, 160)];
  this.waterSizes = [{
    angle: 0,
    height: 40
  }, {
    angle: 45,
    height: 50
  }, {
    angle: 60,
    height: 70
  }, {
    angle: 75,
    height: 100
  }, {
    angle: 89,
    height: 100
  }];
}();