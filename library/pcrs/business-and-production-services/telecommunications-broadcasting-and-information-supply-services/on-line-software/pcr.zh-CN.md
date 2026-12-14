---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-software
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 在线软件

## 1. 范围与适用性

UN CPC3.0 84392包括拟在线执行的软件，但不含游戏软件；排除软件下载84341/84342、在线游戏84391及在线博彩96921。所选供应产品有证据属于84392时，覆盖实际非游戏在线软件功能，跨受支持生产力、商务、专业、教育、分析、开发及其他用途。不按品牌、浏览器、订阅、架构、编程语言或文件大小缩界。薄客户端/接口或混合组件须实际执行/依赖边界，仅联网不将离线下载产品变为本类。

UN83152除技术流送基础设施外，还明确包括中央托管租用应用，不论是否定制/集成，含办公套件及SaaS/FaaS。83159包括机柜托管/存储/数据管理及云基础设施/PaaS/IaaS。因此原文不建立普遍软件与硬件二分，也不将全部SaaS/终端应用判为84392。应结合全部相关注释核对实际供应功能、合同、权益、运营责任及组合阶段。中央托管租赁/SaaS组合即使用户执行在线软件工作，也可能与83152重叠。未解决混合/重叠分类保留语义复核，不排空全部84392也不吞并83152。本方法建模所选在线软件功能，不接受分类映射。来源：`unsd-cpc3-2025`，PDF418–419、441–442。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-software |
| classification_refs | CPC3.0 84392; `unsd-cpc3-2025` |
| covered_products | 有受支持84392适用性的实际在线执行非游戏软件功能，含免费/付费/广告支持及交互/批处理/接口路线 |
| excluded_products | 下载84341/84342、在线游戏84391、在线博彩96921，不自动纳入重叠83152/83159托管/租赁/基础设施供应 |
| representative_product | 一个同质任务终局、逻辑工作区执行小时或实际提供期限在线功能访问单位 |
| production_route | 原创/复用软件→构建/发布/更新→真实后端执行/状态/存储及界面/接入→声明结果端点或受支持执行/访问；必需支持及实体生命周期 |
| market_state | 实际产品/版本/功能/工作负载及质量/权益，声明端点、业务期间及分类评估 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 严格选profile_task、profile_execution_hour或profile_term_access之一；请求、供应商调用、用户小时及任务终局是不同功能 |
| How much | 1个画像特定Item(s)，D为合格唯一终局、具证工作区执行秒/3600或同质期限等效量 |
| How well | 产品/功能/版本、输入复杂度/大小/工作负载、输出/提交/交付检查点、质量/精度/新鲜度/时延/可用性、工作区容量/并发、权益/支持及分类证据 |
| How long or cycle | 实际任务/请求/群组终局及支持闭合、声明执行状态/窗口或提供期限/日历约定，具有真实UTC/时区边界 |
| reference_flow_link | `online_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 在线非游戏软件业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 所选画像及时间模式；实际供应产品/合同及84392与83152/83159/下载/游戏评估；功能/版本/特征；输入/输出/工作负载/质量层；语义完整或执行状态谓词及端点；请求/任务/工作区/幂等键；并发/重试/缓存/后台/取消；同质提供期限/席位/容量/日历；W/群组/资源窗口；承诺支持/保留闭合；实际后端/供应商/客户端及可选下游使用范围；原创/更新复用、完整闲置池、寿命/质量/去向缺口 |

各限定信息须在元数据或等效字段声明。计数是一个声明业务单位的尺度，不是已核验在线软件产品身份或时间单位UUID。每小时3600秒是精确时间定义，不是能耗或生产率因子。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_task | online_service | 物品数量 | Item(s) | 一个同质声明软件任务/结果，如指定已保存文档操作、已提交事务或完整分析任务，须确切输入/工作负载/精度及承诺输出端点。D计满足预先声明语义检查点的唯一真实任务标识/幂等终局，不计前端请求、HTTP200、排队准入、CPU退出或嵌套函数调用。服务器提交与交付可用结果是不同端点/层；承诺交付/持久化时须兑现。同语义结果重试去重，具证有意新任务按实际政策计。部分流程不等于完整流程，除非其本身为声明功能。不推断人阅读、审批或业务生产率。 |
| profile_execution_hour | online_service | 物品数量 | Item(s) | 一个逻辑软件工作区/实例在指定功能/工作负载/容量/质量层具证合格在线执行状态的小时。D=Σ工作区duration(union(合格真实执行区间))/3600，采用实际墙钟秒；同工作区重叠标签/连接不增加小时。按应用/客户端/服务器证据声明交互/处理/后台及闲置/暂停/弃置状态规则，不仅用登录/打开页面时长或CPU时间。排除的闲置仍保留资源分子。不同并发工作区须真实标识/容量，不虚构用户。这是技术工作区时间，不是人工作/注意、终局数或供应商虚拟处理器小时。 |
| profile_term_access | online_service | 物品数量 | Item(s) | 一个具有受支持分类、同质提供期限/日历定义、席位/工作区/容量/目录/质量的实际在线功能访问/就绪期限，不是独立许可。D=Σ同权益W内合格区间并集/具有UTC端点的实际提供期限时长。不将月/年提供项相加为等量1；同种约定内自然日历日期长度差异保留，不固定365日年。保留有效预留闲置/中断及到期支持，剔除生效取消区间，绝不以正常运行时长替代或假定执行。分子覆盖匹配合格W资源区间及软件份额，不以完整期限资源除部分观测D。 |
| event_temporal_modes | task and execution cohorts | 画像特定计数 | Item(s) | 选择complete_cohort或period_throughput。完整C含W内启动的全部准入合格任务/会话或完整指定有限群组，含失败/零输出尝试；D用其全部期间自身合格终局/时长，分子含全部匹配历史软件、准备/持有、执行/客户端/结果及承诺必需支持。各成员须真实具证终局，承诺功能内全部必需支持/保留义务已闭合。截止不是失败/完成，未知/开放/删失终局或未闭合支持仅可部分/期间/情景报告，绝不因披露变完整。期间吞吐仅同W资源及输出/时长，附期初转入/期末转出/在制/失败工作桥，标为部分期间比，不称完整每任务生命周期。不年度分子除多期D。 |
| measurement_comparability | all profiles | 功能/质量/画像层 | Item(s) | 选择一种画像及同质功能/特征/版本、输入/输出复杂度、结果精度/新鲜度、端点、容量/并发、权益/支持及时间模式。异质任务/应用或任务数/工作区小时/期限权益不可相加，不无条件请求转结果、调用转任务或时长转人工作。不同指标各用自己的D及核对资源归属，比较须匹配功能/质量/工作负载及客户端/支持/生命周期边界。缓存复用仅有实际必需状态/新鲜度/端点证据时可满足结果，不为零负担。 |
| measurement_units | traffic and electricity | 物理量 | GB; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位。保留实际协议层/接口/上下行/压缩/重试/复位，源站/内容分发/请求副本不是唯一结果。存储GB月、预留实例小时及供应商执行是不同原生投入，不是用户任务。交流终端须实际电压/地域/组合，原生MJ1、kWh3.6换算一次。不采用全球千瓦时每GB/请求/用户小时/函数调用效率因子，不重复信息设备/客户端/设施/电网/发电机能量。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际非游戏在线功能、合同/分类评估、功能/版本及所选画像/群组 |
| starting_condition_role | 具原创/更新及实际执行/支持生命周期的前景在线软件功能 |
| product_classification_scope | CPC3.0 84392 |
| recursive_input_rule | 实际采购同功能组件按范围/版本/阶段仅入一次，不递归重创或重复自有开发/运行 |
| upstream_dataset_requirement | 兼容软件/组件创作、构建/更新/支持、原生计算/存储/平台/网络、实际客户端/公用工程/实体制造及寿命终结 |
| disclosure | 功能/分类重叠及画像、语义/技术终局、全部资源窗口/闲置池、供应商/自有/客户端及必需/可选支持使用、参数/缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_applicability` | 在线功能及托管重叠 | 采用在线非游戏软件完整UN注释及明确83152托管租用应用/SaaS/FaaS和83159业务。同一办公或浏览器标签不足，保留合同/功能证据、混合供应分段及未解决语义复核。方法适用不独立接受84392，也不将全部83152供应改为仅硬件。同一实际供应功能/阶段不得仅因适用性交叠，就在本方法及应用业务供应方法下计为两个最终输出。真实不同合同输出须明确功能分段及一次完整资源分配，否则保留一种所选参考及备选或未解决适用性。 | `unsd-cpc3-2025` |
| `boundary_software` | 原创/复用及更新软件 | 纳入实际设计/编码/评审、采购组件、构建/测试/签名/发布、部署/安全修复、文档及支持/出行。历史原创/增量B_c先按真实制作窗口计量、有日期实体存量/日历寿命/寿命终结及活动建立，再分配至全部版本/产品/受益者。旧/免费/开源代码不为零，不按每请求、租户或代码行重复完整原创。NIST SSDF1.1仅提供限定开发/发布证据语境，不强制认证/协议，也不提供环境因子。 | `itu-l1410-2024`; `nist-ssdf11-2022` |
| `boundary_execution` | 实际应用工作及状态 | 纳入承诺功能内实际后端/接口/数据库/工作进程/加速器/前端/客户端活动及数据上传/状态/副本/结果交付/保留，并按归属纳入失败/重试/取消/排队及后台/系统工作。供应商调用是资源尝试，不自动为业务任务。超出承诺软件功能的实际输入准备或下游用户工作另作声明，不声称生产率/阅读/审批。机器客户端不假定人用户。 | `itu-l1410-2024` |
| `boundary_support` | 必需支持及可选后续 | 主结果含兑现所选承诺功能全部必需资源：适用访问/认证、执行/提交、实际承诺结果端点及必需持久化/保留、可用性/帮助/更新义务。完整群组要求真实终局及这些义务闭合，即使发生于执行返回后。任意后续用户编辑、离线分析或无关未来运营为明确扩展，不是隐藏必需支持之处。持续访问画像用实际合格W区间/到期支持，不以整合同资源除部分期限分母。 | `itu-l1410-2024` |
| `boundary_pools` | 请求前/请求间及闲置池 | 纳入持有代码/发布、预热实例、存储/缓存副本及刷新、连接/安全/控制及零使用工作区/容量预留。按完整有据物理/预留时长权重，将各互斥日历池划分至实际群组/权益、其他功能及明确未完成/未来/未解决桶。归属基线在D前进入所选分子一次，零任务绝不消除。实质剩余阻断完整声明，不虚构未来任务/无限软件寿命，也不只按成功流量分配。 | `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_supply` | 自有及采购生命周期 | 选择完整兼容组件/开发/计算/数据库/平台/存储/内容分发/接入生命周期，或有凭据互斥阶段/资源。保留原生供应商单位/等级/地域及闲置，仅账单不是清单。完整包仅替代一次内含硬件/能耗/制冷/网络/软件/支持/寿命终结，虚拟机/函数角色不增加实体资产。实际遗漏设备/化学品/燃料/废物/污染物/介质均须单独原子卡。真实释放不论许可均入物理平衡，未知数量/介质保留缺口，不默认寿命/重量/能耗或回收收益。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `development` | 在线软件创作、构建及维护 | required | 实际原创、组件及更新软件生命周期，自有或采购 | 前景或兼容供应商生命周期 | 每参考流 |
| `execution` | 实际在线应用执行及持久化 | required | 自有执行资源或兼容互斥供应阶段 | 前景或兼容供应商生命周期 | 每参考流 |
| `delivery` | 客户端界面、访问控制及结果交付 | required | 实际准入软件功能及承诺结果端点 | 前景或兼容供应商生命周期 | 每参考流 |
| `client` | 实际客户端操作及合同必需支持 | required | 与所选功能一致的客户端/网络及必需支持 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 设施、冷却及维护 | conditional | 实际可归属办公/站点及未含供应商供应的自有冷却/供电 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配实体资产退役 | conditional | 未含供应业务的实际自有生命周期去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：在线软件创作、构建及维护 (`development`)

#### 输入

##### 产品流

###### 在线软件开发电力 (`development_electricity`)

实际交流终端，匹配真实开发/执行/支持窗口及无重叠模式/分时计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_development_electricity)
  - 上限：max(H_development_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 development_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件开发便携式电脑 (`developer_laptop`)

实际设计/编码/评审/文档工作站，分配共享产品使用。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件开发便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件开发台式电脑 (`developer_desktop`)

实际独立工作站，不按开发软件角色增一台机器。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件开发台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件构建及测试服务器 (`build_server`)

实际持续集成/构建/测试硬件，容器/执行器/虚拟机共享物理存量。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件构建及测试服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件客户端测试智能手机 (`test_phone`)

其他已计客户端存量以外实际移动/浏览器兼容性测试硬件。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端测试智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件签名硬件安全模块 (`signing_module`)

仅实际独立签名/安全设备，不重复托管签名。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件签名硬件安全模块
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 许可文档处理软件组件供应业务 (`document_component`)

实际有标识组件/版本及权益，含上游开发/支持，不假定每个应用都有；calc_software。

- 选定流：许可文档处理软件组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可数据库引擎软件组件供应业务 (`database_component`)

实际组件/版本，与供应商数据库运营及用户存储数据分开；calc_software。

- 选定流：许可数据库引擎软件组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可数值求解软件组件供应业务 (`solver_component`)

条件性实际数值/专业/分析组件，具有上游创作及更新范围；calc_software。

- 选定流：许可数值求解软件组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可身份中间件软件组件供应业务 (`identity_component`)

实际认证/身份组件/版本，完整采购代码生命周期替代重叠自有创作；calc_software。

- 选定流：许可身份中间件软件组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 委托在线软件开发业务 (`contract_development`)

实际供应商原生开发小时及项目/团队/资源生命周期，不由成本转电力；calc_suppliers。

- 选定流：委托在线软件开发业务
- 流属性/单位：开发业务时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_contract_development)
  - 上限：max(H_contract_development)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 contract_development
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铁路旅客运输业务 (`development_rail`)

实际开发/支持行程范围，不按每执行一趟；calc_transport。

- 选定流：铁路旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 小客车运输业务 (`development_road`)

实际动力/乘员/路线，不重复完整运输加燃料；calc_transport。

- 选定流：小客车运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_development_road)
  - 上限：max(H_development_road)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 development_road
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际在线应用执行及持久化 (`execution`)

#### 输入

##### 产品流

###### 在线应用执行电力 (`execution_electricity`)

实际交流终端，匹配真实开发/执行/支持窗口及无重叠模式/分时计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_execution_electricity)
  - 上限：max(H_execution_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 execution_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线应用执行服务器 (`application_server`)

实际实体服务器上的网页/接口/工作进程/数据库角色，虚拟角色不增加机器。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线应用执行服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 图形处理加速板 (`accelerator_board`)

条件性受支持工作负载实际独立图形处理板，所选完整服务器总成已含时排除。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：图形处理加速板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线应用持久存储设备 (`execution_storage`)

实际独立存储总成，含用户/任务状态、副本及保留，不重复内含硬盘。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线应用持久存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线执行站点路由器 (`execution_router`)

完整供应商包之外实际自有应用网络设备。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线执行站点路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_execution_router)
  - 上限：max(H_execution_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 execution_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件站点以太网电缆 (`site_cable`)

实际实体电缆长度/配置，不是路线或纤芯距离。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件站点以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留在线应用虚拟机业务 (`hosted_compute`)

实际原生实例小时及虚拟处理器/内存/地域/配置，保留零使用容量及完整/互斥生命周期；calc_suppliers。

- 选定流：预留在线应用虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 托管应用数据库实例业务 (`managed_database`)

实际供应商原生数据库实例小时、存储/副本/可用性及阶段覆盖，排除已含计算/存储；calc_suppliers。

- 选定流：托管应用数据库实例业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 托管函数执行业务 (`function_execution`)

实际供应商原生函数调用单位、内存/运行时/地域及冷启动/闲置生命周期范围。尝试/重试/嵌套函数为资源工作量，不各自计一个完整用户任务；calc_suppliers。

- 选定流：托管函数执行业务
- 流属性/单位：执行次数 / execution
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 托管在线应用对象存储业务 (`hosted_storage`)

实际原生存储GB月及副本/等级/保留和真实部分日历月约定，不是流量GB；calc_suppliers。

- 选定流：托管在线应用对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 预留在线应用平台业务 (`reserved_platform`)

实际平台小时/容量及原生生命周期和零使用就绪，按实际83152/83159重叠规则判断供应合同，不自动作本参考；calc_suppliers。

- 选定流：预留在线应用平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：客户端界面、访问控制及结果交付 (`delivery`)

#### 输入

##### 产品流

###### 在线软件界面及结果交付电力 (`delivery_electricity`)

实际交流终端，匹配真实开发/执行/支持窗口及无重叠模式/分时计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_electricity)
  - 上限：max(H_delivery_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件前端服务器 (`frontend_server`)

仅实际独立前端/权益/结果服务器，不重复应用服务器角色。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件前端服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件界面缓存服务器 (`cache_server`)

完整内容分发/供应商范围以外实际独立边缘/会话缓存。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件界面缓存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 内容分发网络在线软件界面交付业务 (`cdn_delivery`)

实际原生出口GB/协议层/地域及请求/缓存/闲置覆盖，界面资源交付不是应用任务完成；calc_suppliers。

- 选定流：内容分发网络在线软件界面交付业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 在线软件互联网转接传输业务 (`transit`)

重叠前端/托管/内容分发/接入包以外实际原生转接，不是唯一结果副本之和；calc_suppliers。

- 选定流：在线软件互联网转接传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 在线软件互联网链路预留业务 (`reserved_link`)

实际链路小时及端点/带宽/质量，含预留闲置，与完整网络供应互斥；calc_suppliers。

- 选定流：在线软件互联网链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 在线非游戏软件业务，声明功能画像 (`online_service`)

一种所选同质完整任务结果、逻辑工作区执行小时或实际期限功能访问单位。画像及输出检查点不同，请求、供应商调用及用户工作不等价。

- 选定流：在线非游戏软件业务，声明功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：实际客户端操作及合同必需支持 (`client`)

#### 输入

##### 产品流

###### 在线软件客户端操作电力 (`client_electricity`)

实际交流终端，匹配真实开发/执行/支持窗口及无重叠模式/分时计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_client_electricity)
  - 上限：max(H_client_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 client_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件客户端台式电脑 (`client_desktop`)

实际客户端呈现/控制/数据传输及必需结果使用，不自动为完整用户工作日。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件客户端便携式电脑 (`client_laptop`)

实际兼容客户端及其他/离线工作负载份额。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件客户端智能手机 (`client_phone`)

实际移动/网页客户端，网络类别按实际固定无线局域网/移动业务。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件客户端平板电脑 (`client_tablet`)

条件性受支持应用界面的实际平板。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端平板电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件接口客户端服务器 (`client_machine_server`)

完整供应商范围以外实际机器间/接口客户端硬件，不假定人用户。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件接口客户端服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件客户端场所路由器 (`client_router`)

未含完整接入包的实际客户设备，不按每请求一个路由器。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件客户端场所路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_client_router)
  - 上限：max(H_client_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 client_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件固定互联网接入预留业务 (`fixed_access`)

实际固定连接小时/等级/路线及生命周期，具有有理由软件份额/闲置基线；完整包替换内含客户设备/网络；calc_suppliers。

- 选定流：在线软件固定互联网接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fixed_access)
  - 上限：max(H_fixed_access)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 fixed_access
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件移动数据传输业务 (`mobile_access`)

实际供应商原生移动GB/协议层/质量及生命周期，不是采购额度或完整任务；calc_suppliers。

- 选定流：在线软件移动数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 在线软件移动接入预留业务 (`mobile_reservation`)

条件性原生接入小时，保留实际预留容量/覆盖/就绪，仅与完整移动数据生命周期互斥时适用；calc_suppliers。

- 选定流：在线软件移动接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：设施、冷却及维护 (`facilities`)

#### 输入

##### 产品流

###### 在线软件设施结构钢 (`site_steel`)

实际设施结构净存量，不重复完整建筑。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线软件基础混凝土 (`site_concrete`)

实际可归属基础净存量。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：在线软件基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

仅实际铅酸备用体系/净存量，其他化学体系须不同卡片。 采用匹配资源窗口实际实测存量及有据日历寿命；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 轻型商用车辆运输业务 (`maintenance_transport`)

分别记录实际初始资产部署、观测期间维护及回收阶段；calc_transport。

- 选定流：轻型商用车辆运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 柴油 (`backup_diesel`)

由燃料平衡确定实际备用发电机柴油，与采购发电电力互斥；calc_utilities。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线软件冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：在线软件冷却自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷制冷剂（R134a） (`r134a_input`)

仅单独采购散装R134a补充，或有独立证据且未含设备LCI的设备阶段充注。完整设备LCI已含工厂预充仅为内含库存带入，不再作为本卡散装投入。其他制冷剂须不同卡片；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷制冷剂（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 回收可用R134a制冷剂 (`r134a_product`)

仅具有可用规格及接收方证据的外部转移产品，替代废物分类仅计一次，不自动计避免生产收益；calc_cooling。

- 选定流：回收可用R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product)
  - 上限：max(H_r134a_product)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部处理的冷却排污废水 (`cooling_blowdown`)

仅转送明确外部废水处理的废溶液，直接环境排放不是本废物流；calc_cooling。

- 选定流：送外部处理的冷却排污废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送回收的废R134a制冷剂 (`r134a_waste`)

实际外部送回收废物批次，不与可用返还产品或内部回收同批重复；calc_cooling。

- 选定流：送回收的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 向空气排放的化石二氧化碳 (`combustion_co2`)

实际向空气化石燃烧，采用测量或有据燃料碳平衡；44/12为二氧化碳/碳质量化学计量推导，不是ITU排放因子；calc_utilities。

- 选定流：向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却向空气排放的水蒸气 (`water_vapour`)

实际向空气水组分蒸发，与夹带液态飘水分开；calc_cooling。

- 选定流：冷却向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却飘水向空气排放的液态水 (`water_drift`)

实际飘水水组分千克进入空气，溶质须实际独立基本流卡，不隐藏于水质量；calc_cooling。

- 选定流：冷却飘水向空气排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却向地表淡水排放的液态水 (`water_discharge`)

按有证实际直接向地表淡水排放的水组分千克计，不论许可/合规状态，含未获准或意外释放。适用时另记合规信息。未知数量或受纳介质保持明确未解决释放/平衡缺口，绝不视为零或自动归入本淡水流。其他受纳水体及实际溶质/污染物须独立基本流卡，外送废水处理转移仍为废物流；calc_cooling。

- 选定流：冷却向地表淡水排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_discharge)
  - 上限：max(H_water_discharge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_discharge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的1,1,1,2-四氟乙烷（R134a） (`r134a_air`)

完整设备加钢瓶边界实际测量/平衡得到的R134a向空气释放；calc_cooling。

- 选定流：向空气排放的1,1,1,2-四氟乙烷（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

### 过程：匹配实体资产退役 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 退役在线软件开发便携式电脑 (`retired_developer_laptop`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件开发便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_developer_laptop)
  - 上限：max(H_retired_developer_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_developer_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件开发台式电脑 (`retired_developer_desktop`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件开发台式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_developer_desktop)
  - 上限：max(H_retired_developer_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_developer_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件构建及测试服务器 (`retired_build_server`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件构建及测试服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_build_server)
  - 上限：max(H_retired_build_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_build_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端测试智能手机 (`retired_test_phone`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端测试智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_test_phone)
  - 上限：max(H_retired_test_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_test_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件签名硬件安全模块 (`retired_signing_module`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件签名硬件安全模块
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_signing_module)
  - 上限：max(H_retired_signing_module)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_signing_module
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线应用执行服务器 (`retired_application_server`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线应用执行服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_application_server)
  - 上限：max(H_retired_application_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_application_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役图形处理加速板 (`retired_accelerator_board`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役图形处理加速板
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_accelerator_board)
  - 上限：max(H_retired_accelerator_board)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_accelerator_board
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线应用持久存储设备 (`retired_execution_storage`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线应用持久存储设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_execution_storage)
  - 上限：max(H_retired_execution_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_execution_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线执行站点路由器 (`retired_execution_router`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线执行站点路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_execution_router)
  - 上限：max(H_retired_execution_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_execution_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件站点以太网电缆 (`retired_site_cable`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件站点以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_cable)
  - 上限：max(H_retired_site_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件前端服务器 (`retired_frontend_server`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件前端服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_frontend_server)
  - 上限：max(H_retired_frontend_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_frontend_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件界面缓存服务器 (`retired_cache_server`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件界面缓存服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_cache_server)
  - 上限：max(H_retired_cache_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_cache_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端台式电脑 (`retired_client_desktop`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端台式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_desktop)
  - 上限：max(H_retired_client_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端便携式电脑 (`retired_client_laptop`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_laptop)
  - 上限：max(H_retired_client_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端智能手机 (`retired_client_phone`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_phone)
  - 上限：max(H_retired_client_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端平板电脑 (`retired_client_tablet`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端平板电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_tablet)
  - 上限：max(H_retired_client_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件接口客户端服务器 (`retired_client_machine_server`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件接口客户端服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_machine_server)
  - 上限：max(H_retired_client_machine_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_machine_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件客户端场所路由器 (`retired_client_router`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件客户端场所路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_router)
  - 上限：max(H_retired_client_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件设施结构钢 (`retired_site_steel`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_steel)
  - 上限：max(H_retired_site_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线软件基础混凝土 (`retired_site_concrete`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役在线软件基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_concrete)
  - 上限：max(H_retired_site_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定式铅酸备用蓄电池 (`retired_backup_battery`)

仅匹配实体资产/群组；实测原生质量及一致生命周期/事件模式；calc_retirement。

- 选定流：退役固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_backup_battery)
  - 上限：max(H_retired_backup_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_software` | 原创/更新及复用组件 | 优先专用项目/版本记录。历史B_c含复用前真实开发/构建/测试/支持实体资源。资源至项目及项目至版本/产品/受益者划分分别在完整总量上应用一次，最终合并归属仅除匹配D一次。软件复用不是硬件日历寿命。采购完整代码/开发替代重叠自有创作，费用/代码行/请求数不是默认环境驱动量，有理由代理须不确定性/敏感性。 | `itu-l1410-2024` |
| `allocation_execution` | 租户/任务及固定/变量资源 | 优先专用资源追踪/计量，再采用有理由工作负载/容量时长/保留或预留键和全部受益者。将各完整预热/闲置/请求前/请求间存储/控制/计算池划分至所选群组/权益、其他功能及明确未解决/在制桶，变量活动为零时归属基线仍进入单位分子。保留失败/重试/排队/取消/后台工作，不只成功任务。未解决实质池阻断完整声明，不虚构未来结果消纳。 | `itu-l1410-2024` |
| `allocation_supply` | 供应商、客户端及硬件去向 | 完整供应阶段仅替代一次内含硬件/供电/制冷/网络/软件/支持/寿命终结，原生阶段及共享客户端/虚拟机硬件互斥。日历资本用实际资源窗口交集，任务/会话使用是相对全部其他/离线工作的独立有据份额。任务取消、软件删除或账户到期不是实体硬件退役，同一资产同一阶段模型生命周期寿命终结及实测期处置是不同一致备选模式，绝不叠加。不自动计回收/再生/避免出行/生产率收益。 | `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | execution; delivery; client | 语义任务、执行状态或访问区间 | 合同/应用/客户端/服务器终局及状态记录 | 实际供应产品及83152/83159重叠评估；画像/模式；应用/功能/版本/特征；输入大小/复杂度及结果质量/新鲜度/精度/端点；任务/幂等/尝试/提交/交付键；真实成功/失败/取消/开放/删失终局；工作区/实例/并发；实际合格执行/闲置/后台状态/时间戳；同质提供期限/席位/目录/容量/日历及W/UTC区间；必需支持/保留义务及各成员闭合；D | 验证语义终局及承诺端点/持久化，不仅HTTP/排队/CPU完成。去重重试/嵌套调用及同工作区重叠，保留全部资源尝试。执行区间须实际应用状态证据，不表示人注意。完整群组须各真实终局及必需支持闭合，截止不是失败，未解决仅可部分/情景。访问用实际合格同期限W并集 | Item(s); wall s; calendar time | 逐请求/状态/终局/支持事件及期限变化 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_software` | development; execution; delivery | 历史原创/更新及复用受益者 | 项目/组件/版本及有日期实体活动记录 | 原创/复用/增量项目/版本；实际历史设计/构建/测试/发布/安全/支持窗口；计量、资产在役日期/存量/寿命/寿命终结/出行；采购组件/供应商阶段；全部版本/产品/受益者及投入/复用份额；必需承诺支持及无关未来工作 | 先按真实制作日期建立实体B_c再分配复用份额，当前业务W绝不裁历史创作。资源至项目及项目至受益者是不同完整划分，不重复硬件摊销；完整采购开发及自有工作互斥。投入及金额是记录/代理，不是实体排放/能量 | Item(s); effort-h; physical units | 逐项目/版本/更新及源资源窗口 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_energy` | development; execution; delivery; client | 实际后端/客户端/设施能量及份额 | 校准分时/模式及执行资源记录 | 站点/设备/资源/交流供应；画像资源窗口；分时千瓦时/模式时长/群体；历史制作；后端/客户端/图形处理/数据库/控制/充电/设施/备用边界；失败/重试/排队/后台/预取/缓存/闲置池；全部工作负载/租户/任务/预留权重及份额 | 核对无重叠设备/站点/电网/发电机/供应商计量及代表性实际模式，仅有真实状态/群体证据时积分功率/时长。计量/追踪完整固定及变量池，不只前台请求CPU，不用历史/当前窗口替代或铭牌假定 | kWh; h | 真实匹配窗口内分时/模式/季节 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_assets` | development; execution; delivery; client; facilities | 真实实体存量及日历寿命 | 资产/配置/群组及工程记录 | 资产/型号/总成；净原生Item(s)/千克/实体米；安装/退役/持有日期及互斥存量变化片；真实历史制作或实际画像资源窗口；日历在役交集T/有据寿命L；完整供应商/组成范围及全部受益者份额 | 核对在役/租赁/复用存量及实际实体宿主共享，不按每虚拟机/函数/租户一台机器。在役日历含关机/睡眠/闲置，活跃使用是独立份额，不是寿命。历史软件B_c在复用前用自身制作窗口硬件因子，软件/账户/任务退出不是硬件寿命终结 | Item(s); kg; m; calendar time | 逐存量变化及真实资源窗口 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_suppliers` | development; execution; delivery; client | 原生计算/平台/数据库/网络及闲置 | 供应商原始生命周期、合同/预留及计数 | 供应商/地域/产品/阶段及83152/83159评估；原生开发小时/实例小时/平台小时/函数执行/GB月/GB/接入小时；虚拟处理器/内存/运行时/数据库/存储/等级/并发/副本；冷启动/闲置及真实日历月；全部尝试/流量协议层；完整或部分开发/硬件/能耗/制冷/网络/客户端/支持/寿命终结；全部持有池/受益者/权重及窗口 | 核验原生资源单位/等级及完整供应商阶段范围，选完整供应或有凭据互斥阶段/基线/变量组成。以完整池权重保留闲置/预留/冷启动/失败资源。账单、调用、实例小时及字节不建立语义任务或人工作；其他原生单位须具体原子卡及转换证据 | h; instance-h; execution; GB-month; GB | 逐合同/预留/调用/使用/月及完整池 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_transport` | development; facilities | 开发/支持、部署、维修及回收 | 有日期行程/工单及匹配资产路线 | 阶段/日期/工作/资产/群组；原生旅客/车辆距离/路线/乘员；实际历史/当前资源窗口；初始部署/回收全寿命路线及关联T/L；真实维修及更换部署；供应商覆盖及份额 | 实际开发/支持/维修行程在真实窗口直接计入，不再摊销。资本部署及年度等效回收用匹配资产/群组T/L，实际事件回收须一致制造/寿命终结模式。保留旅客/车辆单位及完整运输/燃料无重叠 | passenger-km; vehicle-km | 逐有日期行程/阶段 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_utilities` | facilities | 备用燃料及排放 | 燃料库存、发电机计量及烟气/碳证据 | 期初/收入/期末/外部转移；柴油千克；发电边界；化石碳分数/氧化率或实测烟气千克；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对全部库存转移及实测使用，不假定排放/含碳分数。发电电力不再作为采购供应加入 按来源核对各股净排放与同边界总量。 | kg; kWh | 逐燃料/使用事件及匹配资源窗口平衡 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |
| `cp_retirement` | retirement | 资产/群组质量及去向 | 校准净称重、群组及处理台账 | 资产/群组/型号/配置；数量或实际实体电缆米；匹配实测千克每件或千克每米；原生结构/电池千克；批量净称重；包装/内含部件；年度等效T/L或实际有日期事件；外部废物/可用/原位/未知去向分数；接收方/处理及供应商覆盖；份额 | 各废物卡匹配资产，选一个实测原生质量桥。分离建模生命周期寿命终结及实际资源窗口事件台账，并与制造/群组时间一致。未知/未回收去向不默认为收集废物或零 | kg; Item(s); physical m; calendar time | 逐实测批次/事件及匹配群组 | 真实历史软件及所选画像窗口：完整全部期间群组、部分同W比或合格期限区间，明确抽样/缺口 | 全部所选项目/功能/画像及实际供应商/自有/客户端资源 | 每参考流 | 原始状态/合同记录、校准计量、完整供应商/池/群组范围及不确定性 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | online_service | profile_task的D=指定提交/结果端点及承诺支持下唯一合格语义任务终局数，重试/嵌套调用不是新任务。profile_execution_hour的D=Σ逻辑工作区合格实际执行墙钟秒并集/3600，不重复重叠标签，不用CPU/用户小时替代。同质profile_term_access的D=Σ同权益合格W区间并集/实际提供期限时长，不混月/年等效项或固定365日。完整群组用整个准入群体、全部期间终局/时长及匹配资源，各成员真实终局和必需支持/保留须闭合，未知/开放/删失/截止仅可部分/期间/情景。部分期间比用同W分子/D及跨期/在制桥。输出固定1Item(s)。 | cp_function | 一个所选功能单位 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_software` | document_component; database_component; solver_component; identity_component; development resources | 各原创/增量B_c先按实际历史设计/构建/测试/支持计量、实体存量×真实源窗口日历T/L、出行及匹配寿命终结建立，再用业务D。资源至项目及项目至全部版本/产品受益者分别在完整总量上划分一次，最终合并归属/D一次。采购完整组件/开发与相同自有工作互斥。完整群组含匹配全部期间B_c/必需支持；访问按证据将软件份额归至合格W功能；部分吞吐仅同W制作并明确历史遗漏，不称完整生命周期。不再摊销B_c硬件，不加已覆盖当前计量。 | cp_software; cp_assets; cp_energy; cp_function | 每参考流具体软件/物理投入 | `itu-l1410-2024` |
| `calc_energy` | development_electricity; execution_electricity; delivery_electricity; client_electricity | 各电力行=Σ(无重叠实测分时电量×一次最终可归属份额)/D，份额前可用实测模式功率×实际状态/群体小时。适用时采用复用前真实历史B_c窗口、全部期间完整群组/执行/支持/持有窗口、合格W访问区间或仅W部分吞吐。将固定/变量预热、闲置、缓存、存储、控制、失败/重试/后台及客户端池核对至全部受益者/剩余，归属基线进入分子一次，不只成功请求CPU。不裁历史至当前W，不重复B_c/完整供应商/客户端/设施或电网/发电机能量。 | cp_energy; cp_software; cp_function | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | developer_laptop; developer_desktop; build_server; test_phone; signing_module; application_server; accelerator_board; execution_storage; execution_router; site_cable; frontend_server; cache_server; client_desktop; client_laptop; client_phone; client_tablet; client_machine_server; client_router; site_steel; site_concrete; backup_battery | 投入=Σ_s(互斥变化片s内净实体Item(s)/千克/米存量×T_s/L_s×一次最终可归属份额)/D。T_s为实际在役日历与真实历史软件窗口、全部期间执行/必需支持群组窗口、合格W访问区间或部分同W期间的交集。L_s为相同单位有据日历寿命，含关机/睡眠/闲置，不用历史年龄或活跃小时。核对宿主/虚拟机/租户角色/集成组成及变化，软件复用与硬件寿命分开，已建B_c不再摊销。同一资产同一阶段模型寿命终结及实测期处置为一致备选模式，绝不叠加；账户关闭/删除不是硬件退役。 | cp_assets; cp_software; cp_function | 每参考流原生实体投入 | `itu-l1410-2024` |
| `calc_suppliers` | contract_development; execution; delivery; fixed_access; mobile_access; mobile_reservation | 各具体原生小时/实例小时/执行/GB月/GB投入=实际匹配窗口数量×一次可归属份额/D。保留原生配置/容量/地域/并发/副本/日历及完整生命周期/分类阶段范围。供应商调用/重试/冷启动是工作量，不是语义终局；预留闲置/持久状态/支持日历池核对全部受益者，不因零任务消除。选完整包或互斥基线/变量/阶段组成，不重复已含自有计算/数据库/存储/客户端/网络/能耗/寿命终结。不由成本/字节/实例/函数转人工作或结果，其他原生单位须独立原子卡/证据。 | cp_suppliers; cp_function | 每参考流原生供应商投入 | `itu-l1410-2024` |
| `calc_transport` | development_rail; development_road; maintenance_transport | 真实源/业务窗口实际有日期开发/支持/维修行程距离×一次份额/D，不再乘T/L。初始资本部署用匹配全寿命路线×关联资产/群组日历T/L×份额/D，更换遵循更换资产。回收用匹配全寿命路线×年度等效T/L，或一致制造/实际事件寿命终结模式下实际有日期路线，绝不两者并计。实际返程/动员一次，旅客/车辆单位分开，不重复完整供应商运输加内含燃料。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生距离 | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | 燃料使用=期初+外部收入-期末-外部转出减燃前泄漏和报废量，核对实际发电机使用。柴油投入=(燃料使用+燃前损失)×一次份额/D。化石二氧化碳=(实测烟气千克或燃料千克×有据化石碳质量分数×有据氧化分数×44/12)×一次份额/D；择一方法。44/12由CO2/C分子质量平衡推导，不是有来源ITU默认排放因子。其他实际燃烧污染物须独立卡片/证据。不重复燃料加采购发电电力。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流千克 | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。记录全部实际水/污染物释放，不论许可/合规状态，含未获准或意外释放；合规另作元数据，不得移除物理平衡项。未知数量/介质保持明确未解决释放/平衡缺口，绝不视零或假定淡水去向。污染物/溶质输出及实际其他受纳水体须独立基本流卡，外送处理废水是废物转移，不是直接淡水排放。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_function | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | 先匹配资产/群组，再选一个互斥净质量桥：直接校准批量净千克；设备Item(s)×匹配实测千克每件；实体站点电缆米×匹配实测千克每米；原生钢/混凝土/铅酸存量千克直接用。不采用固定设备重量、路线/纤芯长度替代或重复内含部件。年度等效生命周期寿命终结：Σ(净存量质量×实际资源窗口日历T/L×有据外部废物去向分数×一次份额)/D，变化片/寿命与制造相同；其建模最终去向，不是实际资源窗口处置。分离可用回收、原位/未回收及未知去向，分数核对至完整存量去向。实际有日期资源窗口退役台账仅在明确一致制造/群组/时间核对后进入，采用实测事件质量×去向×一次份额/D，不再乘T/L。绝不相加两模式或供应商已含寿命终结；实际无退役不消除建模全寿命寿命终结。处理接收方及可用/废物状态须有证据。 | cp_retirement; cp_assets; cp_function | 每参考流各匹配废物千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | online_service | 要求实际供应功能/合同及记录分类评估，含明确83152租用应用/SaaS/FaaS和83159重叠，不按品牌/界面标签。一种同质画像/功能/版本/工作负载/质量/端点/容量/权益/支持层，任务结果、技术工作区小时、访问期限及人工作不可相加。分别验证语义终局/合格状态/实际期限，不无条件由HTTP/请求/调用/时长转换；比较匹配完整功能及客户端/支持/生命周期。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| quality_windows | 历史软件、群组及必需支持 | 历史B_c在复用前按真实软件制作计量/资产/日历/寿命终结建立，不用当前W。完整群组覆盖整个准入群体含失败/零输出及全部期间匹配资源，各真实终局和必需支持/保留须具证闭合。开放/删失/未知/截止仅可部分/期间/情景。部分同W吞吐保留跨期/在制桥，持续访问用合格W区间/内容份额，不以完整期限分子除部分D。必需承诺支持在主范围，任意下游使用扩展分开。 | `itu-l1410-2024` |
| quality_accounts | 日历池、供应商及实体去向 | 将全部固定/变量预热/闲置/存储/缓存/控制/预留池与完整租户/任务/群组/其他/未完成/剩余份额核对，变量使用为零仍使归属基线入单位分子一次。核验完整供应商及组成互斥范围、真实原生单位、实际资本窗口/寿命及质量/去向模式。实测/建模/不存在/缺失分开，同一资产/阶段模型寿命终结不加实测期处置。实际水/污染物释放不论许可/合规均入账，未知数量/介质为明确平衡缺口，不作零/淡水。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | 身份及声明限度 | 官方直读身份/类型/属性/单位响应及本地完整性收据仅支持兼容UUID使用，不是新的在线认证或科学审批。计数/能量不建立本在线软件产品或通用每请求/GB/用户小时因子。仅界面/提交/排队成功不证明承诺端点、人生产率或注意。无支撑分类、终局/支持、池/供应商、物理参数及未验证身份缺口保持明确，缺失不默认/通过。 | 官方直读证据及研究原始记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | online_service及画像 | 要求固定1Item(s)、实际供应功能/合同及非游戏适用性和明确83152/83159重叠复核，一种同质画像及全部限定。核验所选语义任务/结果/持久化端点、具证逻辑工作区执行区间或同期限合格W访问并集。不从请求/嵌套调用/HTTP/CPU/时长推断人工作。异质任务、工作区小时及期限权益保留各自D/资源份额；实际期限/日历/席位/容量/质量同质，不混月/年或强制365日。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | 软件、支持及日历池 | 完整群组要求各真实成员终局及全部承诺必需支持/保留闭合，含结果返回之后；任意截止/披露不是成功/失败/完整性。未知/开放/删失/未闭合支持仅可部分/期间/情景。匹配全部期间群组分子/D或部分同W资源/输出及跨期/在制；权益匹配W区间及软件份额。历史B_c在复用前用真实源窗口，不重复资产因子。全部请求前/请求间预热/闲置/持有池核对全部受益者/剩余，实质未解决量阻断完整声明，不虚构未来任务。 | `itu-l1410-2024` |
| `validate_finite` | 全部计算 | 原物理量有限非负，各资源/复用/水/碳/氧化/去向份额有限[0,1]且完整权重/去向核对。D、实际窗口/期限/月/年时长、日历有效寿命、实测密度/千克每件/千克每米桥、全部分配总量及各除数有限严格正。缺失/非有限/零负分母或无支撑单位/时间/质量/功能转换须失败或明确待审，绝不默认/通过。 | `itu-l1410-2024` |
| `validate_lifecycle` | 供应商、资产及物理平衡 | 核验完整供应商仅替代一次、实际实体资本窗口/原生质量及一致寿命终结模式，同一资产/阶段模型寿命终结及实测期处置绝不叠加。初始资本部署、真实维修及匹配回收分开。全部实际水/污染物释放不论许可均计，含未获准/意外，合规另记，未知数量/介质不作零或假定淡水。分离水组分千克/溶液、蒸气/飘水/受纳介质及外送处理废水。整设备加储存R134a平衡：设备LCI工厂预充仅库存不再作散装投入，设备内带出及单独回收可用/废物散装互斥，内部回收相抵。负数/未闭合/未知平衡不通过，不作通用任务/GB/时长因子、自动避免产品/回收/生产率或科学审批声明。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | backup_diesel | 本 PCR 自定校验规则。不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型所选在线非游戏软件功能清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配实际产品/合同/功能/画像/质量/工作负载/端点/支持及资源/生命周期范围，披露分类重叠 |
| excluded_use | 自动SaaS/FaaS/托管应用映射，游戏/下载替代，混合任务/时间/权益D，请求当人工作或通用每GB/任务/用户小时因子 |
| required_metadata | 全部限定及分类评估、真实任务/状态/访问及支持台账、时间模式/D/窗口、原创/更新复用及全部闲置池、原生供应商/客户端及实体资本/去向 |
| required_quality_disclosure | 实测/建模/部分分类及语义终局、后台/失败/重试/排队/闲置及开放/删失/支持覆盖、历史及池/供应商剩余、寿命/质量/公用工程/身份缺口 |
| update_trigger | 供应合同/功能/分类、版本/特征/工作负载/质量/结果端点或支持/保留变化，新群组/窗口/期限、供应商/硬件/原生单位/寿命/去向/分配变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF418–419,441–442. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 84392非游戏在线执行及下载/游戏/博彩排除，完整83152中央租用应用含非定制办公/SaaS/FaaS及83159基础设施/存储/PaaS/IaaS重叠，不作普遍软件/硬件二分 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT软件/业务/物品生命周期及现实情景、日历及共享分配。任务/状态/期限/群组/池/支持/原生实体公式为自拟应用，无通用系数 |
| nist-ssdf11-2022 | official_guidance | NIST SP800-218 SSDF1.1,February2022,PS.2–PS.3,PW.4.1,PW.6,PW.8,RV.1.1. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf | 仅限定创作/构建/测试/发布/响应证据语境，不作分类/认证、不强制协议、无环境因子 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性缓存/变体/部分/范围/304语义，不证明语义任务终局/人工作，无能耗因子 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录，实际内含充注/预充及水组分方法为自拟，不采用默认泄漏/全球变暖潜势因子 |
