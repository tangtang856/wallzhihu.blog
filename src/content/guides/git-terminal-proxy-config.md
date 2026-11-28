---
title: "程序员终端 Git / Curl / Wget 命令行代理设置"
description: "开发者必修课：解决终端命令行速度慢、GitHub仓库clone频繁超时、npm与pip国内镜像失效时的全局代理注入方案。"
keywords: "Git代理, 终端翻墙, 命令行代理, Curl代理, 程序员效率"
h1: "程序员终端 Git / Curl / Wget 命令行代理设置"
category: "开发者"
date: "2026-11-28"
author: "WallZhihu 评测编辑部"
summary: "彻底解决在终端中执行 git clone 几 KB/s 甚至报错 Failed to connect to github.com 的历史顽疾。"
faqs:
  - q: "如何取消 Git 代理设置？"
    a: "运行命令：git config --global --unset http.proxy 即可快速恢复原生直连。"
---

<h2>一、为 Git 单独配置 Socks5 / HTTP 代理</h2>
      <p>打开终端，运行命令：<code>git config --global http.proxy http://127.0.0.1:7897</code> 和 <code>git config --global https.proxy http://127.0.0.1:7897</code>。此时克隆海外开源代码仓库即可跑满带宽。</p>

      <h2>二、配置 PowerShell / Bash 临时环境变量</h2>
      <p>在终端中输入：<code>$env:http_proxy="http://127.0.0.1:7897"; $env:https_proxy="http://127.0.0.1:7897"</code>，当前窗口内的 curl、wget、python pip 即可全部走代理通道。</p>

      <h2>三、最省心解法：开启客户端 Tun 模式</h2>
      <p>如果您不想每次手动配置命令行环境变量，只需在 Clash Verge 中开启【Tun 模式】，整机内核所有命令行工具将自动透明加速。</p>

      <h2>四、常见疑问与故障排查 (FAQ)</h2>

      <div class="faq-item">
        <button class="faq-question">
          <span>如何取消 Git 代理设置？</span>
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">
          运行命令：<code>git config --global --unset http.proxy</code> 即可快速恢复原生直连。
        </div>
      </div>

      <h2>五、相关实用工具与节点推荐</h2>
      <p>完成客户端配置后，您可以搭配高可用节点畅享高速连接：</p>
      <ul>
        <li>查看 14 大主流品牌天梯榜单：<a href="../ranking/overall.html">《2026 全网优质机场节点综合实力排行榜》</a></li>
        <li>挑选高性价比平价套餐：<a href="../recommend/budget.html">《2026 高性价比与平价实用机场推荐》</a></li>
        <li>多品牌实时参数对比：<a href="../compare/index.html">《机场多维横向参数对比工具》</a></li>
      </ul>
    </div>
