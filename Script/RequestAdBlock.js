/*
 * 名称：RequestAdBlock 脚本去广告
 * 用途：对 2026-12-30 Loon 请求记录中漏过的广告/追踪接口，在 http-request 阶段直接返回空 JSON 响应，
 *       作为域名 REJECT 规则之外的第二层拦截（空响应比断连更不容易触发 App 反复重试）。
 * 更新日期：2026-12-30
 * 依据：Loon 官方文档 Script（旧版语法）http-request 与 Script API（$request / $done）
 * 说明：本脚本存放在公开仓库 zz12300/z，Loon 插件 RequestAdBlock 通过 raw 地址引用拉取。
 */

var AD_HOSTS = [
  "sq.bls.mdt.qq.com",        // 腾讯 QQ 空间广告信标
  "sdkreport.e.qq.com",       // 腾讯优量汇广告 SDK 上报
  "log.snssdk.com",           // 字节跳动日志上报
  "log-lq.snssdk.com",        // 字节跳动日志上报
  "px.ads.linkedin.com",      // LinkedIn 广告像素
  "www.googleadservices.com", // Google 广告点击追踪
  "analytics.tiktok.com",     // TikTok 数据分析追踪
  "analytics-ipv6.tiktokw.us",
  "analytics.twitter.com"     // X 数据分析追踪
];

var url = ($request && $request.url) || "";
var host = "";
var match = url.match(/^https?:\/\/([^\/:?#]+)/i);
if (match) {
  host = match[1].toLowerCase();
}

if (AD_HOSTS.indexOf(host) !== -1) {
  $done({
    response: {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }
  });
} else {
  $done({});
}
