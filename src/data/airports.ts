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
    coupon: '无（官网直达）',
    couponDesc: '官方直营品质通道',
    affUrl: 'https://vip02.civetaff.com/#/?code=SXY8qyrG',
    rating: 9.3,
    deviceLimit: '3-5 台',
    protocols: ['Shadowsocks', 'VLESS', 'Trojan'],
    regions: ['香港', '日本', '新加坡', '台湾', '美国'],
    description: '灵动高效的 IPLC 专线架构，拥有优秀的网络吞吐和出色的多终端并发能力。',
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
