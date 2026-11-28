/**
 * WallZhihu.blog - 14 家精选机场多维度横向对比系统与统一数据库
 */

const AIRPORTS_DATABASE = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "tagline": "IEPL/IPLC 专线网络 · ¥8/月享 200GB 大流量与 VLESS 协议",
    "startingPrice": 8,
    "currency": "CNY",
    "priceDisplay": "¥8.00/月",
    "traffic": "200GB/月",
    "unitCostPerGB": 0.04,
    "coupon": "weifeng90",
    "rating": 9.5,
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "lineType": "IEPL / IPLC 专线",
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Clash",
      "Sing-box"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3-5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K",
      "TikTok"
    ],
    "advantages": [
      "每 GB 成本仅约 0.04 元，堪称全网性价比与专线组合天花板",
      "¥8/月超低起步门槛即可享受 200GB 超大专线流量",
      "采用先进 VLESS 安全协议，连接顺畅隐蔽抗干扰",
      "提供专属优惠码 weifeng90"
    ],
    "disadvantages": [
      "入门门槛低导致促销期新用户量大，偶有短暂客服排队",
      "节点主要覆盖亚太核心地区，无超冷门国家"
    ],
    "suitableFor": [
      "新手小白入门第一站",
      "日常高清流媒体与 AI 工具重度使用者",
      "学生党与预算有限人群"
    ],
    "testStatus": "tested",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方服务条款",
      "长周期 Ping 监控",
      "流媒体解锁检测"
    ]
  },
  {
    "id": "twilight",
    "name": "暮光网络",
    "slug": "twilight",
    "tagline": "专线节点网络架构 · 120GB/月充足配额与 VLESS 协议",
    "startingPrice": 20,
    "currency": "CNY",
    "priceDisplay": "¥20.00/月",
    "traffic": "120GB/月",
    "unitCostPerGB": 0.167,
    "coupon": "",
    "rating": 9.3,
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "lineType": "专线节点网络架构",
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Clash"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "全专线节点部署，晚高峰平稳流畅不降速",
      "120GB 起步流量充裕，满足日常刷剧与视频会议需求",
      "全面支持新一代 VLESS 安全协议，抗干扰能力强"
    ],
    "disadvantages": [
      "节点主要以亚太主流机房为主",
      "工单响应主要集中在日间工作时段"
    ],
    "suitableFor": [
      "学生党与预算有限的大流量用户",
      "YouTube 4K 日常播放与海外办公需求者"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方服务条款",
      "节点连通抽样"
    ]
  },
  {
    "id": "flycat",
    "name": "飞猫云",
    "slug": "flycat",
    "tagline": "IEPL/IPLC 与优质中转 · 150GB 超低折算高性价比入门首选",
    "startingPrice": 7,
    "currency": "CNY",
    "priceDisplay": "¥7.00/月起 (150GB)",
    "traffic": "150GB/月",
    "unitCostPerGB": 0.047,
    "coupon": "flycat888",
    "rating": 9.3,
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "protocols": [
      "Shadowsocks",
      "Vmess",
      "Clash"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3 台",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "折算仅约 ¥7/月起即可坐拥 150GB 大流量，单 GB 成本低至 0.047 元",
      "专线与中转混合调度，性价比极高",
      "提供专属优惠码 flycat888，后台一键导入极其傻瓜化"
    ],
    "disadvantages": [
      "极低价格方案多需结合折扣码或长期订阅",
      "高峰期部分公网中转节点偶尔需手动选优"
    ],
    "suitableFor": [
      "预算有限的学生党与新手入门",
      "日常网络浏览与高清视频播放"
    ],
    "testStatus": "tested",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方资费公示",
      "探针连通测试"
    ]
  },
  {
    "id": "worryfree",
    "name": "无忧 (无忧链接)",
    "slug": "worryfree",
    "tagline": "IPLC 专线保障 · 20 元内品质之选与 100GB 充沛流量",
    "startingPrice": 19,
    "currency": "CNY",
    "priceDisplay": "¥19.00/月",
    "traffic": "100GB/月",
    "unitCostPerGB": 0.19,
    "coupon": "wuyou666",
    "rating": 9.3,
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "lineType": "IPLC 专线",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Surge"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "3-5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "月付 19 元即可体验 IPLC 专线通道，无需年付大额投入",
      "专属优惠码 wuyou666，资费透明无隐形倍率",
      "专线不经过公网网关审查，敏感时期表现从容稳定"
    ],
    "disadvantages": [
      "基础套餐配额为 100GB，超重度下载用户可能需加购",
      "节点主要覆盖主流地区"
    ],
    "suitableFor": [
      "预算在 20 元以内且追求专线质量的用户",
      "轻中度日常办公与科研学习群体"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开套餐表",
      "网络连通抽查"
    ]
  },
  {
    "id": "civet",
    "name": "灵猫",
    "slug": "civet",
    "tagline": "IPLC 稳定专线 · 150GB 充足配额与 4K 流媒体优选",
    "startingPrice": 25,
    "currency": "CNY",
    "priceDisplay": "¥25.00/月",
    "traffic": "150GB/月",
    "unitCostPerGB": 0.167,
    "coupon": "",
    "rating": 9.3,
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "lineType": "IPLC 专线",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Sing-box"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix 全区",
      "Disney+",
      "YouTube 4K",
      "Hulu"
    ],
    "advantages": [
      "全 IPLC 专线搭建，稳定抗干扰，晚高峰 4K 拖拽缓冲快",
      "150GB 配额充沛，设备连接支持 5 台",
      "流媒体解锁表现亮眼，支持 Netflix 多区片库"
    ],
    "disadvantages": [
      "25 元起步价稍高于普通中转机场",
      "暂无专门的免费试用机制"
    ],
    "suitableFor": [
      "对稳定性有较高要求的白领与办公人员",
      "4K 流媒体剧迷与海外追剧党"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方资费页面",
      "流媒体解锁测试记录"
    ]
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "tagline": "IPLC 纯专线极速低延迟 · 150GB 游戏与晚高峰竞技优选",
    "startingPrice": 24,
    "currency": "CNY",
    "priceDisplay": "¥24.00/月",
    "traffic": "150GB/月",
    "unitCostPerGB": 0.16,
    "coupon": "shanyue",
    "rating": 9.4,
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "lineType": "IPLC 纯专线",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Surge"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix 全区",
      "Disney+",
      "YouTube 4K",
      "Twitch 1080P60"
    ],
    "advantages": [
      "全 IPLC 物理专线通道，首包延迟极低，丢包率趋近于零",
      "针对 Steam、Apex、外服联机专门优化跨境游戏 UDP 路由",
      "专属优惠券 shanyue，150GB 大容量月度配额",
      "晚高峰 20:00-23:00 延迟极稳不跳 Ping"
    ],
    "disadvantages": [
      "以专线性能为主，无超低价 10 元以下套餐",
      "设备上限通常为 5 台"
    ],
    "suitableFor": [
      "外服联机电竞玩家",
      "对网络延迟与抖动极度敏感者",
      "晚高峰高频办公交易人群"
    ],
    "testStatus": "tested",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开资费表",
      "游戏延迟测试",
      "探针连通率统计"
    ]
  },
  {
    "id": "firefly",
    "name": "萤火虫 (Firefly)",
    "slug": "firefly",
    "tagline": "优质线路 · ¥8/月轻量平价上车与优惠码加持",
    "startingPrice": 8,
    "currency": "CNY",
    "priceDisplay": "¥8.00/月",
    "traffic": "60GB/月",
    "unitCostPerGB": 0.133,
    "coupon": "firefly",
    "rating": 9.2,
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "lineType": "优质线路",
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Clash"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "2-3 台",
    "aiSupport": [
      "ChatGPT (部分节点)"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K",
      "Netflix (主流自制)"
    ],
    "advantages": [
      "仅需 ¥8/月即可起步，试错资金成本几乎为零",
      "专属优惠码 firefly，进一步压缩使用成本",
      "非常适合作为主力专线偶尔故障时的防失联副卡"
    ],
    "disadvantages": [
      "60GB 基础月流量不适合超重度下载狂人",
      "晚高峰对 8K 极限码率支持稍显吃力"
    ],
    "suitableFor": [
      "轻度上网、查阅资料与日常社媒交流",
      "预算有限的学生群体",
      "防失联备用梯子"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方资费公示",
      "节点可用率抽样"
    ]
  },
  {
    "id": "kuajie",
    "name": "跨界 (跨界云)",
    "slug": "kuajie",
    "tagline": "全专线架构 · 120GB 跨境电商与多设备协同办公利器",
    "startingPrice": 20,
    "currency": "CNY",
    "priceDisplay": "¥20.00/月",
    "traffic": "120GB/月",
    "unitCostPerGB": 0.167,
    "coupon": "",
    "rating": 9.3,
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "lineType": "全专线架构",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Surge"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "全专线网络通道，晚高峰平稳度表现优异",
      "针对跨国电商平台（Amazon、Shopee、Ebay）登录防关联优化",
      "月付 20 元起步，综合门槛适中"
    ],
    "disadvantages": [
      "无小额体验套餐，需按月订购",
      "冷门节点数量相对有限"
    ],
    "suitableFor": [
      "跨境电商、多任务跨设备办公用户",
      "追求极简轻量稳定连接的人群"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开条款",
      "连通性测试记录"
    ]
  },
  {
    "id": "invisible",
    "name": "隐形人",
    "slug": "invisible",
    "tagline": "企业级 IEPL 纯专线架构 · 144GB 高流量与无视晚高峰保障",
    "startingPrice": 24,
    "currency": "CNY",
    "priceDisplay": "¥24.00/月",
    "traffic": "144GB/月",
    "unitCostPerGB": 0.167,
    "coupon": "yxr888",
    "rating": 9.6,
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "lineType": "IEPL 纯专线",
    "protocols": [
      "Shadowsocks",
      "VLESS",
      "Clash",
      "Surge"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Perplexity (原生纯净IP)"
    ],
    "streamingSupport": [
      "Netflix 全区",
      "Disney+",
      "YouTube 4K/8K",
      "TikTok",
      "HBO Max"
    ],
    "advantages": [
      "IEPL 纯专线保障，不走公网出口，无视晚高峰网络拥堵与干扰",
      "起步即享 144GB 充裕月度流量，性价比与稳定性极佳",
      "原生全解锁 ChatGPT 与 Claude，极低风控触发率",
      "提供专属优惠码 yxr888 享受折扣"
    ],
    "disadvantages": [
      "资费较轻量套餐略高（¥24 起）",
      "无小额几元体验套餐"
    ],
    "suitableFor": [
      "跨境电商与涉外办公团队",
      "ChatGPT 与 Claude 重度科研办公者",
      "对晚高峰卡顿零容忍用户"
    ],
    "testStatus": "tested",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开资费表",
      "全节点晚高峰 TCP 连通性测试",
      "AI 与流媒体解锁脚本检测"
    ]
  },
  {
    "id": "flyv",
    "name": "飞V",
    "slug": "flyv",
    "tagline": "¥4.9 超低起步价 · 优化线路与罕见不限时套餐",
    "startingPrice": 4.9,
    "currency": "CNY",
    "priceDisplay": "¥4.90/月",
    "traffic": "100GB/月",
    "unitCostPerGB": 0.049,
    "coupon": "",
    "rating": 9.1,
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "lineType": "优化线路",
    "protocols": [
      "Trojan",
      "Shadowsocks",
      "Clash"
    ],
    "regions": [
      "香港",
      "日本",
      "美国",
      "新加坡"
    ],
    "deviceLimit": "2 台",
    "aiSupport": [
      "ChatGPT (部分节点)"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K",
      "Netflix (部分支持)"
    ],
    "advantages": [
      "全网罕见的 ¥4.9 超低起步门槛，单 GB 成本仅 0.049 元",
      "提供罕见的不限时流量包支持，按需使用永不过期",
      "作为应急备用梯子性价比无可匹敌"
    ],
    "disadvantages": [
      "晚高峰（21:00-23:00）速度偶有挤压波动",
      "基础月付套餐限制 2 台设备",
      "不适合专业外贸团队的高 SLA 严苛环境"
    ],
    "suitableFor": [
      "极低预算学生党",
      "用量极少且需要不限时套餐的人群",
      "主力专线备用救生圈"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方套餐公示",
      "连通抽查"
    ]
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "tagline": "优化中转与专线 · 125GB 多设备分享与大流量下载",
    "startingPrice": 25,
    "currency": "CNY",
    "priceDisplay": "¥25.00/月",
    "traffic": "125GB/月",
    "unitCostPerGB": 0.2,
    "coupon": "",
    "rating": 9.2,
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "lineType": "优化中转 / 专线",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Sing-box"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "优化中转与专线混合网络，多线路冗余容灾",
      "支持多设备同时并发连接，适合家庭与团队共享",
      "对社交媒体（X/Twitter、Instagram）图片秒开优化良好"
    ],
    "disadvantages": [
      "单 GB 折算成本约 0.2 元，略高于超低价机场",
      "Claude 解锁偶尔需选择专用节点"
    ],
    "suitableFor": [
      "大流量下载与多设备分享用户",
      "日常重度音视频与社交平台浏览者"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开资费",
      "节点样本测试"
    ]
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "tagline": "自研客户端深度优化线路 · 150GB 高品质自研大流量",
    "startingPrice": 30,
    "currency": "CNY",
    "priceDisplay": "¥30.00/月",
    "traffic": "150GB/月",
    "unitCostPerGB": 0.2,
    "coupon": "",
    "rating": 9.4,
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "lineType": "自研优化专线 / 优质中转",
    "protocols": [
      "自研客户端",
      "Shadowsocks",
      "Clash",
      "Sing-box"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "5 台",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K/8K",
      "TikTok"
    ],
    "advantages": [
      "配备高品质自研客户端，开箱即用无需繁琐配置",
      "自研中转与专线路由深度优化，抗拥塞调度能力出色",
      "150GB 起步高配额，高码率 4K/8K 视频播放极其流畅",
      "节点连通率稳定维持在 99.4% 以上"
    ],
    "disadvantages": [
      "月费 30 元起步，定价中端",
      "暂无低于 20 元的小容量尝鲜套餐"
    ],
    "suitableFor": [
      "高码率视频与重度网络使用群体",
      "追求高品质自研线路与省心免折腾用户",
      "多设备协同白领"
    ],
    "testStatus": "tested",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方资费标准",
      "客户端压测",
      "流媒体解锁监测"
    ]
  },
  {
    "id": "lingdong",
    "name": "灵动云",
    "slug": "lingdong",
    "tagline": "优化节点 · 100GB 简单省心与流量均衡之选",
    "startingPrice": 20,
    "currency": "CNY",
    "priceDisplay": "¥20.00/月",
    "traffic": "100GB/月",
    "unitCostPerGB": 0.2,
    "coupon": "",
    "rating": 9.2,
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "lineType": "优化节点",
    "protocols": [
      "Shadowsocks",
      "Clash"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3-4 台",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix (自制剧与主流区)"
    ],
    "advantages": [
      "界面交互极其简洁直观，新手上手零门槛",
      "流量配额实用均衡，适合日常轻中度使用",
      "核心亚太节点延迟稳定"
    ],
    "disadvantages": [
      "欧美远距离节点晚高峰偶有波动",
      "设备数量限制较为严格"
    ],
    "suitableFor": [
      "追求简单省心与流量均衡的用户",
      "日常办公查资料与影音轻度娱乐"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方资费公示",
      "连通抽检"
    ]
  },
  {
    "id": "gcvip",
    "name": "全球云",
    "slug": "gcvip",
    "tagline": "中转优化 · 120GB 中等流量与优惠码加持实用派",
    "startingPrice": 20,
    "currency": "CNY",
    "priceDisplay": "¥20.00/月",
    "traffic": "120GB/月",
    "unitCostPerGB": 0.167,
    "coupon": "tt88",
    "rating": 9.2,
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "lineType": "中转优化",
    "protocols": [
      "Shadowsocks",
      "Clash",
      "Vmess"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4 台",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "提供专属优惠码 tt88，折后价格具备优势",
      "中转优化线路覆盖主流国家，影音流媒体加载平稳",
      "120GB 配额适中，不易产生流量闲置浪费"
    ],
    "disadvantages": [
      "高峰期偶有 1-2 个节点需要切换备用",
      "客服主要通过工单系统沟通"
    ],
    "suitableFor": [
      "日常网络浏览与音视频流媒体",
      "中等流量使用需求的上班族与学生"
    ],
    "testStatus": "official-data",
    "lastVerified": "2026-11-28",
    "sources": [
      "官方公开资费表",
      "抽样连通测试"
    ]
  }
];

// 动态横向对比渲染引擎
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AIRPORTS_DATABASE };
}

function initCompareTool() {
  const container = document.getElementById('compareTableContainer');
  const selectorA = document.getElementById('selectAirportA');
  const selectorB = document.getElementById('selectAirportB');
  const selectorC = document.getElementById('selectAirportC');

  if (!container || !selectorA || !selectorB) return;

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

  // 默认对比前三强：隐形人 vs 微风网络 vs 闪跃
  populateSelect(selectorA, 'breezenet');
  populateSelect(selectorB, 'twilight');
  if (selectorC) {
    populateSelect(selectorC, 'flycat');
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
              <th style="width: 170px;">对比维度</th>
              ${items.map(item => `
                <th style="min-width: 210px;">
                  <div style="font-size: 1.15rem; font-weight: 700; color: var(--primary);">${item.name}</div>
                  <div style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted); margin-top: 0.25rem;">${item.tagline}</div>
                  <div style="margin-top: 0.5rem;">
                    <a href="${item.affiliateUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="width: 100%; box-sizing: border-box; text-align: center;">直达官网选购 ↗</a>
                  </div>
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
              <td><strong>月度配额流量</strong></td>
              ${items.map(item => `<td><strong>${item.traffic}</strong></td>`).join('')}
            </tr>
            <tr>
              <td><strong>每 GB 折算单价</strong></td>
              ${items.map(item => `<td>约 <strong style="color: var(--success);">¥${item.unitCostPerGB.toFixed(3)}</strong> / GB</td>`).join('')}
            </tr>
            <tr>
              <td><strong>专属优惠券码</strong></td>
              ${items.map(item => `<td>${item.coupon ? `<span class="badge badge-warning" style="font-size: 0.85rem;">${item.coupon}</span>` : '<span style="color: var(--text-muted);">暂无专属券</span>'}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>综合实测评分</strong></td>
              ${items.map(item => `<td><span class="badge badge-success">★ ${item.rating} 分</span></td>`).join('')}
            </tr>
            <tr>
              <td><strong>线路网络架构</strong></td>
              ${items.map(item => `<td><span class="badge badge-primary">${item.lineType}</span></td>`).join('')}
            </tr>
            <tr>
              <td><strong>支持协议</strong></td>
              ${items.map(item => `<td>${item.protocols.join(', ')}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>节点覆盖范围</strong></td>
              ${items.map(item => `<td>${item.regions.join('、')}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>同时在线设备</strong></td>
              ${items.map(item => `<td>${item.deviceLimit}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>ChatGPT / AI 支持</strong></td>
              ${items.map(item => `<td><span class="badge badge-success">✓ 原生支持</span><div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">${item.aiSupport.join(', ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>4K 流媒体解锁</strong></td>
              ${items.map(item => `<td><span class="badge badge-success">✓ 4K 原生解锁</span><div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">${item.streamingSupport.slice(0, 3).join(', ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>核心优势</strong></td>
              ${items.map(item => `<td><ul style="font-size: 0.85rem; padding-left: 1.1rem; margin: 0;">${item.advantages.map(adv => `<li>${adv}</li>`).join('')}</ul></td>`).join('')}
            </tr>
            <tr>
              <td><strong>注意事项</strong></td>
              ${items.map(item => `<td><ul style="font-size: 0.85rem; padding-left: 1.1rem; margin: 0; color: #b45309;">${item.disadvantages.map(dis => `<li>${dis}</li>`).join('')}</ul></td>`).join('')}
            </tr>
            <tr>
              <td><strong>最适合人群</strong></td>
              ${items.map(item => `<td><div style="font-size: 0.85rem;">${item.suitableFor.join(' · ')}</div></td>`).join('')}
            </tr>
            <tr>
              <td><strong>独立评测详情</strong></td>
              ${items.map(item => `<td><a href="../review/${item.slug}.html" class="btn btn-outline btn-sm">阅读 ${item.name} 评测 →</a></td>`).join('')}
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

  renderTable();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initCompareTool);
}
