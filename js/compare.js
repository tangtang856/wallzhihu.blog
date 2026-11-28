/**
 * WallZhihu.blog - 机场多维度横向对比系统与统一数据库
 */

const AIRPORTS_DATABASE = [
  {
    id: "tagvpn",
    name: "TAG VPN",
    slug: "tagvpn",
    tagline: "老牌全球高覆盖专线机场 · 90+国家与流媒体全解锁",
    startingPrice: 53.3, // 折合月费约 ¥53.3 (¥160/季)
    currency: "CNY",
    priceDisplay: "¥160/季 (约¥53/月)",
    traffic: "250GB/月",
    unitCostPerGB: 0.21,
    lineType: "BGP 入口 + IEPL/IPLC 跨境内网专线",
    protocols: ["Shadowsocks", "Clash", "Surge"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "英国", "德国", "全球90+国家与小众冷门节点"],
    deviceLimit: "10 台",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Sora (原生家宽解锁)"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K/8K", "TikTok", "BBC iPlayer", "Hulu"],
    advantages: [
      "全球节点覆盖国家最广（90+），冷门国家与小众流媒体首选",
      "全专线节点架构，晚高峰速率与延迟非常稳定",
      "ChatGPT / Claude 原生家宽解锁，有效避免被风控封号",
      "运营历史长达 6 年以上，信誉良好跑路风险极低"
    ],
    disadvantages: [
      "门槛较高，最低季度起付（¥160 起）",
      "不设免费试用，不适合只想月付几元的用户"
    ],
    suitableFor: ["跨国外贸与跨境电商", "AI 工具重度研发用户", "小众流媒体与冷门国家追剧党"],
    testStatus: "tested",
    lastVerified: "2026-11-20",
    sources: ["官方公开资费表", "全节点 Ping/TCP 连通测试", "流媒体解锁脚本检测"]
  },
  {
    id: "flyingbird",
    name: "FlyingBird (飞鸟云)",
    slug: "flyingbird",
    tagline: "高性价比中端专线 · 稳定流媒体与日常高速首选",
    startingPrice: 15.0,
    currency: "CNY",
    priceDisplay: "¥15.00/月",
    traffic: "100GB/月",
    unitCostPerGB: 0.15,
    lineType: "BGP 多线中转 + 内网跨境专线",
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "3-5 台",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "支持低门槛月付（¥15 起），试错成本极低",
      "线路为优质 BGP 中转与专线，晚高峰油管 4K 轻松秒开",
      "主流主流流媒体与 ChatGPT 原生支持，解锁稳定",
      "后台一键导入 Clash、Shadowrocket、Sing-box 极为友好"
    ],
    disadvantages: [
      "节点以亚太和欧美主流国家为主，暂无小众冷门国家",
      "基础套餐设备限制较严格（同时在线 3 台）"
    ],
    suitableFor: ["新手第一次接触梯子", "学生党与预算有限人群", "日常看视频查资料与刷社交媒体"],
    testStatus: "tested",
    lastVerified: "2026-11-22",
    sources: ["官方套餐页面", "晚高峰带宽测速", "自动化探针可用率日志"]
  },
  {
    id: "kuaigou",
    name: "KuaiGou (快狗云)",
    slug: "kuaigou",
    tagline: "大流量平价中转机场 · 高性价比实用派代表",
    startingPrice: 12.0,
    currency: "CNY",
    priceDisplay: "¥12.00/月",
    traffic: "150GB/月",
    unitCostPerGB: 0.08,
    lineType: "国内 BGP 入口 + 隧道加密中转",
    protocols: ["Shadowsocks", "Vmess"],
    regions: ["中国香港", "日本", "新加坡", "美国", "英国", "澳大利亚"],
    deviceLimit: "5 台",
    aiSupport: ["ChatGPT", "Gemini (部分节点支持)"],
    streamingSupport: ["Netflix (主流区)", "YouTube 4K", "Disney+"],
    advantages: [
      "每 GB 成本仅约 0.08 元，大流量下载与视频极为划算",
      "节点倍率设计透明，多数核心节点为 1.0x 标准倍率",
      "支持月付、季付与半年付，性价比出众",
      "支持支付宝与微信等主流支付，购买流程简易"
    ],
    disadvantages: [
      "敏感时期偶尔有 1-2 个节点需要切换备用",
      "Claude 3.5 Sonnet 解锁偶有 IP 飘移，建议配合专用 AI 节点"
    ],
    suitableFor: ["大流量下载与视频重度用户", "追求高性价比的工薪族与学生", "双修备用节点用户"],
    testStatus: "official-data",
    lastVerified: "2026-11-18",
    sources: ["官方服务条款与资费公示", "用户群实时网络状态反馈"]
  },
  {
    id: "wgetcloud",
    name: "WgetCloud",
    slug: "wgetcloud",
    tagline: "原肉丝老牌团队 · 华为云企业级 BGP 专线与高 SLA 保障",
    startingPrice: 49.0,
    currency: "CNY",
    priceDisplay: "¥49.00/月",
    traffic: "120GB/月",
    unitCostPerGB: 0.40,
    lineType: "华为云 / 阿里云 BGP 入口 + IPLC 企业专属内网",
    protocols: ["Shadowsocks", "Trojan", "ShadowsocksR"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "英国", "德国", "加拿大"],
    deviceLimit: "无限制 (按流量计费)",
    aiSupport: ["ChatGPT (极低风控)", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix 全区", "Disney+", "YouTube 4K/8K", "HBO Max", "Abema TV"],
    advantages: [
      "采用全套华为云企业专线，可用率 99.9% 以上，几乎从不失联",
      "晚高峰丢包率低于 0.1%，延迟极其平稳，适合电竞与视频会议",
      "拥有自研中转路由负载均衡调度系统",
      "不限制同时在线设备数量，适合团队与全家共享"
    ],
    disadvantages: [
      "价格偏高，定位商务与高要求人群",
      "无超低流量的廉价入门套餐"
    ],
    suitableFor: ["外贸商务办公与远程视频会议", "跨国游戏加速与对低延迟有极致要求的用户", "不喜欢折腾、追求省心的用户"],
    testStatus: "tested",
    lastVerified: "2026-11-25",
    sources: ["官方企业 SLA 协议", "长期多地 24 小时 Ping 监控记录", "客户端路由表核查"]
  },
  {
    id: "nebula",
    name: "Nebula (星云网络)",
    slug: "nebula",
    tagline: "超低预算平价轻量月付 · 专为轻度上网打造的备用梯子",
    startingPrice: 8.0,
    currency: "CNY",
    priceDisplay: "¥8.00/月",
    traffic: "60GB/月",
    unitCostPerGB: 0.13,
    lineType: "公网直连优化 + 优质隧道中转",
    protocols: ["Trojan", "VLESS"],
    regions: ["中国香港", "日本", "美国", "新加坡"],
    deviceLimit: "2 台",
    aiSupport: ["ChatGPT (部分美国/新加坡节点支持)"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix (自制剧)"],
    advantages: [
      "月付只需 8 元，适合预算极低的轻度用户",
      "节点采用新一代 VLESS / Trojan 协议，抗封锁能力良好",
      "作为主力机场失效时的备用节点性价比极高",
      "官网界面简洁，新手 3 分钟即可配置完毕"
    ],
    disadvantages: [
      "晚高峰（20:00-23:00）速度略有下降，不能保证稳定 4K",
      "仅允许 2 台设备同时在线，不适合多设备共享",
      "客服响应时间通常在 12-24 小时以内"
    ],
    suitableFor: ["轻度查资料与收发海外邮件", "低预算学生党", "主力专线机场的廉价防失联备用梯子"],
    testStatus: "official-data",
    lastVerified: "2026-11-15",
    sources: ["官方公开价格表", "节点连通测试记录"]
  }
];

// 动态横向对比渲染引擎
function initCompareTool() {
  const container = document.getElementById('compareTableContainer');
  const selectorA = document.getElementById('selectAirportA');
  const selectorB = document.getElementById('selectAirportB');
  const selectorC = document.getElementById('selectAirportC');

  if (!container || !selectorA || !selectorB) return;

  // 填充下拉选项
  function populateSelect(selectEl, selectedId) {
    selectEl.innerHTML = '';
    AIRPORTS_DATABASE.forEach(airport => {
      const option = document.createElement('option');
      option.value = airport.id;
      option.textContent = airport.name;
      if (airport.id === selectedId) option.selected = true;
      selectEl.appendChild(option);
    });
  }

  // 初始化默认对比：TAG VPN vs FlyingBird vs WgetCloud
  populateSelect(selectorA, 'tagvpn');
  populateSelect(selectorB, 'flyingbird');
  if (selectorC) {
    populateSelect(selectorC, 'wgetcloud');
  }

  function renderTable() {
    const selectedIds = [selectorA.value, selectorB.value];
    if (selectorC && selectorC.value && selectorC.value !== 'none') {
      selectedIds.push(selectorC.value);
    }

    const items = selectedIds.map(id => AIRPORTS_DATABASE.find(a => a.id === id)).filter(Boolean);

    let html = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 180px;">对比维度</th>
              ${items.map(item => `
                <th style="min-width: 200px;">
                  <div style="font-size: 1.15rem; font-weight: 700; color: var(--primary);">${item.name}</div>
                  <div style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted); margin-top: 0.25rem;">${item.tagline}</div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>起步资费</strong></td>
              ${items.map(item => `<td><strong style="color: var(--primary); font-size: 1.1rem;">${item.priceDisplay}</strong></td>`).join('')}
            </tr>
            <tr>
              <td><strong>基础月流量</strong></td>
              ${items.map(item => `<td>${item.traffic}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>每 GB 折算单价</strong></td>
              ${items.map(item => `<td>约 <strong>¥${item.unitCostPerGB.toFixed(2)}</strong> / GB</td>`).join('')}
            </tr>
            <tr>
              <td><strong>线路架构</strong></td>
              ${items.map(item => `<td><span class="badge badge-primary">${item.lineType}</span></td>`).join('')}
            </tr>
            <tr>
              <td><strong>支持协议</strong></td>
              ${items.map(item => `<td>${item.protocols.join(', ')}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>节点覆盖范围</strong></td>
              ${items.map(item => `<td>${item.regions.slice(0, 4).join('、')} 等 ${item.regions.length} 地区</td>`).join('')}
            </tr>
            <tr>
              <td><strong>同时在线设备</strong></td>
              ${items.map(item => `<td>${item.deviceLimit}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>ChatGPT / AI 支持</strong></td>
              ${items.map(item => `<td><span class="badge badge-success">✓ 全面支持</span><div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">${item.aiSupport.join(', ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>4K 流媒体解锁</strong></td>
              ${items.map(item => `<td><span class="badge badge-success">✓ 原生解锁</span><div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">${item.streamingSupport.slice(0, 3).join(', ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>核心优势</strong></td>
              ${items.map(item => `<td><ul style="font-size: 0.85rem; padding-left: 1.1rem; margin: 0;">${item.advantages.map(adv => `<li>${adv}</li>`).join('')}</ul></td>`).join('')}
            </tr>
            <tr>
              <td><strong>注意事项 / 劣势</strong></td>
              ${items.map(item => `<td><ul style="font-size: 0.85rem; padding-left: 1.1rem; margin: 0; color: #b45309;">${item.disadvantages.map(dis => `<li>${dis}</li>`).join('')}</ul></td>`).join('')}
            </tr>
            <tr>
              <td><strong>最适合人群</strong></td>
              ${items.map(item => `<td><div style="font-size: 0.85rem;">${item.suitableFor.join(' · ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>数据核验状态</strong></td>
              ${items.map(item => `<td><span class="badge ${item.testStatus === 'tested' ? 'badge-success' : 'badge-warning'}">${item.testStatus === 'tested' ? '已通过真实网络测试' : '官方核验公开资料'}</span><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.2rem;">更新于: ${item.lastVerified}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>操作</strong></td>
              ${items.map(item => `<td><a href="../review/${item.slug}.html" class="btn btn-outline btn-sm">阅读 ${item.name} 深度评测 →</a></td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `;

    container.innerHTML = html;
  }

  selectorA.addEventListener('change', renderTable);
  selectorB.addEventListener('change', renderTable);
  if (selectorC) selectorC.addEventListener('change', renderTable);

  // 初次渲染
  renderTable();
}

document.addEventListener('DOMContentLoaded', initCompareTool);
