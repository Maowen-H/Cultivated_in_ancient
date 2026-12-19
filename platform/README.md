# 多平台能力层

游戏业务只通过 `window.PlatformService` 使用身份、存档、排行榜和激励广告能力。普通浏览器不会直接访问 `wx`、`tap` 或任何广告 SDK。

## 当前状态

- Web：访客身份和 `localStorage` 自动存档已真实实现；排行榜明确显示“尚未连接”。
- TapTap：只有接口占位与安全检测，没有 AppID、排行榜 ID、广告位 ID时不会初始化 SDK。
- 微信：只有接口占位与安全检测，没有 AppID、云环境和广告位 ID时不会调用 `wx` 或云函数。
- Web 模拟排行榜与模拟激励广告仅能在显式的 `development` 配置下启用，生产默认关闭。

`platform-config.example.js` 只列公开配置字段，不会被页面自动加载。未来接入时可建立实际配置文件并在 `platform-service.js` 之前加载；任何 AppSecret、Master Key、云数据库管理密钥都不得进入客户端。

## TapTap 后续配置

1. TapTap 小游戏/H5 对应的公开 AppID 与平台运行环境。
2. 登录能力及后台协议配置。
3. 云存档管理权限；按官方流程使用平台文件系统与 `tap.getCloudSaveManager()`。
4. 排行榜后台创建的 leaderboard ID，以及好友关系隐私声明（如使用好友榜）。
5. 激励视频后台创建的 `adUnitId`。
6. 真机环境中的基础库版本与错误/频控处理。

官方参考：

- <https://developer.taptap.cn/minigameapidoc/quick-start/mcp-guide/mcp-setup/>
- <https://developer.taptap.cn/minigameapidoc/quick-start/mcp-guide/ad-integration-guide/>
- <https://developer.taptap.cn/minigameapidoc/dev/tutorial/open-capabilities/cloud-save-tutorial/>
- <https://developer.taptap.cn/minigameapidoc/dev/tutorial/open-capabilities/leaderboard-tutorial/>
- <https://developer.taptap.cn/minigameapidoc/dev/tutorial/open-capabilities/ad/rewarded-video-ad/>

## 微信后续配置

1. 微信小游戏 AppID；AppSecret 只保存在服务端或云函数环境。
2. `wx.login()` 对应的服务端/云函数登录凭证交换与用户标识方案。
3. 云开发环境 ID、存档集合、访问规则与校验云函数。
4. 服务端验证的排行榜提交接口；好友榜需建立开放数据域与主域通信。
5. 微信公众平台创建的激励视频 `adUnitId`。
6. 真机调试、基础库兼容、隐私说明和网络失败降级。

官方参考：

- <https://developers.weixin.qq.com/minigame/dev/api/open-api/login/wx.login.html>
- <https://developers.weixin.qq.com/minigame/dev/api/ad/wx.createRewardedVideoAd.html>
- <https://developers.weixin.qq.com/minigame/dev/guide/open-ability/open-data.html>

## 广告奖励约束

当前只接受以下 `rewardType`：

- `reroll_initial_stats`
- `refresh_market`
- `emergency_money`
- `retry_event`

`PlatformService.showRewardedAd(rewardType, grantReward)` 只在适配器明确返回 `completed: true` 且提供唯一 `rewardId` 时调用奖励函数；同一 `rewardId` 只会发放一次。当前生产 Web 配置始终返回不可用，不显示虚假广告入口。
