---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.system-software-downloads
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 系统软件下载

## 1. 范围与适用性

CPC3.0 84341覆盖包含系统软件、可下载并储存于本地设备供以后执行/安装的电子文件，不限操作系统。采用相邻4781功能描述作语义语境：管理计算机资源并支持应用制作/执行、非特定应用的已发布低层软件，含客户端/网络操作系统、集成网络管理/服务器/安全/加密/中间件软件、数据库管理系统及开发工具/编程语言。二进制/源码/可构建分发、镜像及完整或增量更新按实际功能纳入，不按封装、供应商或价格判断。驱动、运行时、虚拟机监控器或固件须作该功能评估，不因名称自动纳入。

区分应用下载84342、拟在线执行软件84392及技术托管/应用供应83152。47829将独立杀毒/压缩/查看工具等特定任务实用应用列入应用，而47812包括集成网络安全软件；按功能及组合评估，不将全部安全标签判为系统软件。简单面向用户数据库应用不自动等于数据库管理系统。实体封装产品4781、独立版权许可或定制开发是不同供应产品，其实际贡献可作上游。云客户端组件可以是本地系统下载，而不将整个SaaS服务器业务改为本参考。未解决混合合同保持待审。来源：`unsd-cpc3-2025`，PDF262–263、418–419、441–442。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.system-software-downloads |
| classification_refs | CPC3.0 84341; `unsd-cpc3-2025` |
| covered_products | 跨操作系统、网络/中间件、数据库管理及开发/运行时功能的可本地存储已发布系统软件分发，实际完整及增量发布 |
| excluded_products | 纯应用文件84342、在线执行软件84392、独立托管83152、实体介质及独立知识产权许可/定制开发 |
| representative_product | 一个成功存储的指定完整或依赖基线包，具有实际权益/支撑；安装/访问期限为不同声明画像 |
| production_route | 原创/采购代码→构建/测试/签名/发布→仓库/权益/缓存/网络→本地完整存储→必需支持；另声明安装/执行扩展 |
| market_state | 已发布电子系统软件文件，指定版本/架构/版本等级/许可及声明依赖 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 选择profile_full_download、profile_increment_download、profile_installed_extension或profile_term_access之一；完整/增量、权益、安装及运行不互换 |
| How much | 1个画像特定业务单位；D为唯一合格完整包/安装状态或同质期限等效访问 |
| How well | 系统功能、确切发布/源码/二进制/构建/架构/版本等级/语言、摘要/清单、依赖及增量基线、本地端点完整性、权益/激活及承诺支持、安装/使用范围 |
| How long or cycle | 声明请求/群组终局及必需支持闭合、实际支持期限；访问用实际日历期限/W；执行仅作指定扩展情景 |
| reference_flow_link | `software_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 系统软件下载业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 画像/时间模式；系统功能及应用/在线边界；包/版本/架构/版本等级/格式/摘要/清单；确切必需前提及可选组件；基线及补丁目标；接收者/本地存储端点；完整性/去重规则；权益/密钥/激活及必需支持范围/期限；所售期限/日历层；W/群组/资源窗口；原创/更新复用及闲置池；安装/使用/虚拟化/硬件/工作负载边界；生命周期/去向缺口 |

各限定信息须在元数据或等效包字段声明。已核验计数属性/组仅提供尺度，不建立兼容系统软件业务UUID，也不使不同画像等价。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_full_download | software_service | 物品数量 | Item(s) | 一个完整声明完整发布分发集合，在指定本地端点存储并按可信发布清单/完整性证据核验，必需权益/密钥/下载支持已兑现。D按声明重复政策计唯一包版本架构等级接收者合格完整事件。多文件/源码/镜像/容器包为一个声明集合，不按文件、分块或镜像站各计输出。声明确切功能范围及必需既有前提与所供依赖，不将部分组件称整个操作系统/数据库管理系统。不由存储推断安装/执行。 |
| profile_increment_download | software_service | 物品数量 | Item(s) | 一个本地存储完整有标识增量/补丁/更新包，具有完整性/权益/支持及承诺目标所需指定基线/版本/配置前提证据。D计合格唯一增量基线目标接收者完整事件。其不是完整发布副本，下载不证明应用/升级。多阶段更新集合及必需前提下载追踪一次，不按虚构字节比换成完整发布。未知/不可得基线阻断承诺可用更新声明，不假定兼容。 |
| profile_installed_extension | software_service | 物品数量 | Item(s) | 明确扩展：指定完整发布安装，或指定增量应用于已验证基线，在指定实际硬件/虚拟机配置达到约定成功可用状态检查点，含必需本地构建、重启、激活/依赖/支持。完整安装及补丁应用层分别保留。D计唯一具证目标安装状态终局，安装器启动/退出或文件接收本身不足；失败/回滚/重试工作仍留分子。安装不是无限期执行，必需验收运行属于此范围，任意后续工作负载为另声明使用情景。该扩展功能不能与仅下载单位比较。 |
| profile_term_access | software_service | 物品数量 | Item(s) | 条件性实际下载访问/就绪组合，不是独立版权许可或SaaS：同席位/目录/质量提供项及同质实际所售期限定义和时长/日历约定。D=Σ同席位同期限W内合格区间并集/实际合同期限时长。不将月/年提供项相加为等量1；同种约定内自然日历月/年日期长度差异采用真实端点，不固定365日。纳入零下载预留就绪及合格W区间到期的必需支持。分子匹配同W区间及归属开发份额，不以整合同资源除部分D。不假定下载/安装，这些为不同功能。 |
| event_temporal_modes | event profiles | 画像特定计数 | Item(s) | 声明complete_cohort或period_throughput。完整群组C含W内启动的全部准入合格请求/授权或完整指定有限群组，含失败/零输出尝试；D为其全部期间自身合格完整量，分子为匹配原创/更新、请求前持有、交付/本地及承诺必需支持资源。各成员须真实具证终局，承诺功能内各必需支持义务须闭合。截止不是失败/完成，开放/删失/未知终局或未闭合必需支持仅允许明确部分/期间/情景结果，绝不因披露变为完整。期间吞吐仅用同W资源清单及完整量，附期初转入/期末转出/在制及失败工作桥，标为部分期间比，不称每请求完整生命周期。绝不年度分子/多期D。 |
| measurement_identity | all profiles | 功能/版本/质量层 | Item(s) | 选择一种画像及同质系统功能/范围、完整或增量、基线/目标、架构/等级/权益/端点及时间约定。不跨异质产品计通用文件数，不以HTTP200/304/缓存命中作本地完整集合或安装状态。重组重试/范围片段须版本/验证器/完整性一致，保留实际失败/预取/镜像/副本工作。安装/运行量须独立记录，不用字节或许可数量。 |
| measurement_units | traffic and energy | 实际物理量 | GB; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位。保留原生协议层/接口/头部/压缩/重试/复位；存储GB月不是传输GB。实际交流终端须电压/地域/组合限定，能量原生MJ1、kWh3.6换算一次。不采用通用千瓦时每GB、代码行/构建数/安装副本或运行能耗因子，不重复信息设备/终端/充电/设施及电网/发电机边界。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定系统软件功能/发布、基线、权益及请求/访问画像，具有实际供应商/自有资源 |
| starting_condition_role | 关联完整开发、分发及声明本地生命周期的前景下载业务 |
| product_classification_scope | CPC3.0 84341 |
| recursive_input_rule | 实际同类采购组件按版本/阶段/范围仅入一次，不重复自有原创或供应商开发 |
| upstream_dataset_requirement | 兼容代码/组件开发、构建/测试/签名、托管/内容分发/接入、实体硬件/设施、电力/公用工程、维护及匹配退役 |
| disclosure | 画像/基线/必需支持及可选安装/使用边界；历史原创/更新及闲置池；自有/原生单位/日历/去向及缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_development` | 原创及增量软件 | 纳入实际设计/编码/评审、采购/复用组件、构建/测试/安全验证、签名/封装、文档、发布/更新/修复及支撑基础设施/出行。历史原创/增量B_c先按真实开发窗口计量、有日期资产存量/日历寿命/寿命终结及活动建立，再分配至全部版本/产品/受益者。旧/免费/开源软件不为零，不按每下载、代码行或目标架构乘完整原创开发。 | `itu-l1410-2024` |
| `boundary_release` | 发布实践 | NIST SSDF1.1提供发布完整性/来源和归档、复用组件、构建工具、测试及漏洞响应的实践语境。用实际发布记录识别工作及必需承诺，本PCR不声称SSDF认证、不强制一种签名协议，也不从中采用安全/能耗因子。 | `nist-ssdf11-2022` |
| `boundary_support` | 必需及可选本地使用 | 主范围始终含兑现所选承诺功能所必需支持/资源：适用权益/密钥/激活、前提交付及合同更新/帮助义务，即使发生于文件传输后；缺失闭合阻断完整声明。仅下载不承诺安装/执行，声明安装扩展增必需构建/安装/重启/验收运行。任意后续执行、用户工作负载及保留是另标扩展，须实际期间/硬件/工作负载/闲置情景；不能把必需支持藏至主结果外。系统软件及应用共享硬件/供电，应对全部其他工作负载论证分配，不默认100%操作系统或系统零负担，区分集成计算功能及下载。 | `itu-l1410-2024` |
| `boundary_pools` | 请求前及请求间资源 | 纳入持有源码/发布/补丁、仓库/镜像、缓存填充/刷新、构建基础设施、权益/更新可用及闲置/预留容量。按完整有据容量/内容/预留时长权重，将各互斥日历池守恒划分至实际请求/访问群组、其他功能及明确未完成/未来/未解决桶。归属基线在D前进入所选分子一次，零下载不消除。未解决实质剩余阻断完整性，不移出全部结果，也不以虚构未来下载/无限软件寿命消除。失败/重试/损坏/未用预取工作保留可归属分子，不计完整包。 | `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_supply` | 供应阶段及实际资产 | 选择兼容完整开发/组件/托管/内容分发/接入生命周期，或有凭据互斥阶段/资源，保留原生单位及闲置。完整包仅替代一次内含本地硬件、能耗/制冷/软件/网络/寿命终结，账单不是生命周期清单。记录实际操作系统/网络/数据库管理/工具链测试路线及兼容接收设备，不对全部产品强制所有示例。实际遗漏设备/化学品/燃料/废物/污染物及介质均须单独原子卡。自有冷却/备用及实体退役仍保留，不作无支撑完整生命周期或避免硬件/回收声明。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `development` | 系统软件设计、开发及维护 | required | 实际原创/复用/更新开发，自有或采购 | 前景或兼容供应商生命周期 | 每参考流 |
| `build_test` | 构建、兼容性测试及发布准备 | required | 实际源码/二进制/增量发布路线及测试矩阵 | 前景或兼容供应商生命周期 | 每参考流 |
| `distribution` | 发布权益、托管及下载交付 | required | 实际分发及所选参考业务 | 前景或兼容供应商生命周期 | 每参考流 |
| `receiving` | 本地接收、必需支持及声明安装/使用 | required | 实际接收端点及所选扩展，承诺必需支持在主范围 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 设施、冷却及维护 | conditional | 实际可归属办公/站点及未含供应商供应的自有冷却/供电 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配设备及设施退役 | conditional | 供应包以外实际自有生命周期去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：系统软件设计、开发及维护 (`development`)

#### 输入

##### 产品流

###### 系统软件开发电力 (`development_electricity`)

实际交流终端，匹配真实开发/业务窗口及无重叠分时/模式计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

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

###### 软件开发便携式电脑 (`developer_laptop`)

实际设计/编码/评审/文档工作站，不按软件角色增加机器。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件开发便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件开发台式电脑 (`developer_desktop`)

实际独立台式设备，按有据使用与其他产品共享。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件开发台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 许可系统软件内核组件供应业务 (`kernel_component`)

一项有标识组件/版本及许可范围，含上游开发/构建/支撑；免费/开源不为零。仅实际内核路线；calc_software。

- 选定流：许可系统软件内核组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可网络中间件组件供应业务 (`middleware_component`)

实际有标识网络/中间件组件/版本，不是整个操作系统的替代名称；calc_software。

- 选定流：许可网络中间件组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可数据库引擎组件供应业务 (`database_component`)

实际有标识数据库管理引擎组件/版本，与无关用户存储数据分离；calc_software。

- 选定流：许可数据库引擎组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 许可编程语言运行时组件供应业务 (`runtime_component`)

实际有标识编译器/运行时/开发工具组件/版本及功能，不在本地重复完整采购开发；calc_software。

- 选定流：许可编程语言运行时组件供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_software`
- 来源：`itu-l1410-2024`

###### 委托系统软件开发业务 (`contract_development`)

仅实际供应商原生开发小时，注明项目/团队/资源及完整生命周期范围；不把费用换算电力，不加入内含本地开发资源；calc_suppliers。

- 选定流：委托系统软件开发业务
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

实际可归属开发/支撑出行，不按每下载一趟；calc_transport。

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

实际车辆路线/动力/乘员，不重复完整运输加内含燃料；calc_transport。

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

### 过程：构建、兼容性测试及发布准备 (`build_test`)

#### 输入

##### 产品流

###### 系统软件构建及测试电力 (`build_electricity`)

实际交流终端，匹配真实开发/业务窗口及无重叠分时/模式计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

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
  - 下限：min(H_build_electricity)
  - 上限：max(H_build_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 build_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件构建及测试服务器 (`build_server`)

实际持续集成/构建/测试服务器总成，不按虚拟执行器/容器各建实体服务器。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件构建及测试服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件网络测试交换机 (`test_switch`)

实际独立网络/安全/中间件兼容性测试硬件。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件网络测试交换机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数据库及系统软件测试存储设备 (`test_storage`)

实际独立数据库/存储测试总成，不重复完整服务器清单已含硬盘。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：数据库及系统软件测试存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 嵌入式系统软件测试板 (`test_board`)

条件性实际硬件/驱动/固件测试平台，须符合系统软件功能，并非每次发布必需。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：嵌入式系统软件测试板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件测试智能手机 (`test_phone`)

实际移动操作系统/运行时测试设备，不重复相同开发或接收手机。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件测试智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件代码签名硬件安全模块 (`signing_module`)

仅实际独立签名设备，托管签名包替代其内含硬件。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件代码签名硬件安全模块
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
  - 下限：min(H_signing_module)
  - 上限：max(H_signing_module)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 signing_module
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：发布权益、托管及下载交付 (`distribution`)

#### 输入

##### 产品流

###### 系统软件分发电力 (`distribution_electricity`)

实际交流终端，匹配真实开发/业务窗口及无重叠分时/模式计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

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
  - 下限：min(H_distribution_electricity)
  - 上限：max(H_distribution_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 distribution_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件分发源站服务器 (`origin_server`)

实际自管仓库/权益/激活/更新服务器，共享角色不增加存量。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件分发源站服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件分发缓存服务器 (`cache_server`)

完整内容分发网络包以外实际独立镜像/边缘缓存。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件分发缓存服务器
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
  - 下限：min(H_cache_server)
  - 上限：max(H_cache_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cache_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件发布存储设备 (`release_storage`)

实际独立盘存发布/源码/补丁归档存储，排除内含硬盘。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件发布存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件分发站点路由器 (`distribution_router`)

未含供应商生命周期的实际自有网络设备。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件分发站点路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件分发站点以太网电缆 (`site_cable`)

实际实体电缆长度/配置，不是路线距离或纤芯长度之和。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件分发站点以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留软件分发虚拟机业务 (`hosted_compute`)

实际原生实例小时及虚拟处理器/内存/地域/等级，保留闲置及完整或互斥生命周期；calc_suppliers。

- 选定流：预留软件分发虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 托管软件发布对象存储业务 (`hosted_storage`)

实际原生GB月、副本/保留/等级及真实部分日历月约定；保留请求前持有，不是传输GB；calc_suppliers。

- 选定流：托管软件发布对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 内容分发网络软件文件交付业务 (`cdn_delivery`)

实际原生内容分发GB/协议层/地域及缓存填充/请求/闲置范围；源站出口不是本地完整下载；calc_suppliers。

- 选定流：内容分发网络软件文件交付业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 软件构建执行业务 (`build_execution`)

实际供应商原生构建/签名/测试任务单位及配置，含失败/重跑工作，与完整计算包互斥；calc_suppliers。

- 选定流：软件构建执行业务
- 流属性/单位：执行次数 / execution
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
  - 下限：min(H_build_execution)
  - 上限：max(H_build_execution)
  - 单位：execution
  - 基准：每参考流，按 qa_matched_records 独立核对 build_execution
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 预留软件交付及支撑平台业务 (`reserved_platform`)

实际平台小时及容量，含零下载权益/激活/更新就绪及必需支持；calc_suppliers。

- 选定流：预留软件交付及支撑平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 软件分发互联网转接传输业务 (`transit`)

仅重叠托管/内容分发/接入阶段以外实际原生转接数据；calc_suppliers。

- 选定流：软件分发互联网转接传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 软件分发互联网链路预留业务 (`reserved_link`)

实际原生预留链路小时，明确端点/带宽/质量及闲置基线；calc_suppliers。

- 选定流：软件分发互联网链路预留业务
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

###### 系统软件下载业务，声明功能画像 (`software_service`)

一种所选完整发布下载、特定基线增量下载、明确扩展安装结果或同质下载访问期限，按规范画像为不同功能。

- 选定流：系统软件下载业务，声明功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_package`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：本地接收、必需支持及声明安装/使用 (`receiving`)

#### 输入

##### 产品流

###### 软件本地接收及声明安装电力 (`receiving_electricity`)

实际交流终端，匹配真实开发/业务窗口及无重叠分时/模式计量；可归属待机/闲置/制冷/供电损耗计一次；calc_energy。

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
  - 下限：min(H_receiving_electricity)
  - 上限：max(H_receiving_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 receiving_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 系统软件客户端台式电脑 (`client_desktop`)

按声明实际接收/安装/使用端点，不按每文件一台完整电脑。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件客户端台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件客户端便携式电脑 (`client_laptop`)

实际便携式电脑及匹配配置，分离无关使用。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件客户端便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件客户端服务器 (`client_server`)

服务器操作系统/数据库管理/网络/运行时实际服务器/虚拟机宿主硬件，虚拟机共享真实存量。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件客户端服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件客户端智能手机 (`client_phone`)

实际移动系统软件端点，与无关应用下载分离。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件客户端智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 系统软件嵌入式客户端计算机 (`client_embedded`)

条件性实际嵌入式系统端点，具有硬件/功能分类证据。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：系统软件嵌入式客户端计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件下载外置固态存储盘 (`external_drive`)

仅实际独立本地存储，不重复内部/完整设备存储。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件下载外置固态存储盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件接收场所路由器 (`client_router`)

完整采购接入生命周期以外实际客户设备，不按会话重复设备。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件接收场所路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件固定互联网接入预留业务 (`fixed_access`)

实际固定连接小时/容量/质量，具有有理由软件份额及闲置基线；完整包替换内含客户设备/网络/寿命终结；calc_suppliers。

- 选定流：软件固定互联网接入预留业务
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

###### 软件移动数据传输业务 (`mobile_access`)

实际移动供应商原生GB/接口/质量及生命周期，不是额度或完整包计数；calc_suppliers。

- 选定流：软件移动数据传输业务
- 流属性/单位：数据量 / GB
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
  - 下限：min(H_mobile_access)
  - 上限：max(H_mobile_access)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 mobile_access
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件移动接入预留业务 (`mobile_reservation`)

条件性原生接入小时，明确实际预留容量/覆盖/就绪，仅与完整移动数据生命周期互斥时适用；calc_suppliers。

- 选定流：软件移动接入预留业务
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

###### 软件设施结构钢 (`site_steel`)

实际设施结构净存量，不重复完整建筑。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 软件基础混凝土 (`site_concrete`)

实际可归属基础净存量。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

- 选定流：软件基础混凝土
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

仅实际铅酸备用体系/净存量，其他化学体系须不同卡片。 采用实际资源窗口实测物理存量及有据日历寿命；calc_assets。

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

###### 软件冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：软件冷却自来水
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

### 过程：匹配设备及设施退役 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 退役软件开发便携式电脑 (`retired_developer_laptop`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件开发便携式电脑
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

###### 退役软件开发台式电脑 (`retired_developer_desktop`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件开发台式电脑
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

###### 退役软件构建及测试服务器 (`retired_build_server`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件构建及测试服务器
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

###### 退役系统软件网络测试交换机 (`retired_test_switch`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件网络测试交换机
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
  - 下限：min(H_retired_test_switch)
  - 上限：max(H_retired_test_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_test_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役数据库及系统软件测试存储设备 (`retired_test_storage`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役数据库及系统软件测试存储设备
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
  - 下限：min(H_retired_test_storage)
  - 上限：max(H_retired_test_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_test_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役嵌入式系统软件测试板 (`retired_test_board`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役嵌入式系统软件测试板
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
  - 下限：min(H_retired_test_board)
  - 上限：max(H_retired_test_board)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_test_board
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役系统软件测试智能手机 (`retired_test_phone`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件测试智能手机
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

###### 退役软件代码签名硬件安全模块 (`retired_signing_module`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件代码签名硬件安全模块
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

###### 退役软件分发源站服务器 (`retired_origin_server`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件分发源站服务器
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
  - 下限：min(H_retired_origin_server)
  - 上限：max(H_retired_origin_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_origin_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役软件分发缓存服务器 (`retired_cache_server`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件分发缓存服务器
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

###### 退役软件发布存储设备 (`retired_release_storage`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件发布存储设备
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
  - 下限：min(H_retired_release_storage)
  - 上限：max(H_retired_release_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_release_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役软件分发站点路由器 (`retired_distribution_router`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件分发站点路由器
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
  - 下限：min(H_retired_distribution_router)
  - 上限：max(H_retired_distribution_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_distribution_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役软件分发站点以太网电缆 (`retired_site_cable`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件分发站点以太网电缆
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

###### 退役系统软件客户端台式电脑 (`retired_client_desktop`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件客户端台式电脑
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

###### 退役系统软件客户端便携式电脑 (`retired_client_laptop`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件客户端便携式电脑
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

###### 退役系统软件客户端服务器 (`retired_client_server`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件客户端服务器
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
  - 下限：min(H_retired_client_server)
  - 上限：max(H_retired_client_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役系统软件客户端智能手机 (`retired_client_phone`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件客户端智能手机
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

###### 退役系统软件嵌入式客户端计算机 (`retired_client_embedded`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役系统软件嵌入式客户端计算机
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
  - 下限：min(H_retired_client_embedded)
  - 上限：max(H_retired_client_embedded)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_embedded
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役软件下载外置固态存储盘 (`retired_external_drive`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件下载外置固态存储盘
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
  - 下限：min(H_retired_external_drive)
  - 上限：max(H_retired_external_drive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_external_drive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役软件接收场所路由器 (`retired_client_router`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件接收场所路由器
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

###### 退役软件设施结构钢 (`retired_site_steel`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件设施结构钢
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

###### 退役软件基础混凝土 (`retired_site_concrete`)

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

- 选定流：退役软件基础混凝土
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

仅匹配资产/群组；实测原生质量桥及一致日历/事件去向模式；calc_retirement。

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
| `allocation_development` | 原创、复用及增量代码 | 优先专用项目/版本工作记录。历史B_c为复用分配前实际开发/构建/测试/支撑实体清单。资源至项目及项目至版本/产品/受益者划分分别按自己的完整总量应用一次，合并归属进入各最终物理行及D一次。软件复用份额不是硬件寿命分数。采购完整组件/开发替换重叠自有工作。仅代码行、文件大小、费用及下载数不衡量开发投入或环境负担；有理由代理须不确定性/敏感性。 | `itu-l1410-2024` |
| `allocation_pools` | 就绪、失败及必需支持 | 在全部实际群组/其他功能/未完成或未解决桶间划分完整请求前/请求间源码/发布持有、镜像、缓存、构建、权益/激活/更新及闲置池。变量使用为零仍保留归属基线于分子，保留失败/重跑/重试/损坏/预取及支撑工作。不仅按成功下载字节分配，不虚构未来副本，不默弃剩余。主范围义务支持不是可选运行。 | `itu-l1410-2024` |
| `allocation_lifecycle` | 供应商、设备及实体去向 | 完整供应阶段仅替代一次内含硬件/能耗/制冷/网络/软件/寿命终结。实体存量采用实际在役日历交集及有据寿命，使用/虚拟化/工作负载份额是相对全部其他工作的不同有理由划分。删除已装软件不是硬件退役，实际资产遵循实测质量/去向模式，不按每卸载丢弃一台电脑。内部回收制冷剂相抵，不自动计回收产品/回收/避免实体介质收益。比较前须匹配画像及必需/可选支持/使用边界。 | `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_package` | distribution; receiving | 下载、基线、安装及期限终局 | 可信发布清单、本地包/安装日志及权益/支持记录 | 画像/模式；系统功能范围；包/版本/架构/等级/格式；清单/摘要/验证器；必需依赖及实际既有基线；接收者/本地存储；全部准入请求含失败/开放/删失；重组/重试/预取；选定时安装/构建/重启/激活/回滚/验收状态；各成员承诺支持义务及真实闭合；同质所售期限/日历/席位/目录/质量及实际区间；W/UTC；D | 将本地完整分发集合与清单/可信完整性证据及前提/版本记录核对；去重分块/镜像/范围副本而保留工作。单独记录真实安装检查点。完整群组各成员终局及必需支持均须具证闭合，截止不是失败，未知/开放仅作部分/情景。实际访问W区间并集采用一种所售期限层 | Item(s); actual calendar time | 逐请求/传输/状态/支持事件及期限变化 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_software` | development; build_test; distribution | 历史软件原创/更新及受益者 | 项目/代码/组件/发布及有日期资源记录 | 原创/复用/更新组件/项目/版本；实际开发/构建/测试/签名/安全/支持窗口；计量/资产日期/存量/寿命/寿命终结/出行；源码/二进制/架构测试矩阵及失败构建；采购组件/供应商生命周期；全部产品/版本/复用受益者及权重；投入及实体单位 | 先按实际历史制作窗口建B_c再分配复用，绝不裁当前下载W。分离原创加增量、第三方完整组件及自有工作、必需承诺维护及无关未来开发。投入工时及金额为记录/代理，不是排放/能量 | Item(s); effort-h; physical units | 逐项目/组件/构建/发布/更新及源窗口 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_energy` | development; build_test; distribution; receiving | 用电及实际可选执行 | 校准分时/模式计量及硬件/工作负载记录 | 资源/设备/站点/交流供应；实际画像资源窗口；千瓦时/模式小时/存量；历史开发计量；本地下载/构建/安装/重启/必需验收；可选执行情景启动/闲置/应用组合/期间/虚拟化；其他受益者、闲置池及份额；充电/制冷/备用覆盖 | 核对无重叠设备/站点/电网/发电机/供应商计量及实际模式抽样。必需支持/验收在主范围，任意后续使用分开。按完整物理基准核算共享操作系统/应用/虚拟机监控器工作负载，不默认整个系统归属或铭牌能量 | kWh; h | 真实匹配窗口内分时/模式/季节 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_assets` | development; build_test; distribution; receiving; facilities | 物理存量及日历寿命 | 资产/配置/群组/工程记录 | 资产/型号/总成；原生Item(s)/千克/实体米；安装/退役/持有日期；互斥存量变化；实际历史开发或画像资源窗口；日历在役交集T及有据寿命L；全部受益者/份额；完整供应商重叠 | 核对实际在役存量、复用/租赁资源及总成，虚拟机/执行器不增加实体单位。日历含关机/睡眠/闲置，不用活跃小时或历史年龄。历史B_c设备用真实开发日期，软件复用与硬件寿命分离 | Item(s); kg; m; calendar time | 逐存量变化及真实源/业务窗口 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_suppliers` | development; distribution; receiving | 原生供应生命周期及持有基线 | 供应商原始清单/合同/预留及计数 | 具体供应商/阶段/版本/项目/地域；原生开发小时/实例小时/GB月/GB/平台小时/执行；容量/质量/副本及实际日历月；原协议层/接口/重试；完整/部分开发/硬件/能耗/制冷/网络/支持/寿命终结；零使用/请求前/请求间池及全部权重；实际资源窗口 | 核验实际供应商原生单位及阶段生命周期，再用完整供应或互斥基线/变量/阶段。保留合同闲置/支持及全部持有池，不只成功字节。仅账单不建立清单，其他原生单位须具体原子卡/转换证据 | h; instance-h; GB-month; GB; execution | 逐合同/预留/使用/月及完整池 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_transport` | development; facilities | 开发、部署、维修及回收 | 有日期出行/工单及匹配资产路线 | 阶段/日期/资产/群组；原生旅客/车辆公里；路线/等级/乘员/动力；历史/当前实际资源窗口；初始全寿命部署/回收及关联T/L；真实维护及更换部署；供应商重叠/份额 | 实际开发/支持及维修行程在真实窗口直接计入，初始资本及年度等效回收遵循关联资产/群组T/L，实际事件回收须一致制造/寿命终结模式。旅客/车辆单位分开，不重复完整运输加燃料 | passenger-km; vehicle-km | 逐有日期行程/阶段 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_utilities` | facilities | 备用燃料及排放 | 燃料库存、发电机计量及烟气/碳证据 | 期初/收入/期末/外部转移；柴油千克；发电边界；化石碳分数/氧化率或实测烟气千克；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对全部库存转移及实测使用，不假定排放/含碳分数。发电电力不再作为采购供应加入 按来源核对各股净排放与同边界总量。 | kg; kWh | 逐燃料/使用事件及匹配资源窗口平衡 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |
| `cp_retirement` | retirement | 资产/群组质量及去向 | 校准净称重、群组及处理台账 | 资产/群组/型号/配置；数量或实际实体电缆米；匹配实测千克每件或千克每米；原生结构/电池千克；批量净称重；包装/内含部件；年度等效T/L或实际有日期事件；外部废物/可用/原位/未知去向分数；接收方/处理及供应商覆盖；份额 | 各废物卡匹配资产，选一个实测原生质量桥。分离建模生命周期寿命终结及实际资源窗口事件台账，并与制造/群组时间一致。未知/未回收去向不默认为收集废物或零 | kg; Item(s); physical m; calendar time | 逐实测批次/事件及匹配群组 | 真实历史开发及所选画像窗口：完整全部期间群组或部分同W吞吐/合格期限区间；披露抽样/缺口 | 全部所选项目/产品/画像及实际自有/供应商/客户端资源 | 每参考流 | 原始记录、定义、校准计量、完整池/群组及供应商范围核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_package` | software_service | D计合格唯一完整发布集合、特定基线增量或所选扩展安装状态终局，不混画像/版本/功能范围。同质访问期限D=Σ同席位合格W区间并集/实际所售期限时长，用真实日历端点，不混月/年等效项或固定365日。事件complete_cohort用全部准入尝试含失败/零输出、自身全部期间完整量/资源及各成员真实终局和必需支持闭合；未解决/删失/截止仅可部分/期间/情景。期间吞吐用同W清单及完整量和跨期/在制桥，绝不称完整每请求生命周期。输出固定1Item(s)。 | cp_package | 一个声明功能单位 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_software` | kernel_component; middleware_component; database_component; runtime_component; development/build resources | 各原创/增量B_c先用实际历史开发/构建/测试/支持计量、有日期实体存量×真实源窗口日历T/L、出行及匹配寿命终结建立，尚不除当前业务D。在完整总量上分别划分一次资源至项目及项目至全部复用受益者，最终合并归属/D一次。完整采购开发/组件及相同自有工作互斥。完整群组纳入匹配全部期间B_c及必需支持，期限访问按证据将内容份额归至合格W功能，期间吞吐仅同W资源并明确历史遗漏，不为完整生命周期。不二次硬件摊销，不重复B_c已含当前计量。 | cp_software; cp_assets; cp_energy; cp_package | 每参考流具体软件/物理投入 | `itu-l1410-2024` |
| `calc_energy` | development_electricity; build_electricity; distribution_electricity; receiving_electricity | 各行=Σ(无重叠实际分时电量×一次最终可归属份额)/D，份额前可用实测模式功率×实际群体/模式小时。适用时采用复用前真实历史B_c窗口、全部期间完整请求/支持/持有窗口、合格W访问区间或同W部分吞吐。归属请求前/请求间闲置池、失败/重试/重跑构建及必需激活/支持进入主分子一次。安装/验收仅按必需/所选范围，任意后续运行情景分开，具有实际硬件/工作负载/闲置/软件层分配。不裁历史制作至当前W，不重复B_c计量或电网/供应商/设施损耗。 | cp_energy; cp_software; cp_package | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | developer_laptop; developer_desktop; build_server; test_switch; test_storage; test_board; test_phone; signing_module; origin_server; cache_server; release_storage; distribution_router; site_cable; client_desktop; client_laptop; client_server; client_phone; client_embedded; external_drive; client_router; site_steel; site_concrete; backup_battery | 投入=Σ_s(互斥变化片s内净实体Item(s)/千克/米存量×T_s/L_s×一次最终可归属份额)/D。T_s为在役日历与实际历史开发窗口、完整事件/必需支持资源窗口、合格W访问区间或同W部分吞吐的交集；L_s为相同单位有据日历有效寿命。包含关机/睡眠/闲置，不用历史总年龄/活跃小时。核对存量变化/集成套件/虚拟机共享宿主。软件复用/寿命不是设备寿命，B_c已含资产因子不再摊销。软件卸载不使硬件退役。 | cp_assets; cp_software; cp_package | 每参考流原生资产投入 | `itu-l1410-2024` |
| `calc_suppliers` | contract_development; distribution; fixed_access; mobile_access; mobile_reservation | 各具体原生小时/实例小时/GB月/GB/执行投入=匹配窗口实际数量×一次可归属份额/D。保留实际供应商资源等级/容量/地域/日历月及内容/支持阶段。将全部日历持有/闲置/预留池及零变量基线核对至全部受益者，完整包或互斥组成，不再计内含自有能耗/硬件/制冷/网络/寿命终结。供应商账单/任务/流量/成本不证明包完整、安装状态或运行。其他原生单位须独立原子卡及证据，不任意换算。 | cp_suppliers; cp_package | 每参考流原生供应商投入 | `itu-l1410-2024` |
| `calc_transport` | development_rail; development_road; maintenance_transport | 真实源/业务窗口实际开发/支持/维修原生行程距离×一次份额/D，不再乘T/L。初始资本部署=全寿命匹配路线×关联资产/群组日历T/L×份额/D，更换部署遵循更换资产。回收用匹配全寿命路线×年度等效T/L，或一致制造/实际事件寿命终结模式下实际有日期路线，绝不两者并计。实际返程/动员计一次，不重复完整运输加内含燃料，旅客/车辆距离分开。 | cp_transport; cp_assets; cp_retirement; cp_package | 每参考流原生距离 | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | 燃料使用=期初+外部收入-期末-外部转出减燃前泄漏和报废量，核对实际发电机使用。柴油投入=(燃料使用+燃前损失)×一次份额/D。化石二氧化碳=(实测烟气千克或燃料千克×有据化石碳质量分数×有据氧化分数×44/12)×一次份额/D；择一方法。44/12由CO2/C分子质量平衡推导，不是有来源ITU默认排放因子。其他实际燃烧污染物须独立卡片/证据。不重复燃料加采购发电电力。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_package | 每参考流千克 | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。记录全部实际水/污染物释放，不论许可/合规状态，含未获准或意外释放；合规另作元数据，不得移除物理平衡项。未知数量/介质保持明确未解决释放/平衡缺口，绝不视零或假定淡水去向。污染物/溶质输出及实际其他受纳水体须独立基本流卡，外送处理废水是废物转移，不是直接淡水排放。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_package | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | 先匹配资产/群组，再选一个互斥净质量桥：直接校准批量净千克；设备Item(s)×匹配实测千克每件；实体站点电缆米×匹配实测千克每米；原生钢/混凝土/铅酸存量千克直接用。不采用固定设备重量、路线/纤芯长度替代或重复内含部件。年度等效生命周期寿命终结：Σ(净存量质量×实际资源窗口日历T/L×有据外部废物去向分数×一次份额)/D，变化片/寿命与制造相同；其建模最终去向，不是实际资源窗口处置。分离可用回收、原位/未回收及未知去向，分数核对至完整存量去向。实际有日期资源窗口退役台账仅在明确一致制造/群组/时间核对后进入，采用实测事件质量×去向×一次份额/D，不再乘T/L。绝不相加两模式或供应商已含寿命终结；实际无退役不消除建模全寿命寿命终结。处理接收方及可用/废物状态须有证据。 | cp_retirement; cp_assets; cp_package | 每参考流各匹配废物千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | software_service | 选择一种同质画像/功能/发布范围/权益/质量/架构/端点/基线，适用时同实际期限约定。完整发布、增量、安装扩展及期限访问是不可相加功能，安装及权益计数不能合入下载D或无条件转交付副本。仅比较匹配功能、版本/目标/前提、权益/支持、质量、时间模式及本地/使用边界。不同指标各有分母及经核对资源归属，不是一个共同Item(s)池。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| quality_windows | 历史软件、群组及支持 | 历史B_c在复用前采用真实开发计量/资产/寿命/寿命终结，绝不用当前交付W。完整群组各真实终局及必需承诺支持须具证闭合，未知/开放/删失/截止或支持缺口仅可部分/期间/情景报告。部分同W吞吐保留期初转入/期末转出/在制/失败资源，访问仅用合格W区间及内容份额，不以整个期限分子除部分D。必需支持在主范围，任意后续使用明确分开。 | `itu-l1410-2024` |
| quality_accounts | 资源池、公用工程及去向 | 将完整资源/项目/复用及日历闲置/持有/预留池与全部受益者和未解决剩余核对，归属基线进入单位分子一次。区分实测/建模/不存在/缺失。完整供应商阶段、原生单位及实际存量/窗口/寿命/质量/寿命终结模式须可追溯。水组分及溶液、完整实际设备加储存化学充注须闭合物理账，未知不是零或完整结果。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | 身份及证据范围 | 官方直读身份/类型/属性/单位响应及本地完整性收据仅允许兼容UUID使用，不是新的在线认证或科学审批。计数不建立本软件业务身份。下载完整性不证明安装、安全运行、效率或整体软件认证。未验证流、无支撑参数及承诺支持/可选运行缺口保持明确，不默认软件寿命/复用/重量/能耗因子。 | 官方直读证据及研究原始记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | software_service及画像 | 要求固定1Item(s)、一种不可相加画像及全部参考限定。核验系统及应用/在线功能、完整包集合及本地可信完整性、基线/目标资格，或所选实际安装检查点。不从分块/文件/镜像/HTTP/字节/许可推断下载/安装。期限访问须同质所售期限/日历/席位/目录/质量及实际合格W并集/期限分母，不混月/年等效项或固定365日。不同画像/扩展功能保持各自D及匹配比较条件。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | 群组、支持及原创工作 | 完整群组各成员须真实终局及必需承诺支持闭合，不以任意截止或披露作失败/完成。未知/删失/开放/支持缺口仅可部分/期间/情景。匹配全部期间分子/D或同W部分比，保留期初转入/期末转出/在制。历史B_c先按实际原创/更新窗口及实体寿命因子，再复用一次，不裁当前W或重复摊销。将全部请求前/请求间日历池核对至全部受益者/剩余，实质未解决池阻断完整声明。 | `itu-l1410-2024` |
| `validate_finite` | 全部计算 | 全部原物理量有限非负，各资源/复用/水/碳/氧化/去向份额有限[0,1]且完整总量核对。D、全部实际窗口/期限/月/年、有效日历寿命、实测密度及千克每件或千克每米桥、分配权重总量及各除数有限严格正。缺失/非有限/零负除数或无支撑质量/单位/时间/功能转换须失败或明确待审，绝不默认/通过。 | `itu-l1410-2024` |
| `validate_lifecycle` | 供应商、硬件、公用工程及声明 | 核验完整供应商仅替代一次、实际资本日历交集及原生实测寿命终结质量/群组/时间模式、初始部署及真实维修/回收，不将卸载当电子废物。区分水组分千克及全溶液、蒸气/飘水/直接受纳水/污染物及送外部处理废物。有证实际释放不论许可/合规均纳入，含未获准/意外事件，合规元数据不能筛除清单。未知数量/介质保持未解决平衡/流缺口，不为零或自动归地表淡水。整R134a设备加储存平衡对设备LCI已含工厂预充仅计库存，不再作散装投入；设备内带出及回收可用/废物散装互斥，内部转移相抵。负数/未闭合/未知平衡不通过。不作通用千瓦时每GB/代码行/副本、自动避免介质/硬件/回收或由机械检查声称科学审批。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | backup_diesel | 本 PCR 自定校验规则。不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型系统软件下载/就绪或明确扩展安装清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配系统功能/发布/基线/权益/质量/画像及时间/支持/本地使用边界 |
| excluded_use | 应用/SaaS/独立许可替代，混合完整/增量/安装/访问输出，通用字节/代码/副本能耗因子，无支撑完整支持/运行 |
| required_metadata | 全部限定、实际包/清单/基线及终局/支持台账、时间模式/D、历史原创/更新复用及闲置池、原生供应商/硬件寿命/去向及安装/使用范围 |
| required_quality_disclosure | 实际/建模/部分资源/支持/可选运行覆盖，失败/开放/删失终局、缓存/预取/重跑/闲置、供应商重叠、原生质量/寿命/化学平衡及未验证身份 |
| update_trigger | 功能/发布/版本/基线/架构/依赖/权益/支持变化，新群组/窗口/期限，供应商/硬件/使用或寿命/去向/分配变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF262–263,418–419,441–442. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 84341完整定义及相邻在线/应用/托管边界，4781/4782功能语义语境，不替代为实体封装身份 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT软件/业务/物品生命周期、实际情景、日历资本及分配。包/群组/持有/支持/原生实体公式为自拟应用，无原文全球因子 |
| nist-ssdf11-2022 | official_guidance | NIST SP800-218 SSDF Version1.1,February2022,PS.2–PS.3,PW.4.1,PW.6,PW.8,RV.1.1. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf | 仅限定开发/发布记录语境，不作安全认证、不强制实施协议、无LCA系数 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性缓存/变体/范围/不完整/304语义，不证明本地完整包/安装/运行，无能耗因子 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录原则，完整实际内含库存/预充及水组分方法为自拟，不采用默认泄漏/全球变暖潜势因子 |
