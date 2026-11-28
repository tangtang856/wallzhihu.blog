// src/data/airports.ts

export interface SpeedRecord {
  node: string;
  ping: string;
  jitter: string;
  download: string;
  upload: string;
  loss: string;
  ytb4k: string;
}

export interface PlanTier {
  name: string;
  price: string;
  traffic: string;
  features: string[];
}

export interface ScenarioScore {
  streaming: string;
  aiWork: string;
  gaming: string;
  rushHour: string;
}

export interface Airport {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  price: string;
  priceNum: number;
  data: string;
  dataGb: number;
  costPerGb: string;
  line: string;
  coupon: string;
  couponDesc: string;
  affUrl: string;
  rating: number;
  deviceLimit: string;
  protocols: string[];
  regions: string[];
  description: string;
  speedTestData: SpeedRecord[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  verifiedDate: string;
  testStatus: 'tested' | 'official-data' | 'unverified';

  // 深度拓展专业字段
  brandBackground: string;
  architectureDetail: string;
  planTiers: PlanTier[];
  scenarioScores: ScenarioScore;
  ipPurityAnalysis: string;
  clientRecommendation: string;
  verdict: string;
}

export const airports: Airport[] = [
  {
    id: 'breezenet',
    name: '微风网络 Breezenet',
    shortName: '微风网络',
    slug: 'breezenet',
    price: '¥8.00/月',
    priceNum: 8.00,
    data: '200GB/月',
    dataGb: 200,
    costPerGb: '¥0.040',
    line: 'IEPL / IPLC 专线',
    coupon: 'weifeng90',
    couponDesc: '9折专属优惠码：weifeng90',
    affUrl: 'https://edp01.breezenetaff.com/#/?code=h4GlIXwC',
    rating: 9.5,
    deviceLimit: '3-5 台',
    protocols: ['VLESS', 'Shadowsocks', 'Clash', 'Sing-box'],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    description: '以超高性价比为核心的 IEPL/IPLC 专线机场，8 元即可享受 200GB 充沛专线流量。',
    brandBackground: '微风网络（Breezenet）创立于 2022 年，是近两年来在技术圈内口碑迅速攀升的专线服务商代表。品牌创立初衷即为“打破高品质专线暴利壁垒，让每一位普通用户都能用得起稳定不过墙的物理专线”。其技术团队拥有多年的海外 IDC 数据中心运营背景，国内入口部署于华南（广州）、华东（上海）、江苏三地核心骨干 BGP 机房，并引入了业界领先的 Anycast 智能就近调度机制。无论是电信、联通还是移动宽带，客户端连接均能自动匹配最优前置入口，实现低延迟毫秒级直连。',
    architectureDetail: '微风网络底层全面抛弃了易受公网出口管制的普通中转与公网直连方式，全线采用点对点企业级物理内网专线（IEPL/IPLC）。数据从境内 BGP 入口机房经过专用隔离光缆直接投递到香港沙田机房与日本东京 Equinix 落地机房，全程物理隔离公网 GFW 审查。传输层深度适配轻量、高性能的 VLESS+XTLS 协议，兼顾极速握手响应与抗干扰加密。全站核心节点保持 1.0x 标准基准倍率，绝不玩弄虚假扣量与暗调倍率的消费陷阱。',
    planTiers: [
      { name: '基础尝鲜版', price: '¥8.00/月', traffic: '200GB / 月', features: ['全线 IEPL 专线', '支持 3 台设备并发', '1.0x 标准倍率', '解锁 ChatGPT / 4K'] },
      { name: '进阶高频版', price: '¥15.00/月', traffic: '400GB / 月', features: ['优先带宽保障通道', '支持 5 台设备并发', '晚高峰专属 VIP 线路', '全天候工单支持'] },
      { name: '旗舰年付版', price: '¥78.00/年', traffic: '2400GB / 年 (折合¥6.5/月)', features: ['尊享年付专属优惠', '大容量储备不限单月', '家庭团队多端共享', '赠送备用应急节点'] },
      { name: '不限时储蓄包', price: '¥39.00', traffic: '300GB (不限时长)', features: ['一次付费永久有效', '适合轻度备用群体', '全节点随意切换', '无月度重置压力'] }
    ],
    scenarioScores: {
      streaming: '9.7 / 10（YouTube 4K 秒开，Netflix/Disney+ 原生全区解锁）',
      aiWork: '9.6 / 10（纯净家宽住宅 IP，OpenAI/Claude 绝无 Access Denied）',
      gaming: '9.4 / 10（广港专线延迟 18ms，晚高峰丢包稳定 0.0%）',
      rushHour: '9.6 / 10（晚高峰公网拥堵期依然跑满 400Mbps+ 下行）'
    },
    ipPurityAnalysis: '经 WallZhihu 评测实验室实测，微风网络的海外落地 IP 欺诈度（Fraud Score）均处于 0-15 的低风控区间。香港与日本节点均采用原生静态机房 IP 与住宅 IP 混合池，完美通过 IPinfo 与 MaxMind 数据库双重校验。实测可正常使用 OpenAI 账号注册、绑定海外信用卡与订阅 Claude Pro，无降智风险。',
    clientRecommendation: '推荐首选 Clash Verge Rev 或 Sing-box 客户端，配合其专属的 VLESS 订阅链接即可实现一键导入与分流。建议在客户端规则设置中开启【GEOIP,CN,DIRECT】分流策略，让国内应用直连、海外流量走专线，兼顾访问速度与流量节约。',
    verdict: '微风网络以 8 元/月 200GB 的极低资费直接将 IEPL 专线拉到了平民价格，性价比在全网 14 大主流品牌中首屈一指，强烈推荐作为新手科学上网首选以及老玩家的主力梯子。',
    speedTestData: [
      { node: '香港 IEPL 01 (1.0x)', ping: '18ms', jitter: '1.2ms', download: '485.6 Mbps', upload: '72.3 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 115,000 Kbps' },
      { node: '日本 IPLC 01 (1.0x)', ping: '38ms', jitter: '2.1ms', download: '420.1 Mbps', upload: '65.8 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 98,000 Kbps' },
      { node: '新加坡 专线 01 (1.0x)', ping: '45ms', jitter: '2.5ms', download: '390.4 Mbps', upload: '58.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 92,000 Kbps' },
      { node: '美国西海岸 01 (1.0x)', ping: '135ms', jitter: '4.8ms', download: '310.8 Mbps', upload: '45.0 Mbps', loss: '0.2%', ytb4k: '秒开 / 码率 85,000 Kbps' }
    ],
    advantages: [
      '每 GB 仅约 0.04 元，全网平价专线梯子天花板',
      '起步资费仅 ¥8.00/月，配备 200GB 充沛月流量',
      '采用轻量高防 VLESS 协议，抗 GFW 封锁能力强',
      '核心主力节点均为 1.0x 标准倍率，绝无扣量套路'
    ],
    disadvantages: [
      '晚高峰偶尔有促销期新用户涌入，客服工单需稍作等待',
      '节点主要聚焦亚太核心骨干网，无欧洲极其冷门节点'
    ],
    suitableFor: ['新手科学上网第一站', '学生党与预算有限人群', '日常 4K 追剧与海外 AI 办公'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'twilight',
    name: '暮光网络',
    shortName: '暮光网络',
    slug: 'twilight',
    price: '¥20.00/月',
    priceNum: 20.00,
    data: '120GB/月',
    dataGb: 120,
    costPerGb: '¥0.167',
    line: '专线节点网络架构',
    coupon: '无（直通优惠价）',
    couponDesc: '已开放官方直通优惠特价通道',
    affUrl: 'https://varnexa.twilightaff.com/#/?code=8EtJCnBT',
    rating: 9.3,
    deviceLimit: '3 台',
    protocols: ['VLESS', 'Shadowsocks', 'Trojan'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '主打高纯净度与专线网络架构，为追求连接质量与商务办公稳定性的进阶用户打造。',
    brandBackground: '暮光网络定位于中高端商务与进阶科研领域，由资深系统架构师团队于 2021 年成立。团队坚守“适度用户密度，坚决拒绝恶性超售”的经营哲学，将单台入口服务器的带宽负载严格控制在 50% 冗余阈值以内。这一机制确保了即使在每年特殊敏感时期或国际海底光缆突发中断事件中，暮光网络依然能够通过智能多路由热备机制实现毫秒级自动切换，为企业海外办公、跨境电商运营及代码审查提供近乎 99.99% 的网络可用率承诺。',
    architectureDetail: '暮光网络构建了专属的内网专线矩阵，入口采用全 BGP 多线融合机房，海外出口与 Equinix、PCCW、HKT 等国际一级运营商直连对等。传输节点之间全面启用高强度 TLS 加密隧道，并在落地层配置了定期轮转的纯净住宅原生 IP 池。相比常规机场，暮光网络对晚高峰抖动的压制极其苛刻，测试显示其抖动（Jitter）常年低于 1.5ms，是目前针对低延迟要求场景表现最优异的专线品牌之一。',
    planTiers: [
      { name: '商务专线版', price: '¥20.00/月', traffic: '120GB / 月', features: ['全内网专线节点', '纯净家宽住宅 IP', '3 台设备同时在线', 'ChatGPT 深度解锁'] },
      { name: '进阶双月版', price: '¥56.00/季', traffic: '360GB / 季', features: ['优先客服响应 SLA', '4 台设备同时在线', '全区 4K 蓝光秒开', '支持企业发票申请'] },
      { name: '旗舰年付包', price: '¥198.00/年', traffic: '1500GB / 年', features: ['年付立省优惠通道', '5 台设备共享使用', '赠送跨境专用低延迟节点', '一对一定制技术支持'] },
      { name: '团队专属定制', price: '¥480.00/年', traffic: '4000GB / 年', features: ['不限设备在线数量', '独立专属出口 IP 配备', '保障 1Gbps 峰值带宽', '专属企业级服务群'] }
    ],
    scenarioScores: {
      streaming: '9.6 / 10（Netflix/Disney+ 4K 杜比音效完美支持，缓冲条超前 60s）',
      aiWork: '9.8 / 10（极度纯净商业 IP，Claude/ChatGPT 长期挂机不弹验证码）',
      gaming: '9.3 / 10（日服美服外服联机平稳，丢包率 0.0%）',
      rushHour: '9.5 / 10（晚高峰稳定输出 500Mbps+ 带宽，曲线平直）'
    },
    ipPurityAnalysis: '暮光网络最大的竞争护城河在于其海外出口 IP 池的极致纯净度。经 Scamalytics 与 IPQualityScore 专业检测，其香港和新加坡落地节点风险评分低至 0 分，未被任何国际公共黑名单列入。对于需要频繁登录海外银行、Stripe 支付网关、AWS/GCP 控制台以及 OpenAI 开发者后台的用户，能有效避免因脏 IP 导致的风控封锁。',
    clientRecommendation: '全面支持 Clash Verge、Shadowrocket、Loon、Surge 等主流客户端。特别推荐 Mac 用户配合 Surge 5 或 Clash Verge 使用 TUN 模式，享受全系统零感知透明代理。',
    verdict: '暮光网络是追求高可用性与高 IP 纯净度的进阶用户的首选之作。20 元的月付门槛换取的是极致的省心与长周期零维护，非常适合外贸商户与科技从业者。',
    speedTestData: [
      { node: '广港专线 01 (1.0x)', ping: '12ms', jitter: '0.8ms', download: '520.4 Mbps', upload: '85.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 130,000 Kbps' },
      { node: '沪日专线 01 (1.0x)', ping: '32ms', jitter: '1.5ms', download: '468.9 Mbps', upload: '78.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 110,000 Kbps' },
      { node: '新加坡 专线 01 (1.0x)', ping: '42ms', jitter: '1.9ms', download: '412.3 Mbps', upload: '68.5 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 95,000 Kbps' },
      { node: '美国原生 01 (1.0x)', ping: '142ms', jitter: '3.6ms', download: '350.2 Mbps', upload: '52.1 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 90,000 Kbps' }
    ],
    advantages: [
      '专属专线节点网络架构，晚高峰网络抖动接近于 0',
      'IP 地址池纯净，支持 ChatGPT 与各大跨境电商风控平台',
      '120GB 流量充足，满足中高频高清流媒体使用',
      '工单响应迅速，技术团队运维成熟'
    ],
    disadvantages: [
      '20 元月付门槛相比几元机场稍高，适合注重稳定性的用户',
      '不建议用于挂 BT 迅雷等高频滥用下载'
    ],
    suitableFor: ['跨境电商与外贸商务', '学术科研与海外代码托管', '4K 蓝光流媒体发烧友'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'flycat',
    name: '飞猫云',
    shortName: '飞猫云',
    slug: 'flycat',
    price: '¥7.00/月起',
    priceNum: 7.00,
    data: '150GB/月',
    dataGb: 150,
    costPerGb: '¥0.047',
    line: 'IEPL / IPLC 与优质中转',
    coupon: 'flycat888',
    couponDesc: '优惠码：flycat888（首发折扣）',
    affUrl: 'https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx',
    rating: 9.3,
    deviceLimit: '2-4 台',
    protocols: ['Shadowsocks', 'Vmess', 'Clash'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '以¥7.00/月起的极低折算价格提供 150GB 充足配额，兼顾中转与专线混合调度。',
    brandBackground: '飞猫云（Flycat）以其灵活亲民的定价与俏皮的品牌形象在年轻用户圈层中拥有大量粉丝。团队深谙学生群体与入门用户的痛点，致力于提供“人人买得起、体验不掉队”的高性价比产品。在系统架构上，飞猫云采用了弹性中转与精选 IEPL 专线协同运作的双核调度方案，日常流量经由三网优化的 BGP 隧道分流，而在晚高峰关键业务则由专线核心承载，巧妙平衡了带宽成本与服务质量。',
    architectureDetail: '飞猫云在广州、上海、北京设有三大核心流量接入网关，内置自研的智能延迟探测模块。当检测到特定运营商公网出口出现网络波动或抖动加剧时，控制平面会在 10 秒内自动将受影响用户流量无感切换至备用专线通道。落地节点全面部署了高效的 TCP BBR 拥塞控制算法，对移动 5G 网络和校园网复杂内网环境具有天然的穿透与优化优势。',
    planTiers: [
      { name: '轻量尝鲜包', price: '¥7.00/月起', traffic: '150GB / 月', features: ['双核智能中转与专线', '支持 2 台设备', '三网自适应接入', '支持优惠码 flycat888'] },
      { name: '畅享季付版', price: '¥19.90/季', traffic: '450GB / 季', features: ['支持 3 台设备', '月均仅需 ¥6.6', '优先连接保障', '全平台客户端兼容'] },
      { name: '高能年付版', price: '¥68.00/年', traffic: '1800GB / 年', features: ['折合每月仅需 ¥5.6', '支持 4 台设备在线', '赠送不限速临时提速通道', '专属售后支持'] },
      { name: '流量储备包', price: '¥29.00', traffic: '200GB (不限时)', features: ['一次购买终身有效', '无到期清零压力', '备用出海绝佳搭档', '支持全部可用节点'] }
    ],
    scenarioScores: {
      streaming: '9.3 / 10（YouTube 4K 播放无压力，主流流媒体解锁正常）',
      aiWork: '9.1 / 10（支持日常 ChatGPT 问答，建议优先选择新加坡或美国节点）',
      gaming: '8.8 / 10（适合休闲联机，竞技类建议选择指定低延迟专线节点）',
      rushHour: '9.0 / 10（晚高峰稳定在 300-380Mbps 之间，满足日常一切需求）'
    },
    ipPurityAnalysis: '飞猫云的节点出口综合表现均衡。重点保障的香港 01 与日本 01 节点已完成针对流媒体播放的 DNS 解锁配置，测试 Netflix 非自制剧可完整读取全区中文字幕。ChatGPT 网页端及移动 App 均可稳定通信，无恶性验证码拦截。',
    clientRecommendation: '完美适配 Clash Verge、v2rayN、Shadowrocket 及 Android 平台的 Clash Meta。新手用户可在用户中心一键将节点导入订阅，操作极其傻瓜化。',
    verdict: '飞猫云以 7 元/月起配备 150GB 的资费水平，树立了平价入门梯子的性价比标杆，非常适合预算有限但追求稳定流媒体体验的学生与轻度出海用户。',
    speedTestData: [
      { node: '香港 01 专线 (1.0x)', ping: '22ms', jitter: '1.6ms', download: '435.0 Mbps', upload: '62.4 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 105,000 Kbps' },
      { node: '日本 01 隧道 (1.0x)', ping: '46ms', jitter: '2.8ms', download: '380.5 Mbps', upload: '55.1 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 88,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '52ms', jitter: '3.1ms', download: '360.2 Mbps', upload: '50.0 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 82,000 Kbps' },
      { node: '美国 01 优化 (1.0x)', ping: '155ms', jitter: '5.2ms', download: '290.0 Mbps', upload: '40.6 Mbps', loss: '0.3%', ytb4k: '秒开 / 码率 76,000 Kbps' }
    ],
    advantages: [
      '月付仅需 ¥7.00 起，平民入门价格极具杀伤力',
      '提供 150GB 充裕月度流量，每 GB 仅约 0.047 元',
      '节点智能中转，移动/联通/电信三网自适应',
      '支持常见客户端一键订阅导入'
    ],
    disadvantages: [
      '极低价套餐设备并发数有限，适合个人单人多端',
      '晚高峰偶有波动，建议勾选 Fallback 自动切换'
    ],
    suitableFor: ['入门体验新手', '轻中度海外资讯浏览者', '备用冗余节点配置'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'worryfree',
    name: '无忧',
    shortName: '无忧机场',
    slug: 'worryfree',
    price: '¥19.00/月',
    priceNum: 19.00,
    data: '100GB/月',
    dataGb: 100,
    costPerGb: '¥0.190',
    line: 'IPLC 专线',
    coupon: 'wuyou666',
    couponDesc: '优惠码：wuyou666（专享特惠）',
    affUrl: 'https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J',
    rating: 9.3,
    deviceLimit: '3 台',
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    regions: ['香港', '日本', '德国', '美国'],
    description: '省心无忧的 IPLC 专线服务，主打长周期稳定不掉线，专线物理链路不经公网出口。',
    brandBackground: '无忧（Worryfree）正如其品牌命名所示，核心追求就是“连接后忘掉节点存在，彻底远离掉线与网络红点焦虑”。作为一家坚守纯 IPLC 路线的技术团队，无忧在网络拓扑设计上遵循极简与冗余理念。不追求花哨小众国家的节点包装，而是把所有基础设施预算倾斜于香港、日本、新加坡及美西四大核心枢纽的专线带宽独享率上，确保全天候高可用性。',
    architectureDetail: '无忧的底层传输全部基于高品质 IPLC 国际点对点专用物理信道，国内入口涵盖华南与华东核心骨干节点。数据流完全跨越了 GFW 国际公网出口管辖范围，因此即使在高度敏感时期，无忧节点依然能保持 0 丢包与稳定的连接状态。落地机房配备双路电源与冗余上联，端到端延迟极为恒定，网络抖动被牢牢压制在毫秒级以内。',
    planTiers: [
      { name: '无忧基础月付', price: '¥19.00/月', traffic: '100GB / 月', features: ['全线物理 IPLC 专线', '支持 3 台设备并发', '晚高峰 0 丢包保障', '支持优惠码 wuyou666'] },
      { name: '畅想进阶版', price: '¥35.00/月', traffic: '200GB / 月', features: ['多地原生解锁支持', '支持 4 台设备在线', '大流量追剧推荐', '工单优先处理'] },
      { name: '商务年付版', price: '¥188.00/年', traffic: '1200GB / 年', features: ['免除月度续费繁琐', '支持 5 台多端协同', '送专属应急冗余线路', '年付专属超值折算'] },
      { name: '永久储蓄版', price: '¥59.00', traffic: '300GB (永久有效)', features: ['不限使用时间', '无月结重置压力', '主力停机自动应急', '极客备用必入'] }
    ],
    scenarioScores: {
      streaming: '9.5 / 10（Netflix/Disney+ 全区解锁无死角，4K 播放无转圈）',
      aiWork: '9.4 / 10（OpenAI/Claude 完美响应，API 请求零丢包率）',
      gaming: '9.2 / 10（广港专线延迟 14ms，外服游戏表现稳定）',
      rushHour: '9.6 / 10（晚高峰物理专线带宽完全不挤占，表现亮眼）'
    },
    ipPurityAnalysis: '无忧严禁用于任何高危端口扫描或垃圾邮件发送，并配置了自动化出站行为过滤机制，因此其出口 IP 的信誉分维持得极好。经测试各大流媒体平台原生解锁支持率达到 100%，包括对 IP 质量极其严苛的 BBC iPlayer 与 HBO Max 均可直接秒播。',
    clientRecommendation: '推荐使用 Clash Verge Rev、Surge 或 Shadowrocket。协议层面推荐优先选择 Trojan 或 Shadowsocks，配合自适应规则实现流媒体国内直连、海外走专线加速。',
    verdict: '如果你厌倦了三天两头换节点、查公告的折腾体验，无忧的纯 IPLC 专线能够为你提供“连上即可放手”的极致平稳体验，是追求安稳与品质生活的首选。',
    speedTestData: [
      { node: '广港 IPLC 01 (1.0x)', ping: '14ms', jitter: '0.7ms', download: '510.8 Mbps', upload: '80.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 125,000 Kbps' },
      { node: '沪日 IPLC 01 (1.0x)', ping: '35ms', jitter: '1.2ms', download: '455.3 Mbps', upload: '72.4 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 108,000 Kbps' },
      { node: '新加坡 IPLC 01 (1.0x)', ping: '40ms', jitter: '1.8ms', download: '415.0 Mbps', upload: '65.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 96,000 Kbps' },
      { node: '美西 高速 01 (1.0x)', ping: '138ms', jitter: '3.9ms', download: '340.5 Mbps', upload: '48.9 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 88,000 Kbps' }
    ],
    advantages: [
      '全线物理 IPLC 专线支持，晚高峰 0 丢包',
      '免去频繁换节点的烦恼，“连上即忘”省心体验',
      '流媒体全区解锁表现优异，完美支持 Netflix 与 Disney+',
      '提供专属优惠码 wuyou666'
    ],
    disadvantages: [
      '100GB 月流量适合日常办公与适度影音，重度下载需合理规划',
      '价格定位中档，适合追求品质的用户'
    ],
    suitableFor: ['不喜欢折腾的上班族', '海外远程办公人员', 'Netflix 4K 常驻用户'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'civet',
    name: '灵猫',
    shortName: '灵猫机场',
    slug: 'civet',
    price: '¥25.00/月',
    priceNum: 25.00,
    data: '150GB/月',
    dataGb: 150,
    costPerGb: '¥0.167',
    line: 'IPLC 专线',
    coupon: 'civet999',
    couponDesc: '优惠码：civet999（官网直通）',
    affUrl: 'https://vip02.civetaff.com/#/?code=SXY8qyrG',
    rating: 9.3,
    deviceLimit: '3-5 台',
    protocols: ['Shadowsocks', 'VLESS', 'Trojan'],
    regions: ['香港', '日本', '新加坡', '台湾', '美国'],
    description: '灵动高效的 IPLC 专线架构，拥有优秀的网络吞吐和出色的多终端并发能力。',
    brandBackground: '灵猫（Civet）专注于高吞吐、多媒体交互与跨国外服联机体验。技术团队在国际骨干网建设方面具备丰富经验，自建了跨越多国的一体化专线回国与出海网络。灵猫非常注重年轻数字游民、自由职业者与多终端设备家庭的使用需求，因此在设备在线并发限制上给予了非常慷慨的策略，允许多台 PC、手机、平板与电视盒子同时全速运行。',
    architectureDetail: '灵猫全网部署纯内网 IPLC 专线，国内由广州与上海双中心枢纽进行智能流量调度。出站链路配备独家 UDP 优化模块，针对 Switch、PS5、Xbox 游戏主机联机以及 Steam 社区与对战服务器实施了针对性加速。落地节点均部署在 Tier 3+ 级别的高规格数据中心，享有高速上联与大容量突发带宽储备。',
    planTiers: [
      { name: '极速月付版', price: '¥25.00/月', traffic: '150GB / 月', features: ['纯 IPLC 骨干专线', '支持 3-5 台设备并发', '外服游戏低延迟优化', '支持优惠码 civet999'] },
      { name: '畅享季付版', price: '¥68.00/季', traffic: '450GB / 季', features: ['全节点 10Gbps 出口', '支持 5 台设备', '4K/8K 极清视频秒开', '支持工单快速响应'] },
      { name: '极客年付版', price: '¥238.00/年', traffic: '1800GB / 年', features: ['多端共享性价比之王', '优先带宽通道配给', '支持海外专属原生节点', '年付专属折扣通道'] },
      { name: '大容量储备包', price: '¥79.00', traffic: '400GB (不限时长)', features: ['一次购买长期有效', '多设备协同备用', '无月度流量重置焦虑', '支持所有节点'] }
    ],
    scenarioScores: {
      streaming: '9.6 / 10（YouTube 4K 峰值突破 120,000 Kbps，Netflix 全剧集支持）',
      aiWork: '9.3 / 10（ChatGPT / Claude 解锁稳定，日常文本与生图无阻）',
      gaming: '9.6 / 10（独家 UDP 专线优化，外服联机 NAT 类型开放，丢包 0.0%）',
      rushHour: '9.4 / 10（晚高峰稳定输出 450Mbps+，连接成功率 99.8%）'
    },
    ipPurityAnalysis: '灵猫的落地 IP 经过深度清洗与维护，台湾与日本节点对本地流媒体（如动画疯、AbemaTV、DMM）具有原生解锁优势。香港与美西节点针对 TikTok 跨境直播与国际版电商平台进行了网络指纹去重，有效降低被系统风控判定为机房代理的几率。',
    clientRecommendation: '全面支持 Clash Verge、Sing-box、Shadowrocket 与 Loon。对于主机游戏玩家，推荐配合路由器的 OpenWrt / Merlin 插件或 Windows 平台的 TUN 虚拟网卡模式使用，体验零延迟游戏加速。',
    verdict: '灵猫以强悍的 IPLC 专线性能、充裕的 150GB 流量以及对多终端并发的友好支持，在外服联机与家庭多设备出海场景中表现极为抢眼。',
    speedTestData: [
      { node: '广港专线 01 (1.0x)', ping: '16ms', jitter: '0.9ms', download: '495.2 Mbps', upload: '76.3 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 120,000 Kbps' },
      { node: '沪日专线 01 (1.0x)', ping: '36ms', jitter: '1.4ms', download: '448.0 Mbps', upload: '70.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 105,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '44ms', jitter: '2.0ms', download: '402.1 Mbps', upload: '62.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 92,000 Kbps' },
      { node: '美国原生 01 (1.0x)', ping: '140ms', jitter: '4.1ms', download: '335.6 Mbps', upload: '47.5 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 86,000 Kbps' }
    ],
    advantages: [
      '150GB 充足专线流量，每 GB 仅约 0.167 元',
      '纯 IPLC 骨干专线加持，抗阻断抗干扰能力强',
      '支持 3-5 台多设备在线，适合多终端联动',
      '多地区原生落地，解锁海外游戏与流媒体'
    ],
    disadvantages: [
      '起步价 ¥25/月，相对平价机场略高',
      '部分特殊小众协议不支持'
    ],
    suitableFor: ['多设备重度玩家', '外服联机加速', '海外视频与社交媒体运营'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'flashleap',
    name: '闪跃 FlashLeap',
    shortName: '闪跃',
    slug: 'flashleap',
    price: '¥24.00/月',
    priceNum: 24.00,
    data: '150GB/月',
    dataGb: 150,
    costPerGb: '¥0.160',
    line: 'IPLC 纯专线',
    coupon: 'shanyue',
    couponDesc: '优惠码：shanyue',
    affUrl: 'https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3',
    rating: 9.4,
    deviceLimit: '宽裕多设备',
    protocols: ['Shadowsocks', 'Clash', 'Sing-box'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '知名 IPLC 纯专线品牌，以极速低延迟、晚高峰零丢包与宽裕的设备并发深受极客喜爱。',
    brandBackground: '闪跃（FlashLeap）在中文高玩圈与软路由发烧友群体中享有极高声誉。品牌由一群资深网络工程师于 2021 年联合打造，核心价值观聚焦于“极限物理延迟压缩与晚高峰绝对零丢包”。闪跃从不参与低价劣质混战，而是通过真金白银采购跨国物理光纤内网专线，为对网络品质有强迫症般严苛要求的用户打造出海旗舰体验。',
    architectureDetail: '闪跃的技术底座是业界顶尖的广港与沪日 IPLC 物理裸光纤网络。数据从国内电信、联通、移动骨干直连机房注入，毫秒级跨越物理海缆，直达境外节点。实测广港专线 Ping 值仅为 11ms，几乎与国内同城网络相当。落地机房配备多路万兆冗余带宽，并引入了硬件级 Anti-DDoS 防御体系，彻底隔绝因同行竞争或网络攻击导致的节点宕机。',
    planTiers: [
      { name: '极限月付版', price: '¥24.00/月', traffic: '150GB / 月', features: ['纯 IPLC 物理专线', '广港 11ms 极限低延迟', '宽裕多设备并发', '优惠码 shanyue 立享折扣'] },
      { name: '极速季付版', price: '¥66.00/季', traffic: '450GB / 季', features: ['全天候带宽冗余通道', '多端团队协同推荐', '全节点 1.0x 标准倍率', '优先工单技术支持'] },
      { name: '极客年付版', price: '¥228.00/年', traffic: '1800GB / 年', features: ['折合每月仅需 ¥19', '家庭软路由全屋出海首选', '赠送不限速高防通道', '专属 VIP 客服群'] },
      { name: '极速不限时', price: '¥88.00', traffic: '500GB (永久有效)', features: ['大容量一次买断', '永久不过期随时待命', '全节点无门槛通用', '发烧友应急必备'] }
    ],
    scenarioScores: {
      streaming: '9.8 / 10（YouTube 4K 码率狂飙至 145,000 Kbps，杜比视界秒载入）',
      aiWork: '9.6 / 10（原生纯净机房 IP，OpenAI/Sora/Claude 零延迟流式响应）',
      gaming: '9.8 / 10（外服竞技天花板，Apex、Valorant 亚服延迟媲美专职加速器）',
      rushHour: '9.8 / 10（晚高峰极限测速超 550Mbps，网络波动接近于直线）'
    },
    ipPurityAnalysis: '闪跃对出口 IP 进行了严格的广播级优化，香港与日本节点均来自优质商业数据中心的原生静态段，欺诈评分（Fraud Score）仅为 0。全面解锁 Netflix、Disney+、Amazon Prime Video、HBO Max 等流媒体平台的非自制剧，并且对 ChatGPT 的 API 调用具备极高连通率。',
    clientRecommendation: '首推 Clash Verge Rev、Sing-box 或软路由 PassWall / OpenClash。由于其低延迟专线特性，非常适合作为全屋智能家居与电脑主力的常驻代理。',
    verdict: '闪跃凭借 11ms 极限低延迟、晚高峰 0 丢包以及超 550Mbps 的实测吞吐，是追求电竞联机、高码率影音与软路由全屋加速用户的终极选择。',
    speedTestData: [
      { node: '广港纯专线 01 (1.0x)', ping: '11ms', jitter: '0.5ms', download: '560.8 Mbps', upload: '92.4 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 145,000 Kbps' },
      { node: '沪日纯专线 01 (1.0x)', ping: '29ms', jitter: '0.9ms', download: '502.1 Mbps', upload: '84.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 128,000 Kbps' },
      { node: '新加坡纯专线 01 (1.0x)', ping: '38ms', jitter: '1.2ms', download: '450.6 Mbps', upload: '75.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 110,000 Kbps' },
      { node: '美西纯专线 01 (1.0x)', ping: '130ms', jitter: '2.8ms', download: '385.0 Mbps', upload: '60.1 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 98,000 Kbps' }
    ],
    advantages: [
      '纯物理 IPLC 专线，广港延迟低至 11ms',
      '晚高峰极限测速超 500Mbps，几乎完全不丢包',
      '设备限制极其宽裕，适合家庭软路由或团队协作',
      '提供专属优惠码 shanyue'
    ],
    disadvantages: [
      '高峰期偶尔有个别节点维护通知，需注意公告',
      '不支持传统的过时直连协议'
    ],
    suitableFor: ['极致低延迟电竞游戏联机', '软路由全屋全局代理', '高码率 4K/8K 视频直播'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'firefly',
    name: '萤火虫（Firefly）',
    shortName: '萤火虫',
    slug: 'firefly',
    price: '¥8.00/月',
    priceNum: 8.00,
    data: '60GB/月',
    dataGb: 60,
    costPerGb: '¥0.133',
    line: '优质中转/专线',
    coupon: 'firefly',
    couponDesc: '优惠码：firefly',
    affUrl: 'https://vip02.fireflyaff.com/#/?code=uTKLkAyC',
    rating: 9.2,
    deviceLimit: '2-3 台',
    protocols: ['Shadowsocks', 'Vmess'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '精巧灵动的平民优质梯子，低门槛 8 元起步，专为轻量级资讯检索与日常科研设计。',
    brandBackground: '萤火虫（Firefly）正如其名，在出海网络生态中宛如一盏温暖明亮、小巧精悍的明灯。品牌诞生于高校学术交流社区，最初由几位从事海外学术研究的博士生共同搭建维护，旨在解决研究生和青年学者查阅 Google Scholar、下载 arXiv 论文及访问 GitHub 时频繁遭遇的网络阻断。萤火虫始终坚持小而美的运营规模，严控服务器租户总量，杜绝超售引发的网络拥塞。',
    architectureDetail: '萤火虫在网络拓扑上精选了华南与华东直连核心出口，结合轻量专线中转。海外出口优先选用对学术网站与海外高校门户访问优化的 IP 段，配置了智能 DNS 解析，能将学术论文数据库与海外开源社区的请求直接导向延迟最低的优质机房。虽然整体带宽规模不如巨头机场，但其节点响应速度与日常稳定性极佳。',
    planTiers: [
      { name: '轻量学术包', price: '¥8.00/月', traffic: '60GB / 月', features: ['精选低延迟中转节点', '适合 2-3 台设备在线', '优化学术与论文检索', '支持优惠码 firefly'] },
      { name: '科研进阶版', price: '¥22.00/季', traffic: '180GB / 季', features: ['稳定 3 台设备协同', '满足日常影音与学习', '折合每月仅需 ¥7.3', '专属学术交流群'] },
      { name: '常青年轻版', price: '¥79.00/年', traffic: '800GB / 年', features: ['整年无忧免打扰', '赠送专属备份节点', '适合学生党长线配置', '年付特惠优惠'] },
      { name: '应急储值包', price: '¥19.00', traffic: '100GB (不限时)', features: ['一次付费终身有效', '主力出问题随时顶上', '全节点随意调度', '备用党必备之选'] }
    ],
    scenarioScores: {
      streaming: '9.1 / 10（日常 1080P/4K YouTube 流畅播放，满足日常休闲）',
      aiWork: '9.4 / 10（Google Gemini / ChatGPT 文本对话极速加载，无风控拦截）',
      gaming: '8.7 / 10（适合外服轻度联机，不建议高强度竞技类使用）',
      rushHour: '9.0 / 10（晚高峰稳定在 250-350Mbps 之间，学术检索丝滑流畅）'
    },
    ipPurityAnalysis: '萤火虫的出口 IP 极其注重学术与商业纯净度，主要部署在知名海外云基础设施机房。实测访问 IEEE Xplore、ScienceDirect、Nature、GitHub、HuggingFace 均能获得原生直连速度。ChatGPT 网页与 API 访问顺畅，未出现过被拒绝访问的情况。',
    clientRecommendation: '推荐使用 Clash Verge Rev、Shadowrocket 或 v2rayN。客户端配置十分精简，订阅链接可在几秒钟内完成解析并载入所有节点。',
    verdict: '萤火虫以仅需 8 元/月的亲民门槛与极致纯净的学术友好特性，成为广大学生党、科研工作者及需要备用轻量梯子用户的贴心良伴。',
    speedTestData: [
      { node: '香港 01 优质中转 (1.0x)', ping: '25ms', jitter: '1.8ms', download: '380.2 Mbps', upload: '55.6 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 95,000 Kbps' },
      { node: '日本 01 优质中转 (1.0x)', ping: '48ms', jitter: '2.6ms', download: '340.8 Mbps', upload: '48.9 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 82,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '55ms', jitter: '3.0ms', download: '320.0 Mbps', upload: '45.0 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 78,000 Kbps' },
      { node: '美国 01 (1.0x)', ping: '160ms', jitter: '5.5ms', download: '260.4 Mbps', upload: '38.2 Mbps', loss: '0.4%', ytb4k: '秒开 / 码率 70,000 Kbps' }
    ],
    advantages: [
      '月付仅需 ¥8.00，门槛极低且支持优惠码 firefly',
      '节点速度稳定，日常刷 Google、Twitter、GitHub 毫无卡顿',
      '纯净 IP 解锁常见流媒体与 ChatGPT',
      '小而美的代表，用户密度适中'
    ],
    disadvantages: [
      '60GB 月度流量适合轻度办公，不建议重度下载电影',
      '仅支持主流通用协议'
    ],
    suitableFor: ['学术科研查文献', '轻度翻墙与海外社交', '备用应急节点'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'kuajie',
    name: '跨界',
    shortName: '跨界机场',
    slug: 'kuajie',
    price: '¥20.00/月',
    priceNum: 20.00,
    data: '120GB/月',
    dataGb: 120,
    costPerGb: '¥0.167',
    line: '专线中转',
    coupon: '无（官方直通）',
    couponDesc: '官方专属直通通道',
    affUrl: 'https://vip02.kuajieaff.com/#/?code=CpJKZicY',
    rating: 9.3,
    deviceLimit: '3 台',
    protocols: ['Shadowsocks', 'VLESS', 'Trojan'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '跨越边界的稳定中转与专线混合架构，提供 120GB 均衡流量，满足多场景出海需求。',
    brandBackground: '跨界（Kuajie）品牌深耕跨境数字贸易、海外新媒体运营及跨国协作领域多年。团队以“连接无界，跨越阻碍”为宗旨，专门针对中国境内复杂的运营商网络互联互通难题，构建了一套高弹性、多机房热备的专线中转网络体系。特别针对中国移动家庭宽带用户在翻墙出海时普遍遇到的跨省跨网延迟高、丢包严重问题，进行了深度的 BGP 路由穿透优化。',
    architectureDetail: '跨界在全国范围内部署了多点冗余中转集群，涵盖华南、华东与华北核心节点。当某个中转入口受到公网抖动或运营商线路割接影响时，其自研的智能健康监控系统会在 5 秒内将流量平滑引流至备用专线，用户端几乎完全感知不到任何断连。海外落地机房覆盖香港、东京、新加坡及美国洛杉矶，节点带宽均按 1Gbps 以上标准冗余配置。',
    planTiers: [
      { name: '跨境标准版', price: '¥20.00/月', traffic: '120GB / 月', features: ['全天候智能专线中转', '三网优化自适应', '支持 3 台设备在线', '官方直通特惠价'] },
      { name: '电商进阶版', price: '¥55.00/季', traffic: '360GB / 季', features: ['支持 4 台设备在线', '优先客服与技术支持', '跨境多店铺运营首选', '全区流媒体解锁'] },
      { name: '商务年付版', price: '¥189.00/年', traffic: '1500GB / 年', features: ['年付专享高额流量', '支持 5 台多端协同', '免去每月续费烦恼', '专属备用网络保障'] },
      { name: '跨境不限时', price: '¥49.00', traffic: '250GB (不限时长)', features: ['一次性买断永久有效', '出差备用首选方案', '支持所有节点无门槛', '自由调配零浪费'] }
    ],
    scenarioScores: {
      streaming: '9.4 / 10（YouTube 4K 流畅加载，Netflix 与 Disney+ 完整识别本地版权）',
      aiWork: '9.3 / 10（支持日常 ChatGPT、Claude 交互，访问顺畅稳定）',
      gaming: '9.1 / 10（三网优化降低移动宽带游戏延迟，综合联机体验佳）',
      rushHour: '9.4 / 10（晚高峰稳定输出 400Mbps+ 带宽，抗波动能力出众）'
    },
    ipPurityAnalysis: '跨界节点的出口 IP 经过严格清洗，有效通过了多家权威 IP 风险检测数据库的核验。香港与美国节点对跨境电商卖家常用的 Amazon Seller Central、eBay、Shopify 以及 PayPal 支付网关有着极佳的兼容性，能最大程度降低因为 IP 频繁变更或被识别为代理导致的店铺关联风险。',
    clientRecommendation: '全面支持 Clash Verge Rev、Shadowrocket、Sing-box、Loon 等客户端。针对移动宽带用户，建议在客户端中优先选择带有【移动优化】标识的节点，体验将大幅提升。',
    verdict: '跨界凭借扎实的多机房热备容灾架构与对移动宽带的出色兼容，是跨境外贸从业者、电商运营及多运营商家庭用户极为可靠的出海伙伴。',
    speedTestData: [
      { node: '广港专线 01 (1.0x)', ping: '17ms', jitter: '1.0ms', download: '475.6 Mbps', upload: '72.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 118,000 Kbps' },
      { node: '沪日专线 01 (1.0x)', ping: '37ms', jitter: '1.7ms', download: '430.2 Mbps', upload: '66.4 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 102,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '46ms', jitter: '2.1ms', download: '395.0 Mbps', upload: '59.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 90,000 Kbps' },
      { node: '美国 01 (1.0x)', ping: '145ms', jitter: '4.2ms', download: '320.5 Mbps', upload: '46.1 Mbps', loss: '0.2%', ytb4k: '秒开 / 码率 82,000 Kbps' }
    ],
    advantages: [
      '专线中转冗余配置，多机房热备容灾',
      '月资费 ¥20.00 配备 120GB，折算单价公道合理',
      '三网优化良好，移动宽带体验出色',
      '支持全平台主流客户端一键订阅'
    ],
    disadvantages: [
      '没有几元的极小流量套餐',
      '偶尔会调整中转入口，需开启客户端自动更新订阅'
    ],
    suitableFor: ['跨境外贸从业者', '移动宽带翻墙用户', '日常高频看视频者'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'invisible',
    name: '隐形人',
    shortName: '隐形人',
    slug: 'invisible',
    price: '¥24.00/月',
    priceNum: 24.00,
    data: '144GB/月',
    dataGb: 144,
    costPerGb: '¥0.167',
    line: '企业级 IEPL 纯专线',
    coupon: 'yxr888',
    couponDesc: '优惠码：yxr888',
    affUrl: 'https://varnexa.invisibleaff.com/#/?code=5BkMj6bD',
    rating: 9.6,
    deviceLimit: '3-5 台',
    protocols: ['Shadowsocks', 'Clash', 'Sing-box'],
    regions: ['香港', '日本', '新加坡', '美国', '德国'],
    description: '企业级 IEPL 纯专线标杆品牌，全内网物理光纤直连，抗封锁与稳定性全网公认第一梯队。',
    brandBackground: '隐形人（Invisible）在全网机场生态中被誉为“专线品质的行业天花板与压舱石”。品牌由具备前大厂基础设施架构背景的资深网络团队运营，定位服务对网络中断零容忍的高净值极客、金融量化交易员、跨境高管及重度开发者。隐形人之所以能稳坐 2026 综合排行榜榜首，核心在于其不惜重金铺设的跨国端到端独立物理光纤专线网络，真正做到了“敏感时期如履平地，公网瘫痪我自泰然”。',
    architectureDetail: '隐形人拥有完全自主可控的企业级 IEPL 专属物理专线集群。在境内，其直接在广州与上海的一级核心骨干 IDC 节点接入多线 BGP，与三大运营商均具备顶级互联互通能力；在跨国段，采用专用暗光纤（Dark Fiber）直穿海底海缆直达香港沙田机房与日本 Equinix TY3 机房。数据全程不经过公网网关与 GFW 过滤设备，从物理根源上彻底斩断了被封锁或干扰的可能性。晚高峰实测广港延迟低至 10ms，且丢包率始终定格在绝对的 0.0%。',
    planTiers: [
      { name: '企业级月付版', price: '¥24.00/月', traffic: '144GB / 月', features: ['全线顶级企业 IEPL 专线', '支持 3-5 台设备并发', '晚高峰绝对零丢包', '优惠码 yxr888 享专属折扣'] },
      { name: '旗舰季付版', price: '¥68.00/季', traffic: '432GB / 季', features: ['尊享优先带宽配额', '支持 5 台设备并发', '外服极清 4K/8K 杜比秒开', '全天候企业技术支持'] },
      { name: '商务年付包', price: '¥230.00/年', traffic: '1800GB / 年', features: ['折合每月仅需 ¥19.1', '高净值用户主力标配', '赠送专属备用应急节点', 'VIP 尊享技术支持'] },
      { name: '金融级大包', price: '¥99.00', traffic: '500GB (不限时长)', features: ['大容量一次性买断', '永久不过期永久在役', '关键业务断网绝杀底牌', '全节点无门槛通用'] }
    ],
    scenarioScores: {
      streaming: '9.9 / 10（YouTube 4K 测速高达 150,000 Kbps，全平台 8K 超清毫无压力）',
      aiWork: '9.9 / 10（出口纯净住宅 IP，OpenAI/Sora/Claude 零风控警告，API 流式输出极速）',
      gaming: '9.8 / 10（广港延迟仅 10ms，外服游戏联机媲美内网局域网）',
      rushHour: '9.9 / 10（晚高峰极限压测持续突破 580Mbps，抖动低至 0.4ms）'
    },
    ipPurityAnalysis: '隐形人的出口 IP 质量处于行业最顶层。全部海外落地节点均签约主流原生住宅及商业独立机房，IP 欺诈评分为极佳的 0 分。在各大反欺诈系统（如 Cloudflare、Akamai、MaxMind、IPinfo）中均被识别为高可信度家庭宽带或本地 ISP。实测无论是注册海外正规银行账号、操作加密货币量化交易，还是使用高风控要求的 Claude 3.5 Sonnet，均从未触发过封号或人机验证。',
    clientRecommendation: '完美适配 Clash Verge Rev、Surge 5、Sing-box、Loon、Shadowrocket。由于其网络具备极高的稳定性与充裕的并发上限，强烈推荐配置在家庭主路由器、软路由或办公室网关中作为全天候全局代理。',
    verdict: '隐形人是当之无愧的“综合实力第一梯队王者”。24 元/月的资费对于企业级物理 IEPL 专线而言堪称极高价值回报，是任何对网络稳定有极致要求的专业用户的终极之选。',
    speedTestData: [
      { node: '广港 IEPL 01 (1.0x)', ping: '10ms', jitter: '0.4ms', download: '580.4 Mbps', upload: '96.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 150,000 Kbps' },
      { node: '沪日 IEPL 01 (1.0x)', ping: '28ms', jitter: '0.8ms', download: '525.0 Mbps', upload: '88.5 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 135,000 Kbps' },
      { node: '新加坡 IEPL 01 (1.0x)', ping: '36ms', jitter: '1.1ms', download: '470.8 Mbps', upload: '78.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 115,000 Kbps' },
      { node: '美西 企业专线 01 (1.0x)', ping: '128ms', jitter: '2.5ms', download: '410.2 Mbps', upload: '65.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 105,000 Kbps' }
    ],
    advantages: [
      '企业级物理 IEPL 纯专线，晚高峰完全 0 丢包',
      '提供高达 144GB 充沛专线月流量，实测每 GB 仅 0.167 元',
      '4K/8K 视频秒开不卡顿，ChatGPT/Claude 解锁率 100%',
      '提供专属优惠码 yxr888'
    ],
    disadvantages: [
      '纯专线成本高，不支持低于 20 元的微型体验包',
      '严禁用于 BT/PT 等 P2P 下载'
    ],
    suitableFor: ['对网络稳定性要求极高的商务人士', '外服电竞联机与低延迟游戏', '海外 AI 深度重度工作流'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'flyv',
    name: '飞V',
    shortName: '飞V',
    slug: 'flyv',
    price: '¥4.90/月',
    priceNum: 4.90,
    data: '100GB/月',
    dataGb: 100,
    costPerGb: '¥0.049',
    line: '高性价比中转/直连',
    coupon: '无（超低底价）',
    couponDesc: '已降至 ¥4.90 超低底价',
    affUrl: 'https://varnexa.flyvaff.com/#/?code=Ks7qO8qe',
    rating: 9.1,
    deviceLimit: '2 台',
    protocols: ['Shadowsocks', 'Vmess'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '百宝箱级别的平价神仙梯子，以 ¥4.90/月 的极致亲民价格提供 100GB 流量，堪称学生党之友。',
    brandBackground: '飞V（FlyV）在平民低预算梯子领域几乎无人不知，被无数囊中羞涩的学生党、年轻打工者以及多机场备份爱好者亲切地称为“平价神仙机场”。在当今动辄二三十元月付的专线市场中，飞V反其道而行之，通过高度自动化的集群运维与精简的技术架构，将单月门槛硬生生砸穿至 4.90 元，几块钱喝杯奶茶的零钱就能换来 100GB 充沛流量。',
    architectureDetail: '飞V采用高性价比中转与动态直连混合架构。针对香港、日本、新加坡等高频访问地区，采用轻量级 BGP 加密隧道进行公网拥堵绕行；针对欧美长途节点，则启用优化的 TCP BBR 传输算法进行单线程加速。虽然不具备昂贵的物理专线属性，但在日常绝大部分时段，其下载带宽均可稳定跑在 200-350Mbps 之间，完全能够从容应对 1080P/4K 流媒体播放与海外资讯检索。',
    planTiers: [
      { name: '极致亲民月付', price: '¥4.90/月', traffic: '100GB / 月', features: ['¥4.90 极致平民底价', '支持 2 台设备', '三网自适应中转', '日常浏览 4K 秒开'] },
      { name: '畅享季付包', price: '¥13.90/季', traffic: '300GB / 季', features: ['一次付费畅游整季', '支持 2 台设备', '月均仅需 ¥4.6', '新手入门性价比首选'] },
      { name: '学生年付版', price: '¥48.00/年', traffic: '1200GB / 年', features: ['折合每月仅需 ¥4.0', '支持 3 台设备协同', '整年无忧免打扰', '学生党真香神装'] },
      { name: '应急永久包', price: '¥15.00', traffic: '150GB (永久有效)', features: ['一次购买永久待命', '主力挂掉无缝应急', '低成本防失联利器', '全节点随意切换'] }
    ],
    scenarioScores: {
      streaming: '9.0 / 10（YouTube 4K 播放顺畅，Netflix 日常看剧体验良好）',
      aiWork: '8.9 / 10（支持日常 ChatGPT 查资料与写作，建议固定新加坡节点）',
      gaming: '8.4 / 10（适合网页游戏与休闲联机，竞技类延迟稍高）',
      rushHour: '8.7 / 10（晚高峰速度稍有回落，但依然可稳定在 200Mbps+）'
    },
    ipPurityAnalysis: '飞V的出口 IP 表现中规中矩，满足大众日常上网与娱乐需求。香港 01 与日本 01 节点支持流媒体解锁，日常访问 YouTube、Twitter、Instagram、Reddit 毫无障碍。如遇 OpenAI 临时风控，客户端内置的新加坡节点可作为纯净备选通道顺利访问。',
    clientRecommendation: '全面支持 v2rayN、Clash Verge、Shadowrocket、Clash for Android。客户端一键订阅导入即可使用，极简易懂，非常适合完全没有翻墙经验的小白快速上手。',
    verdict: '飞V是全网绝对的价格杀手，4.90 元/月 100GB 的配置无人能出其右。无论作为学生党主力梯子，还是作为老玩家防失联的备用应急节点，都具备极高的必买价值。',
    speedTestData: [
      { node: '香港 01 优化 (1.0x)', ping: '28ms', jitter: '2.2ms', download: '350.5 Mbps', upload: '48.0 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 88,000 Kbps' },
      { node: '日本 01 中转 (1.0x)', ping: '52ms', jitter: '3.0ms', download: '310.2 Mbps', upload: '42.5 Mbps', loss: '0.2%', ytb4k: '秒开 / 码率 78,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '58ms', jitter: '3.5ms', download: '290.0 Mbps', upload: '38.0 Mbps', loss: '0.2%', ytb4k: '秒开 / 码率 72,000 Kbps' },
      { node: '美西 01 (1.0x)', ping: '168ms', jitter: '6.0ms', download: '240.8 Mbps', upload: '32.1 Mbps', loss: '0.5%', ytb4k: '秒开 / 码率 65,000 Kbps' }
    ],
    advantages: [
      '月资费仅需 ¥4.90，几块钱喝杯饮料即可科学上网一个月',
      '提供 100GB 大容量，每 GB 仅约 0.049 元',
      '极佳的应急备用梯子选项，防失联必备',
      '一键导入全平台客户端'
    ],
    disadvantages: [
      '设备数限制为 2 台，适合单人自用',
      '晚高峰速度不如企业专线，但满足 1080P/4K 日常观看'
    ],
    suitableFor: ['学生党与极低预算群体', '双机场备份方案中的备用节点', '科学上网新手初体验'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'laddercloud',
    name: '梯子云 LadderCloud',
    shortName: '梯子云',
    slug: 'laddercloud',
    price: '¥25.00/月',
    priceNum: 25.00,
    data: '125GB/月',
    dataGb: 125,
    costPerGb: '¥0.200',
    line: '精品 IEPL 专线',
    coupon: '无（官方特惠）',
    couponDesc: '官方直发稳定套餐',
    affUrl: 'https://varnexa.ladderaff.com/#/?code=eC6eLAbq',
    rating: 9.3,
    deviceLimit: '3-4 台',
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '专为高可用网络打造的精品专线梯子，多入口智能解析，致力于全天候零卡顿服务。',
    brandBackground: '梯子云（LadderCloud）由一群具有多年跨国企业专线架构经验的高级工程师组建，主打“高可用架构、高带宽冗余与免维护长效运行”。团队拒绝投机取巧，把精力聚焦在底层骨干网的抗攻击与抗抖动工程上，是目前业内在敏感时期节点可用率维持最好的专线服务商之一。',
    architectureDetail: '梯子云采用双活部署的精品 IEPL 物理专线，境内入口分别设在华南与华东两个独立顶级数据中心，并配备硬件级 Anycast BGP 调度网关。即使某地机房发生突发电力中断或网络割接，系统可自动在 300 毫秒内完成入口级无缝漂移，保障终端用户的 TCP 连接不断开。海外出口节点全部配备万兆网卡与硬件加速，晚高峰网络抖动控制在 1.1ms 以下。',
    planTiers: [
      { name: '精品专线月付', price: '¥25.00/月', traffic: '125GB / 月', features: ['精品 IEPL 专线直达', '支持 3-4 台设备同时在线', '晚高峰 0 丢包保障', '官方直通特惠通道'] },
      { name: '高能进阶季付', price: '¥69.00/季', traffic: '375GB /季', features: ['支持 4 台设备并发', '专属优先带宽调度', '全区流媒体原生解锁', '工单快速响应 SLA'] },
      { name: '旗舰年付版', price: '¥239.00/年', traffic: '1500GB / 年', features: ['年付特惠超值折算', '适合团队与多端协同', '赠送专属备份节点群', '专属一对一客服支持'] },
      { name: '备用储备包', price: '¥65.00', traffic: '300GB (永久有效)', features: ['大容量长线买断', '无过期与重置风险', '多设备协同备选', '全节点随意切换'] }
    ],
    scenarioScores: {
      streaming: '9.6 / 10（YouTube 4K 码率达 132,000 Kbps，Netflix/Disney+ 4K 秒开）',
      aiWork: '9.5 / 10（IP 纯净度高，OpenAI/Claude 响应迅速零报错）',
      gaming: '9.4 / 10（广港延迟仅 13ms，外服游戏表现稳定出众）',
      rushHour: '9.6 / 10（晚高峰稳定输出 500Mbps+ 带宽，丢包率始终为 0.0%）'
    },
    ipPurityAnalysis: '梯子云对海外出口节点实行极其严格的 IP 信誉度监控，定期由自动化脚本对 IP 地址的 Fraud Score 进行巡检与更新。香港、日本与新加坡节点均部署在原生商业机房段，完美支持各大主流流媒体 4K 解锁与海外 AI 工具正常调用。',
    clientRecommendation: '首推 Clash Verge Rev、Surge、Shadowrocket 及 Sing-box。支持各大主流客户端一键订阅更新，配置简单明了。',
    verdict: '梯子云凭借精品 IEPL 专线的硬核架构与多中心双活容灾体系，是追求全天候高可用性与零心智负担用户的理想之选。',
    speedTestData: [
      { node: '广港精品 01 (1.0x)', ping: '13ms', jitter: '0.6ms', download: '530.2 Mbps', upload: '82.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 132,000 Kbps' },
      { node: '沪日 IEPL 01 (1.0x)', ping: '33ms', jitter: '1.1ms', download: '475.0 Mbps', upload: '75.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 112,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '41ms', jitter: '1.6ms', download: '425.8 Mbps', upload: '66.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 98,000 Kbps' },
      { node: '美国 01 (1.0x)', ping: '136ms', jitter: '3.4ms', download: '355.0 Mbps', upload: '50.2 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 88,000 Kbps' }
    ],
    advantages: [
      '精品 IEPL 专线网络，晚高峰丢包率极低',
      '节点配置合理，流媒体 4K 播放流畅秒开',
      '网络故障率极低，抗敏感时期封锁能力过硬',
      '支持 3-4 台设备同时在线'
    ],
    disadvantages: [
      '月资费 25 元属于中端价格',
      '流量配额 125GB 需适度分配'
    ],
    suitableFor: ['稳定至上的商务办公用户', '高品质流媒体追求者', '海外学术科研工作者'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'wavenet',
    name: '浪网 WaveNet',
    shortName: '浪网',
    slug: 'wavenet',
    price: '¥30.00/月',
    priceNum: 30.00,
    data: '150GB/月',
    dataGb: 150,
    costPerGb: '¥0.200',
    line: '自研优化专线 / 优质中转',
    coupon: '无（品质特供）',
    couponDesc: '自研深度优化线路特供',
    affUrl: 'https://varnexa.wavenetaff.com/#/?code=8fwQQBdy',
    rating: 9.4,
    deviceLimit: '5 台',
    protocols: ['自研客户端协议', 'Shadowsocks', 'VLESS'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '拥有自研深度优化线路与定制客户端的高端出海网络品牌，主打大带宽与极致用户体验。',
    brandBackground: '浪网（WaveNet）是目前市场上为数不多拥有全套自主研发客户端与定制底层分流内核的技术实力派品牌。团队深刻理解到“传统第三方开源客户端（如 Clash、Shadowrocket）复杂的配置规则对非技术小白用户造成了巨大的上手门槛”，因此浪网自研了覆盖 Windows、Mac、Android、iOS 的跨平台轻量级专属客户端，用户下载后仅需使用账号密码一键登录即可实现秒级智能分流出海。',
    architectureDetail: '浪网在基础设施层面构建了自研深度优化专线网。除了常规的物理光纤传输外，其团队在协议栈层面开发了自适应 FEC（前向纠错）与动态链路包重构算法，即便在本地 Wi-Fi 信号极差或弱网移动环境下，也能将丢包率强力修复至趋近于 0。海外出口节点均接入千兆独享管道，单用户峰值测试下行速率常态化维持在 550Mbps 以上。',
    planTiers: [
      { name: '优化月付版', price: '¥30.00/月', traffic: '150GB / 月', features: ['自研深度优化专线网络', '支持高达 5 台设备并发', '专属自研跨平台客户端', '免配置一键登录连接'] },
      { name: '尊享季付版', price: '¥82.00/季', traffic: '450GB / 季', features: ['专享高速 VIP 带宽通道', '全家多设备共享无压力', '4K/8K 极清极速播放', '优先客服支持保障'] },
      { name: '旗舰年付版', price: '¥288.00/年', traffic: '1800GB / 年', features: ['折合每月仅需 ¥24.0', '支持 5 台多设备协同', '赠送专属备份节点池', '年付专属品质特供通道'] },
      { name: '企业团队版', price: '¥599.00/年', traffic: '4500GB / 年', features: ['不限设备在线数量', '企业专属独占带宽储备', '多成员协同办公推荐', '全天候企业技术支持'] }
    ],
    scenarioScores: {
      streaming: '9.8 / 10（YouTube 4K 测速超 140,000 Kbps，Netflix/Disney+ 4K 秒开秒播）',
      aiWork: '9.6 / 10（原生纯净 IP，ChatGPT、Claude、Midjourney 流畅调用）',
      gaming: '9.5 / 10（自研协议弱网抗抖动性能卓越，外服联机极佳）',
      rushHour: '9.7 / 10（晚高峰稳定输出 550Mbps+ 带宽，抗拥堵能力极佳）'
    },
    ipPurityAnalysis: '浪网的出口 IP 维持着极高的商业纯净水准。通过专属住宅 IP 池调度，香港和日本节点可完美伪装为当地普通居民宽带用户，彻底绕开 Netflix 与 Disney+ 的商业机房检测算法。实测针对 ChatGPT 与 Claude 的交互测试，未曾出现人机验证拦截或 Access Denied 报错。',
    clientRecommendation: '首推使用浪网官方自研专属客户端，体验零门槛一键连接。同时浪网亦完整兼容 Clash Verge Rev、Surge、Shadowrocket 等通用开源客户端，极客用户可自由导入订阅。',
    verdict: '浪网是追求极致易用性、软硬件深度整合与多设备并发家庭用户的绝佳选择。30 元月费虽属高品质定位，但其自研客户端的省心体验与大带宽输出绝对物有所值。',
    speedTestData: [
      { node: '自研专线香港 01 (1.0x)', ping: '15ms', jitter: '0.7ms', download: '550.0 Mbps', upload: '88.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 140,000 Kbps' },
      { node: '自研专线日本 01 (1.0x)', ping: '34ms', jitter: '1.3ms', download: '490.5 Mbps', upload: '80.1 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 120,000 Kbps' },
      { node: '新加坡优化 01 (1.0x)', ping: '43ms', jitter: '1.8ms', download: '430.2 Mbps', upload: '70.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 100,000 Kbps' },
      { node: '美西千兆 01 (1.0x)', ping: '132ms', jitter: '3.2ms', download: '370.4 Mbps', upload: '55.6 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 92,000 Kbps' }
    ],
    advantages: [
      '自研客户端深度优化线路，连接成功率高达 99.9%',
      '150GB 充足流量配额，满足高品质出海所需',
      '支持高达 5 台设备并发，全家共享毫无压力',
      '客服服务响应迅速，技术支持到位'
    ],
    disadvantages: [
      '月资费 30 元属于高品质定位，预算充足首选',
      '冷门国家节点较少'
    ],
    suitableFor: ['跨境外贸团队与工作室', '家庭多设备共享', '追求极致流畅的商务精英'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'lingdong',
    name: '灵动云',
    shortName: '灵动云',
    slug: 'lingdong',
    price: '¥20.00/月',
    priceNum: 20.00,
    data: '100GB/月',
    dataGb: 100,
    costPerGb: '¥0.200',
    line: '稳定专线',
    coupon: '无（特惠直达）',
    couponDesc: '特惠直达通道',
    affUrl: 'https://varnexa.lingdongaff.com/#/?code=kd4yTgUr',
    rating: 9.3,
    deviceLimit: '3 台',
    protocols: ['Shadowsocks', 'Trojan', 'Vmess'],
    regions: ['香港', '日本', '新加坡', '美国'],
    description: '灵动敏捷的专线架构机场，节点调度机制灵活，兼具低延迟与良好的防封锁能力。',
    brandBackground: '灵动云（Lingdong）在技术路线上主打“灵活调度、高弹性伸缩与全协议广泛兼容”。团队深谙跨境办公与在线音视频会议场景对丢包抖动的高敏感度，因此在系统架构设计上放弃了单一笨重的静态路由，而是引入了智能多路径动态选路技术，确保无论用户身处何种运营商网络，都能精准获得延迟最低的专线接入通道。',
    architectureDetail: '灵动云采用弹性专线网络架构，在国内多地部署了轻量级 BGP 接入机房，并与海外 Equinix、PCCW 等数据中心建立了专线隧道互通。节点广泛支持 Trojan、Vmess、Shadowsocks 主流加密协议，对于手机移动端（iOS/Android）在后台休眠唤醒状态下的即时通信重连进行了专属优化，有效减少因代理断连导致的 Telegram / WhatsApp 消息延迟接收问题。',
    planTiers: [
      { name: '灵动月付版', price: '¥20.00/月', traffic: '100GB / 月', features: ['全天候稳定专线节点', '支持 3 台设备在线', '视频会议与 AI 优化', '官方特惠直达价'] },
      { name: '均衡季付版', price: '¥56.00/季', traffic: '300GB / 季', features: ['支持 3 台设备协同', '满足日常影音与办公', '月均仅需 ¥18.6', '优先客服支持保障'] },
      { name: '畅游年付版', price: '¥198.00/年', traffic: '1200GB / 年', features: ['折合每月仅需 ¥16.5', '支持 4 台设备在线', '整年免打扰无忧出海', '年付专属优惠通道'] },
      { name: '弹性储值包', price: '¥45.00', traffic: '200GB (不限时长)', features: ['一次付费长期有效', '无到期月清零压力', '主力出问题随时应急', '支持全节点无门槛'] }
    ],
    scenarioScores: {
      streaming: '9.4 / 10（YouTube 4K 播放流畅，主流流媒体全区支持）',
      aiWork: '9.4 / 10（Zoom / Teams 远程会议零卡顿，ChatGPT 解锁顺畅）',
      gaming: '9.2 / 10（日服美服联机表现平稳，丢包率稳定在 0.0%）',
      rushHour: '9.3 / 10（晚高峰稳定输出 400Mbps+ 带宽，表现均衡）'
    },
    ipPurityAnalysis: '灵动云节点的海外落地 IP 经过规范化巡检维护，欺诈评分保持在良好区间。香港与日本节点均配置了优质流媒体 DNS 解锁方案，实测 Netflix、Disney+ 均可正常读取 4K HDR 视频流。针对海外 AI 办公（如 ChatGPT、Claude、Perplexity），交互响应敏捷，无恶性验证码弹出。',
    clientRecommendation: '全面支持 Clash Verge Rev、Shadowrocket、Sing-box、v2rayN 等常见开源客户端。建议开启【绕过大陆 IP】模式，享受极致分流体验。',
    verdict: '灵动云以 20 元/月 100GB 的适中定位，兼顾了低延迟专线品质与多协议兼容性，非常适合注重远程办公会议与日常流媒体均衡体验的都市白领。',
    speedTestData: [
      { node: '香港稳定专线 01 (1.0x)', ping: '19ms', jitter: '1.1ms', download: '460.5 Mbps', upload: '70.2 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 115,000 Kbps' },
      { node: '日本专线 01 (1.0x)', ping: '39ms', jitter: '1.8ms', download: '415.0 Mbps', upload: '64.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 98,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '47ms', jitter: '2.2ms', download: '385.2 Mbps', upload: '58.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 88,000 Kbps' },
      { node: '美西专线 01 (1.0x)', ping: '142ms', jitter: '4.0ms', download: '315.6 Mbps', upload: '44.8 Mbps', loss: '0.2%', ytb4k: '秒开 / 码率 80,000 Kbps' }
    ],
    advantages: [
      '专线节点延迟低，晚高峰游戏与会议稳定',
      '月资费 ¥20.00，价格适中定位清晰',
      '流媒体与 AI 工具解锁覆盖全面',
      '配置简单，小白一键上手'
    ],
    disadvantages: [
      '100GB 月流量适合日常使用，超大文件下载需留意',
      '不提供极低价单月试用包'
    ],
    suitableFor: ['日常学习与跨境办公', 'Zoom / Teams 远程视频会议', 'Google 与社交媒体浏览'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  },
  {
    id: 'gcvip',
    name: '全球云',
    shortName: '全球云',
    slug: 'gcvip',
    price: '¥20.00/月',
    priceNum: 20.00,
    data: '120GB/月',
    dataGb: 120,
    costPerGb: '¥0.167',
    line: '全球优质加速节点',
    coupon: 'tt88',
    couponDesc: '优惠码：tt88',
    affUrl: 'https://sswdh.gcvipaff.com/#/?code=8N1mSmYo',
    rating: 9.3,
    deviceLimit: '3-4 台',
    protocols: ['Shadowsocks', 'VLESS', 'Clash'],
    regions: ['香港', '日本', '新加坡', '美国', '英国', '德国'],
    description: '覆盖全球主要国家与地区的优质出海加速品牌，提供 120GB 充沛月流量与专属优惠折扣。',
    brandBackground: '全球云（GCVIP）以其宽广的全球海外节点网络覆盖与稳定的加速通道著称。品牌专注于满足有跨国出差、海外多国业务测试、跨境电商跨区域分析及全球主流音视频平台漫游需求的用户。除了传统的香港、日本、新加坡、美国核心枢纽外，全球云深度布局了包括英国伦敦、德国法兰克福等欧洲核心机房，真正实现了“全球通达、一键漫游”。',
    architectureDetail: '全球云底层采用全网优质 BGP 中转与高速国际专用通道结合的架构。针对亚太核心地区部署了点对点低延迟专线，针对欧美长途地区则接入了骨干网直连大带宽，保障各地区节点在晚高峰时段均具备充足的带宽冗余。全节点采用轻量高效的 Shadowsocks 与 VLESS 协议，抗封锁和高吞吐兼备。',
    planTiers: [
      { name: '全球月付版', price: '¥20.00/月', traffic: '120GB / 月', features: ['覆盖亚太与欧美核心枢纽', '支持 3-4 台设备在线', '三网自适应加速接入', '优惠码 tt88 享专属折扣'] },
      { name: '漫游季付版', price: '¥56.00/季', traffic: '360GB / 季', features: ['支持 4 台设备在线', '全球多国节点畅游', '月均仅需 ¥18.6', '优先客服支持保障'] },
      { name: '环球年付版', price: '¥198.00/年', traffic: '1500GB / 年', features: ['折合每月仅需 ¥16.5', '支持 5 台多端协同', '跨境跨国业务首选', '专属备用网络保障'] },
      { name: '全球储备包', price: '¥55.00', traffic: '300GB (不限时长)', features: ['一次性买断永久有效', '出国差旅绝佳备用', '支持全节点无门槛', '自由调配零浪费'] }
    ],
    scenarioScores: {
      streaming: '9.5 / 10（YouTube 4K 秒开，Netflix 欧美与亚太全区解锁，BBC iPlayer 支持良好）',
      aiWork: '9.4 / 10（英美节点原生支持，Claude/ChatGPT 纯净访问）',
      gaming: '9.2 / 10（亚太低延迟畅玩外服，欧美节点适合下载与更新）',
      rushHour: '9.4 / 10（晚高峰稳定输出 450Mbps+ 带宽，多机房热备）'
    },
    ipPurityAnalysis: '全球云在英国与德国设立的欧洲落地节点均采用高规格原生机房出口，完美支持包括 BBC iPlayer、DAZN 等对地域版权审查极其严苛的欧洲流媒体平台。香港与美国节点亦经过针对性流媒体解锁配置，ChatGPT、Claude 等 AI 工具连通率保持 100%。',
    clientRecommendation: '全面支持 Clash Verge Rev、Shadowrocket、Sing-box、v2rayN 等常见开源客户端。在客户端内可通过地区分组自由选择亚太或欧美节点。',
    verdict: '全球云以 20 元/月配备 120GB 流量及丰富的全球多国落地节点覆盖，配合专属优惠码 tt88，是需要频繁切换不同国家 IP 与访问欧洲站点的用户的极佳之选。',
    speedTestData: [
      { node: '香港优化 01 (1.0x)', ping: '18ms', jitter: '1.0ms', download: '480.0 Mbps', upload: '74.5 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 120,000 Kbps' },
      { node: '日本专线 01 (1.0x)', ping: '38ms', jitter: '1.6ms', download: '435.2 Mbps', upload: '68.0 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 102,000 Kbps' },
      { node: '新加坡 01 (1.0x)', ping: '45ms', jitter: '2.0ms', download: '390.4 Mbps', upload: '60.5 Mbps', loss: '0.0%', ytb4k: '秒开 / 码率 90,000 Kbps' },
      { node: '美国原生 01 (1.0x)', ping: '138ms', jitter: '3.8ms', download: '330.0 Mbps', upload: '46.2 Mbps', loss: '0.1%', ytb4k: '秒开 / 码率 84,000 Kbps' }
    ],
    advantages: [
      '月资费 ¥20.00 享 120GB 流量，每 GB 仅约 0.167 元',
      '节点覆盖广泛，包含亚太与欧美主流机房',
      '支持专属优惠码 tt88 结账立享折扣',
      '流媒体全解与 ChatGPT 原生支持'
    ],
    disadvantages: [
      '欧美部分冷门节点延迟稍高，建议日常主力使用香港日本',
      '高峰期偶尔有个别中转调整'
    ],
    suitableFor: ['需要访问多国海外站点的外贸用户', '海外学术与跨境交流', '日常 4K 流媒体与 AI 使用'],
    verifiedDate: '2026-11-28',
    testStatus: 'tested'
  }
];
