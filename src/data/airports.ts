export interface Airport {
  rank: number;
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  speed: string;
  latency: string;
  lineType: string;
  protocols: string[];
  price: string;
  coupon?: string;
  established?: string;
  packageDetail: string;
  features: string[];
  affBase64: string;
  metaDescription: string;
  reviewSummary: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  avoidIf: string;
  unlockNote: string;
  recommendedGuideSlugs: string[];
}

export const airports: Airport[] = [
  {
    rank: 1,
    id: "yunjiexian",
    name: "云界线",
    tagline: "IEPL 企业内网专线 • 晚高峰极速秒开 • 极致稳定",
    badge: "2026 综合评测 TOP 1",
    speed: "960 Mbps",
    latency: "36 ms (香港/日本)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥22.0/月",
    coupon: "yjx888",
    established: "2024",
    packageDetail: "月付22元150GB；年付特惠96元/年（60GB/月，折合8元/月，券后约5.6元/月）",
    features: [
      "自建纯内网 IEPL 企业专线，敏感时期稳如磐石",
      "全节点解锁 ChatGPT、Claude 与 Netflix 4K",
      "支持 Windows / Mac / Android / iOS / 软路由",
      "专属优惠券码【yjx888】，年付券后仅约 5.6 元/月"
    ],
    affBase64: "aHR0cHM6Ly9saWVyMDEueXVuamlleGlhbmFmZi5jb20vIy8/Y29kZT14UHRoZkk2Mg==",
    metaDescription: "2026 云界线机场深度评测：晚高峰 960 Mbps 实测带宽与 36ms 香港/日本 IEPL 专线延迟分析，详解月付/年付套餐性价比、专属优惠码 yjx888 使用方法、ChatGPT/Claude 与 Netflix 4K 解锁表现及客观优缺点与月付防跑路建议。",
    reviewSummary: "云界线在当前榜单中综合速率与延迟表现最均衡，主力采用 IEPL 企业内网专线与 VLESS 协议组合，晚高峰 20:30–22:30 丢包控制表现突出，适合对稳定性要求高的主力日常场景。",
    pros: [
      "IEPL 内网专线架构，跨网晚高峰抖动低，香港/日本节点延迟约 36ms",
      "ChatGPT、Claude 与主流 4K 流媒体解锁完整，省去频繁切节点麻烦",
      "支持全平台主流客户端，月付 ¥22/150GB 流量单价具备竞争力"
    ],
    cons: [
      "建站时间为 2024 年，属于新锐站，仍应坚持月付或季付降低长期风险",
      "低价年付活动包流量为 60GB/月，重度 4K/下载用户需选更高档位"
    ],
    bestFor: "日常办公、高频使用 AI 工具（ChatGPT/Claude）及追求低延迟 4K 播放的主力用户。",
    avoidIf: "仅偶尔查资料极低频使用，或只追求按量永久不过期流量包的用户。",
    unlockNote: "主力香港、日本、新加坡节点覆盖常见流媒体与 AI 服务，建议在客户端规则中单独分流。",
    recommendedGuideSlugs: ["clash-verge-tutorial", "chatgpt-netflix-unlock-airport", "iplc-vs-bgp-transit-differences"]
  },
  {
    rank: 2,
    id: "dalaoyun",
    name: "大佬云",
    tagline: "海量落地节点 • 多入口负载均衡 • 超高流量性价比",
    badge: "高性价比推荐",
    speed: "880 Mbps",
    latency: "39 ms (香港/新加坡)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥19.99/月",
    coupon: "dly888",
    established: "2024",
    packageDetail: "月付19.99元100GB；进阶25元150GB；年付活动包96元/年（60GB/月）",
    features: [
      "新一代 VLESS 高吞吐协议，晚高峰 4K 零卡顿",
      "起步月付仅需 ¥19.99/100GB，平民专线代表",
      "原生住宅 IP 覆盖美、英、日、新等 40+ 地区",
      "专属优惠码【dly888】，享折上折优惠"
    ],
    affBase64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLmRhbGFveXVuYWZmLmNvbS8jLz9jb2RlPVFUMnJxcDVW",
    metaDescription: "2026 大佬云机场怎么样？全面评测晚高峰 880 Mbps 带宽与 39ms 延迟表现，拆解 ¥19.99/100GB 月付门槛、40+ 地区落地节点覆盖、优惠码 dly888 详情、VLESS 与 IEPL 专线稳定性及优缺点避坑分析。",
    reviewSummary: "大佬云主打“20 元内体验 IEPL 专线”的性价比路线，落地地区覆盖较广，多入口负载均衡在三网切换环境下表现顺滑，适合预算敏感但不想用普通直连机场的用户。",
    pros: [
      "起步月付 ¥19.99/100GB，在 IEPL 专线梯队中试错门槛较低",
      "落地节点覆盖地区多（美/英/日/新等），多地区切换选择空间大",
      "多入口负载均衡可缓解单一运营商出口波动问题"
    ],
    cons: [
      "不同冷门地区节点的 IP 纯净度存在差异，使用 AI/风控平台前需自测",
      "运营历史相对老牌专线较短，不建议一次性购买多年期套餐"
    ],
    bestFor: "学生党、预算控制在 20 元/月以内、需要多国家地区节点的性价比用户。",
    avoidIf: "需要固定单一独享静态住宅 IP 进行高强度电商/社媒养号的用户。",
    unlockNote: "常规美/日/新/港节点对流媒体兼容性较好，冷门节点建议仅用于网页浏览。",
    recommendedGuideSlugs: ["clash-verge-tutorial", "shadowrocket-ios-tutorial", "vless-hysteria2-tuic-protocols"]
  },
  {
    rank: 3,
    id: "huanqiuti",
    name: "环球梯",
    tagline: "IEPL 高速专线 • 全球大带宽出海 • 4K原生解锁",
    badge: "流媒体解锁优选",
    speed: "850 Mbps",
    latency: "42 ms (日本/美国)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥23.0/月",
    coupon: "HQ66",
    established: "2024",
    packageDetail: "月付23元120GB；年付特惠96元/年（60GB/月，折合8元/月）",
    features: [
      "针对 YouTube 8K、Disney+ 与 Netflix 专门优化",
      "纯净商用与住宅 IP，ChatGPT 与 Claude 极速响应",
      "三网智能 BGP 入口调度，低延迟防丢包",
      "专属优惠码【HQ66】，年付特惠折合 8 元/月"
    ],
    affBase64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLmh1YW5xaXV0aWFmZi5jb20vIy8/Y29kZT1sN29MbWpWVQ==",
    metaDescription: "2026 环球梯机场深度评测：晚高峰 850 Mbps 速度与 42ms 日本/美国延迟表现，重点核查 Netflix 4K、Disney+、YouTube 高码率与 ChatGPT 解锁体验，附专属优惠码 HQ66 及优缺点与月付选购建议。",
    reviewSummary: "环球梯在流媒体播放和跨洋（日本/美国）节点调度上表现偏强，三网 BGP 入口搭配 IEPL 专线适合在电视端、平板与桌面端同时观看高码率视频的用户。",
    pros: [
      "针对 YouTube、Netflix 与 Disney+ 高码率播放优化，晚高峰缓冲少",
      "三网智能 BGP 入口调度，对电信/联通/移动宽带适配较为均衡",
      "同时兼顾 ChatGPT 与 Claude 访问，办公娱乐两不误"
    ],
    cons: [
      "月付单价 ¥23/120GB 略高于入门性价比档，但仍在主流合理区间",
      "观看 4K/8K 视频流量消耗快，建议配合分流规则避免国内流量误走代理"
    ],
    bestFor: "Apple TV 家庭影院用户、重度流媒体追剧党以及常用美/日节点的人群。",
    avoidIf: "追求极致低月租、只做轻度文本查资料的用户。",
    unlockNote: "建议配合 Apple TV 或软路由分流将 Netflix/YouTube 指定到解锁专用节点。",
    recommendedGuideSlugs: ["apple-tv-tvos-proxy-setup-guide", "chatgpt-netflix-unlock-airport", "openwrt-passwall-bypass-gateway"]
  },
  {
    rank: 4,
    id: "shandianshu",
    name: "闪电鼠",
    tagline: "闪电极速拉取 • 纯净机房出口 • 开发者与跨境优选",
    badge: "极速稳定推荐",
    speed: "810 Mbps",
    latency: "40 ms (香港/台湾)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥22.0/月",
    coupon: "sd88",
    established: "2024",
    packageDetail: "月付22元120GB；年付特惠96元/年（60GB/月，折合8元/月）",
    features: [
      "专线极低抖动，GitHub / Docker Hub 秒级拉取",
      "支持全平台客户端一键订阅导入",
      "多入口高可用冗余架构，自动故障转移",
      "专属优惠码【sd88】，年付仅 96 元"
    ],
    affBase64: "aHR0cHM6Ly9tb2ZhbnZpcDAxLnNoYW5kaWFuc2h1YWZmLmNvbS8jLz9jb2RlPWEzR0FRQVhn",
    metaDescription: "2026 闪电鼠机场评测：聚焦开发者 Git、Docker Hub 与 AI 编程工具（Cursor/Claude Code）连接稳定性，分析 810 Mbps 带宽与 40ms 香港/台湾延迟表现，附专属优惠码 sd88 与客观优缺点及月付避坑建议。",
    reviewSummary: "闪电鼠偏向低抖动与纯净机房出口定位，对 GitHub、Docker 镜像拉取与开发者命令行场景友好，多入口冗余架构可降低单点故障断流概率。",
    pros: [
      "连接抖动小，GitHub 克隆、npm/Docker 拉包与远程 SSH 体验稳定",
      "支持一键订阅导入，适配 Clash Verge Rev、Sing-box 与小火箭",
      "多入口高可用切换机制，异常节点恢复快"
    ],
    cons: [
      "开发终端环境仍需正确配置 TUN 模式或环境变量，否则代理可能不生效",
      "主力定位偏日常与开发场景，冷门小众国家落地节点数量相对一般"
    ],
    bestFor: "程序员、WSL2/Docker 开发者以及频繁使用 Cursor 与 Claude Code 的用户。",
    avoidIf: "强依赖大量冷门国家 IP 的特殊业务人群。",
    unlockNote: "常规港/台/新/日节点访问开发者平台与 AI 工具时验证码触发率较低。",
    recommendedGuideSlugs: ["windows-terminal-wsl2-git-docker-proxy-guide", "proxy-connection-reset-dns-troubleshooting", "mac-surge-clash-singbox-comparison"]
  },
  {
    rank: 5,
    id: "liulianyun",
    name: "榴莲云",
    tagline: "大流量抗封锁 • 晚高峰大带宽主力站",
    badge: "大流量推荐",
    speed: "790 Mbps",
    latency: "45 ms (新加坡/日本)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥24.0/月",
    coupon: "ll88",
    established: "2024",
    packageDetail: "月付24元140GB；年付特惠96元/年（60GB/月，折合8元/月）",
    features: [
      "月付 24 元享 140GB 超大专线流量",
      "新一代 VLESS 强伪装抗干扰协议",
      "支持 Clash Verge、Sing-box、小火箭全兼容",
      "专属优惠码【ll88】"
    ],
    affBase64: "aHR0cHM6Ly9tb2Zhbjg4LmxpdWxpYW55dW5hZmYuY29tLyMvP2NvZGU9RVRzUUJTdVI=",
    metaDescription: "2026 榴莲云机场评测：晚高峰 790 Mbps 带宽与 45ms 新加坡/日本延迟实测分析，详解月付 ¥24/140GB 大流量专线套餐性价比、VLESS 协议多端兼容情况、专属优惠码 ll88 使用说明、客观优缺点及为什么建议先月付验证再续费。",
    reviewSummary: "榴莲云的核心卖点是月付单价对应的流量额度较高（¥24/140GB），适合多设备共用、流量消耗略大的家庭或远程办公用户。",
    pros: [
      "基础月付包给到 140GB，单 GB 专线流量成本相对划算",
      "全主流客户端兼容，VLESS 协议在多端运行稳定",
      "新加坡与日本线路延迟约 45ms，满足日常高清视频与会议"
    ],
    cons: [
      "相比榜单前三位，延迟略高几毫秒，对极度敏感的竞技联机游戏非首选",
      "新手首次订阅仍需先月付验证本地宽带兼容性"
    ],
    bestFor: "多设备共享、月流量消耗在 100–140GB 之间的办公与影音用户。",
    avoidIf: "追求极端低 Ping（30ms 内）的外服竞技游戏玩家。",
    unlockNote: "新加坡/日本主力节点适合日常流媒体与海外网页加速。",
    recommendedGuideSlugs: ["sing-box-full-guide", "clash-verge-tutorial", "vless-hysteria2-tuic-protocols"]
  },
  {
    rank: 6,
    id: "shenxing",
    name: "神行加速",
    tagline: "全专线低延迟 • 游戏联机与外贸加速",
    badge: "低延迟推荐",
    speed: "750 Mbps",
    latency: "43 ms (香港/韩国)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥23.0/月",
    coupon: "xs0077",
    established: "2024",
    packageDetail: "月付23元120GB；年付特惠96元/年（60GB/月，折合8元/月）",
    features: [
      "境内直达专线不过墙，超低网络抖动",
      "支持 Steam、Epic 游戏下载与联机加速",
      "客服 7×24 小时工单与 Telegram 群快速响应",
      "专属优惠码【xs0077】"
    ],
    affBase64: "aHR0cHM6Ly92aXBtb2ZhbjAxLnNoZW54aW5nYWZmLmNvbS8jLz9jb2RlPW5uNG9od25L",
    metaDescription: "2026 神行加速机场评测：聚焦香港/韩国低延迟 IEPL 专线与外贸/游戏场景，分析 750 Mbps 带宽与 43ms 延迟表现、Steam 与 Epic 下载加速体验、专属优惠码 xs0077 详情、工单支持情况以及客观优缺点与月付防跑路提醒。",
    reviewSummary: "神行加速在香港与韩国方向节点表现稳定，搭配专线低抖动特性，对游戏商店下载、外贸后台访问和日常跨国通讯比较友好。",
    pros: [
      "港/韩专线延迟低、丢包率低，Steam 与 Epic 下载提速明显",
      "提供工单与 Telegram 群双重支持，出现节点波动便于及时查公告",
      "全专线架构在晚高峰时段能保持较稳定的连接可用性"
    ],
    cons: [
      "带宽上限（750 Mbps）相对榜单顶部略低，但对 4K 与日常办公绰绰有余",
      "仍需避免将外服竞技高对抗游戏完全等同于专用游戏加速器"
    ],
    bestFor: "港/韩方向外贸业务、需要加速 Steam/Epic 更新及低抖动办公人群。",
    avoidIf: "专门打国服/外服电竞比赛且要求专用 UDP 游戏通道的用户。",
    unlockNote: "常规港/韩/新节点延迟友好，外贸与日常查资料表现稳定。",
    recommendedGuideSlugs: ["iplc-vs-bgp-transit-differences", "tiktok-ecommerce-residential-ip-guide", "openwrt-passwall-bypass-gateway"]
  },
  {
    rank: 7,
    id: "kexin",
    name: "可信云",
    tagline: "IPLC/IEPL 混合双专线 • 新手超低门槛体验",
    badge: "入门性价比首选",
    speed: "720 Mbps",
    latency: "38 ms (深港专线)",
    lineType: "IPLC/IEPL 专线",
    protocols: ["VLESS", "IPLC专线"],
    price: "¥15.0/月",
    coupon: "kkk333",
    established: "2024",
    packageDetail: "月付小包15元60GB；基础版25元150GB；年费礼包96元/年（60GB/月）",
    features: [
      "仅需 15 元/月超低门槛上车顶级专线",
      "深港 IPLC 专线骨干网，晚高峰测速表现抢眼",
      "轻量小包适合轻度学术查资料与出海办公",
      "专属优惠码【kkk333】"
    ],
    affBase64: "aHR0cHM6Ly9ldmVyZXR0NzYyMy5rb3NpbmdhZmYuY29tLyMvP2NvZGU9TUFiUFJtN0o=",
    metaDescription: "2026 可信云机场怎么样？详解 ¥15/60GB 月付入门小包与 ¥25/150GB 基础版差异，分析深港 IPLC/IEPL 双专线 720 Mbps 带宽与 38ms 延迟表现，附专属优惠码 kkk333、适合/不适合人群与新手避坑建议。",
    reviewSummary: "可信云提供了 15 元/月起的小包入口，适合第一次尝试专线机场、不想一上来买大套餐的新手，深港方向延迟约 38ms。",
    pros: [
      "15 元/月小包试错成本极低，满意后再升级 150GB 基础版",
      "深港方向 IPLC/IEPL 混合专线，延迟表现优于不少同价位中转站",
      "轻量套餐很适合作为第二家冷备用订阅"
    ],
    cons: [
      "15 元小包仅含 60GB，不适合天天看 4K 视频的重度流量用户",
      "部分热门节点晚高峰负载高于旗舰高价专线站"
    ],
    bestFor: "首次购买专线的新手、学术查资料用户及寻找低价冷备用的群体。",
    avoidIf: "每月稳定消耗超过 200GB 流量的重度影音与下载用户。",
    unlockNote: "适合日常查资料、AI 对话与轻中度流媒体观看。",
    recommendedGuideSlugs: ["shadowrocket-ios-tutorial", "clash-verge-tutorial", "proxy-connection-reset-dns-troubleshooting"]
  },
  {
    rank: 8,
    id: "sujie",
    name: "速界",
    tagline: "IEPL 极速版专线 • 超值年付大礼包",
    badge: "年付超值推荐",
    speed: "680 Mbps",
    latency: "46 ms (香港/新加坡)",
    lineType: "IEPL 专线",
    protocols: ["VLESS", "IEPL专线"],
    price: "¥15.0/月",
    coupon: "sss1111",
    established: "2024",
    packageDetail: "体验月付15元50GB；极速版25元150GB；年付90元/年（70GB/月）",
    features: [
      "年付仅 90 元享 70GB/月大流量专线",
      "多点落地冗余，敏感时期自动切流无感切换",
      "全端订阅一键拉取，新手 3 分钟极速上手",
      "专属优惠码【sss1111】"
    ],
    affBase64: "aHR0cHM6Ly9weWdsbGMuc3BlZWR3b3JsZGFmZi5jYy8jLz9jb2RlPWYzZlJwQmZY",
    metaDescription: "2026 速界机场深度评测：分析 680 Mbps 晚高峰带宽、46ms 香港/新加坡延迟表现及 ¥15/50GB 体验月付与 ¥90/年活动包差异，提供专属优惠码 sss1111、多点落地优缺点对比，以及为何务必先月付验证再考虑长期续费的风险提示。",
    reviewSummary: "速界以 15 元体验包和 90 元/年（70GB/月）活动包作为差异化卖点，适合先用月付验证本地网络后再决定是否长期续费的用户。",
    pros: [
      "入门体验月付仅 ¥15/50GB，验证本地宽带速度压力小",
      "多点落地冗余设计，对主流客户端订阅拉取兼容性不错",
      "极速版 ¥25/150GB 流量档位也处于主流性价比范围"
    ],
    cons: [
      "年付折算虽便宜，但行业铁律是先月付观察，切忌盲目直接上车年付",
      "实测峰值带宽（680 Mbps）在榜单中属于偏中游水平"
    ],
    bestFor: "希望先低成本月付试水、确认稳定后再做备用或长期订阅的用户。",
    avoidIf: "追求极致千兆测速上限的用户。",
    unlockNote: "日常浏览、查资料、常规高清视频可满足，重度解锁需求建议实测。",
    recommendedGuideSlugs: ["clash-verge-tutorial", "sing-box-full-guide", "iplc-vs-bgp-transit-differences"]
  },
  {
    rank: 9,
    id: "bianyuan",
    name: "边缘节点",
    tagline: "2026 纯血新一代 IPLC 专线 • 沪日深港全覆盖",
    badge: "2026 新锐专线",
    speed: "650 Mbps",
    latency: "37 ms (沪日专线)",
    lineType: "IPLC 专线",
    protocols: ["VLESS", "IPLC纯专线"],
    price: "¥15.0/月",
    coupon: "xk808",
    established: "2026",
    packageDetail: "限时月付15元50GB；标准22元120GB；年付98元/年（45GB/月）",
    features: [
      "2026 新锐纯血 IPLC 专线集群，不混杂任何劣质直连",
      "沪日专线延迟低至 28ms，直连日本机房",
      "全节点解锁 ChatGPT-4o 与 Netflix 4K",
      "专属优惠码【xk808】"
    ],
    affBase64: "aHR0cHM6Ly93ZXAuZWRnZW5vdmFhZmYuY29tLyMvP2NvZGU9bnIya2RsNjg=",
    metaDescription: "2026 边缘节点机场评测：作为 2026 新锐 IPLC 专线站，实测沪日专线延迟与 650 Mbps 带宽表现，解析限时 ¥15/50GB 月付套餐、专属优惠码 xk808、ChatGPT/Netflix 解锁情况及新站观察期避坑建议。",
    reviewSummary: "边缘节点是 2026 年上线的新锐 IPLC 专线站，亮点在于沪日专线方向延迟表现不错，但由于上线时间极短，更适合以月付小包作为观察期备选。",
    pros: [
      "沪日、深港方向 IPLC 专线延迟表现突出，适合华东/华南用户",
      "限时月付 ¥15/50GB 门槛低，便于先做观察期测试",
      "支持主流 VLESS 客户端，接入成本低"
    ],
    cons: [
      "2026 年刚上线的新站，运营周期短，缺乏长期抗风波历史验证",
      "峰值带宽（650 Mbps）和年付月流量（45GB）偏轻量"
    ],
    bestFor: "华东地区偏爱沪日低延迟路线、且愿意以月付小包测试新锐专线的玩家。",
    avoidIf: "只信任运营 2 年以上老牌主力站、不愿承担新站波动风险的用户。",
    unlockNote: "新站节点解锁策略变动相对频繁，使用 AI 工具时建议留意节点公告。",
    recommendedGuideSlugs: ["mac-surge-clash-singbox-comparison", "vless-hysteria2-tuic-protocols", "chatgpt-netflix-unlock-airport"]
  },
  {
    rank: 10,
    id: "kuaili",
    name: "快狸",
    tagline: "2026 新上线专线小包 • 轻量备用神机",
    badge: "2026 轻量备选",
    speed: "610 Mbps",
    latency: "48 ms (香港/美国)",
    lineType: "IPLC/专线",
    protocols: ["VLESS", "IPLC专线"],
    price: "¥15.0/月",
    coupon: "—",
    established: "2026",
    packageDetail: "月付小包15元30~50GB；年付120元/年（折合10元/月 30~50GB）",
    features: [
      "适合作为备用冷订阅或偶尔查资料学术人群",
      "纯净商用出口，GitHub / Google 搜索无验证码",
      "简单纯粹，无任何繁琐套路套餐",
      "月付 15 元起，折合仅 10 元/月"
    ],
    affBase64: "aHR0cHM6Ly9mYW54aWFvYmluLmt1YWlsaWFmZi5jb20vIy8/Y29kZT1NT0QzSmJnMg==",
    metaDescription: "2026 快狸机场评测：定位轻量冷备用的 2026 新上线 IPLC 专线小包，分析 610 Mbps 带宽与 48ms 香港/美国延迟表现，拆解 ¥15/30–50GB 月付套餐适合人群、Google/GitHub 商用出口优点以及新站观察期风险与避坑建议。",
    reviewSummary: "快狸定位非常明确：轻量、简单的备用专线小包，适合已经有主力机场但需要一个低成本第二订阅以防失联的用户。",
    pros: [
      "套餐结构简单透明，15 元/月起即可作为防失联第二订阅",
      "商用出口访问 Google / GitHub 验证码触发相对少",
      "不需要为用不完的大额月流量买单"
    ],
    cons: [
      "2026 新上线且暂无专属优惠码，运营稳定性仍需时间观察",
      "月流量仅 30–50GB，不适合作为高频看 4K 视频的主力站"
    ],
    bestFor: "已有主力高速专线、只想低成本多备一条冷订阅防止突发断连的用户。",
    avoidIf: "打算作为全家人多设备唯一主力大流量机场使用的用户。",
    unlockNote: "更建议用于网页检索、学术查阅、收发邮件与 GitHub 备用访问。",
    recommendedGuideSlugs: ["proxy-connection-reset-dns-troubleshooting", "shadowrocket-ios-tutorial", "clash-verge-tutorial"]
  }
];
