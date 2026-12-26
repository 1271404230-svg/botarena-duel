[![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/1271404230-svg/botarena-duel/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/1271404230-svg/botarena-duel/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
Built for the [make.fun BotArena bounty](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b).

# BotArena 竞价竞技场

密封竞价配送订单的双人 bot 对决竞技场：同一种子在任何机器上重放，订单、出价、比分与日志哈希完全一致。

## 打开方式

直接用桌面浏览器打开 `game/index.html` 即可，完全离线、无网络请求、无构建步骤。
也可以运行入口程序生成评审包：

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

它把 `game/`、`screenshots/` 复制到输出目录，并用 vendored 的 make.fun 库写出 `dossier.json`；跑两次字节相同。

## 玩法规则

- 每局 30 单，每单容量 1–5、上限价 8–28；每个 bot 起始 24 容量。
- 有效出价：高于成本（3 点/容量）、不高于上限价、且剩余容量足够。
- 最低有效出价胜，平局固定座位优先；胜者扣容量，得「出价 − 成本」分。
- 同一订单序列换座再打一场，两场总分高者胜。
- 界面大字显示种子与日志哈希，方便核对复现。

## 五个界面

1. **竞技场**：选选手甲/乙与种子，逐单播放、暂停、单步，看容量条与比分实时变化。
2. **回放**：按种子重放整场，逐单解释为什么这一单这样判。
3. **排行榜**：6 个参考 bot 循环赛（胜平负、联赛分、平均分）。
4. **版本对比**：版本 X/Y 对同三位对手、同种子，列出结果不同的差异订单。
5. **开发者**：bot 接口说明，以及对决日志 JSON 的导出/导入与哈希校验。

## Bot 接口

每个 bot 是纯函数 `bid(state) -> 整数出价`（0 = 放弃），禁止随机与时钟：

```js
state = {
  order: { id, cap, capPrice },  // 本单容量与上限价
  ordersLeft,                    // 含本单的剩余订单数
  me:  { cap, score, won },      // 我的剩余容量/得分/胜单
  foe: { cap, score, won },      // 对手同上
  history: [ /* 本半场日志 */ ]
}
```

内置 6 个确定性参考 bot：贪心猎手、价值守望者、节奏大师、末单狙击手、镜像猎手、稳健派。

## 新增 bot

在 `game/index.html` 的 `BOTS` 数组加一项 `{id, name, desc, color, bid}` 即可，
竞技场、回放、排行榜、版本对比会自动收录。

## 截图说明

`screenshots/` 中 4 张图由真实游戏逻辑运行生成对决数据后渲染（本机无可用浏览器内核，
用 Node 运行页面内同一套引擎代码取得真实比分/日志，再光栅化成图），画面数据与页面一致。

## 许可

MIT，见 `LICENSE`。`vendor/makefun-game.ts` 为 make.fun kit 原样文件。
