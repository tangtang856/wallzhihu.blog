---
title: "Shadowrocket小火箭订阅规则与分流策略进阶设置"
description: "2026最新Shadowrocket小火箭高级进阶指南。手把手教你配置远程Rule规则集，实现国内直连、海外代理、Apple服务直连、广告拦截及节点自动测速优选。"
keywords: "Shadowrocket规则, 小火箭分流, 苹果小火箭进阶, 梯子订阅规则, 科学上网分流"
h1: "Shadowrocket 订阅与规则分流高级配置教程"
category: "iOS 进阶实战"
date: "2026-11-28"
author: "WallZhihu 评测编辑部"
summary: ""
faqs:

---

<h2>一、理解“全局路由”的三大模式</h2>
      <p>
        打开 Shadowrocket 主界面，正中最重要的选项即为<strong>全局路由</strong>：
      </p>
      <ul>
        <li><strong>配置 (Config) —— 强烈推荐：</strong>根据预设的网址规则智能判断：大陆域名和 IP 直接直连（DIRECT），海外被墙网站走选定节点代理（PROXY），遇到广告域名直接阻断（REJECT）；</li>
        <li><strong>代理 (Proxy)：</strong>强制所有流量（包括打开微信、百度、淘宝）全部走代理节点。会导致访问国内极慢且浪费机场流量；</li>
        <li><strong>直连 (Direct)：</strong>相当于关闭代理，所有流量均直连。</li>
      </ul>

      <h2>二、如何导入第三方优化规则文件</h2>
      <p>
        系统默认规则库更新较慢。我们可以导入社区维护的高效规则（如 ACL4SSR 或 Loyalsoldier 规则）：
      </p>
      <ol>
        <li>在 Shadowrocket 底部导航栏点击 <strong>“配置”</strong>；</li>
        <li>点击右上角 <strong>“+”</strong> 号，输入规则文件的远程 URL；</li>
        <li>下载成功后点击该远程配置文件，选择 <strong>“使用配置”</strong>；</li>
        <li>点击当前生效规则右侧的 <strong>“ⓘ”</strong> 图标，进入规则列表，即可针对特定应用（如 ChatGPT、Netflix）单独指定出口节点。</li>
      </ol>

      <h2>三、配置自动节点健康检查与测速</h2>
      <p>
        在首页节点列表上方，点击“连通性测试”可一键获知当前所有节点的 HTTP 延迟，优先选择绿色低延迟专线节点连接。
      </p>
    </div>
