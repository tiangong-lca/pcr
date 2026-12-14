---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.library-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 图书馆服务

## 1. 范围与适用性

UN CPC3.0 84510包括图书及类似资料的收集、编目、保护和检索，以及图书和唱片出借。跨公共、学术、专业及其他供应者覆盖实体和数字馆藏及实际图书馆配置。图书馆服务不只是网站或电子借还：持有资料获取/制作、保存、有工作人员及公共场所、访问/检索、流通、数字权益/信息技术及实体退役均须实际可归属阶段。UN排除录像带出租73220及图书出租73290，应按实际供应功能区分邻类，不仅按收费、公共所有权或文件格式。档案运营84520及独立内容/下载/软件/平台供应仍不同；实际投入可支撑图书馆功能而不成第二最终输出。

不预设数字借阅/馆藏更绿色，不借用固定图书寿命/借阅次数，不强制通用温湿度，不扣除抵消。IFLA2026为实践/语境指导，不是PCR或比较LCA；采用范围为实体/数字馆藏基础设施、数字化/文字识别、无障碍格式、建筑/暖通/材料/水/废物及计量。不采用其一般数字影响声明、抵消及纸质环境数值建议作为因子或通用限值。实际材料/状况/访问要求及实测环境/资源约束声明质量。信息技术指导覆盖其信息技术阶段，不代表全部实体图书馆保存。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.library-services |
| classification_refs | CPC3.0 84510; `unsd-cpc3-2025` |
| covered_products | 实际馆藏/副本保管、编目/保护、资料及书目检索、实体/数字出借及受支持馆内使用场所 |
| excluded_products | 录像带/图书出租73220/73290、档案运营84520及独立内容/托管/软件产品，不自动重分类实际图书馆上游投入 |
| representative_product | 一个同质观测馆藏单位期间、闭合借阅周期、指定资料检索、有限检索/参考结果或实际读者场所小时 |
| production_route | 作品/副本/权益获取→编目/保护/数字化→实际存储/馆舍/信息技术就绪→检索/出借/馆内使用→必需返还/支持及匹配实体去向 |
| market_state | 声明观测期间或完整事件群组内实际机构/馆藏/格式/权益/环境及业务质量/端点 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 严格选profile_care_period、profile_loan_cycle、profile_item_retrieval、profile_search_result或profile_patron_place之一；馆藏、座席、到访、借阅及阅读不互换 |
| How much | 1个画像特定Item(s)，D为匹配观测单位期间等效量、合格完整事件或具证实际场所小时 |
| How well | 实体副本/作品/授权单位/格式/版次/状况及无障碍，实际保管/保存及可用标准，出借期限/权益/返还，查询/资料/结果范围，场所容量/质量，实际兑现端点及支持 |
| How long or cycle | 实际保管观测期间P及UTC区间、完成出借/检索/支持周期或实际占用馆内场所时长，不声称无限未来保存已完成 |
| reference_flow_link | `library_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 图书馆业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 所选画像/模式，实际图书馆与出租/档案/内容功能，实体/数字单位、副本/作品/卷/书目/许可/并发及版次/状况，P/期限/日历/UTC，保存质量及实测条件，馆内/出借/馆外存量位置/义务，借出/续借/返还/遗失/数字撤销/恢复，检索/查询/场所谓词，各终局及必需支持闭合，原生供应商/作品/副本/建筑生命周期范围，原创/更新/实体副本分配及全部闲置池，用户出行/阅读扩展，质量/寿命/去向/缺口 |

各限定信息须在元数据或等效字段声明。计数仅为指定图书馆功能的尺度，不是图书馆业务产品UUID，也不使纸质副本、数字作品、座席小时及完整借阅等价。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_care_period | library_service | 物品数量 | Item(s) | 一个实际由图书馆保管、按指定观测期间P定义的同质实体或数字馆藏单位。D=Σ单位duration(union(实际合格保管义务区间) intersect P)/duration(P)。分别定义卷副本及书目/授权副本/并发、格式/状况及保管/可用质量，不混异质单位或月/年期间定义。用实际UTC/日历端点，不固定365日。零借阅仍纳入观测非借出存储/保护及闲置就绪，区分馆内、出借及外包位置/义务，不假定全部自有书都在恒温库架。报告实际状况/损坏/中断及兑现保管/可用标准，不自动称成功保存。该有限观测功能仅在P内义务具证时完整，不表示永久未来保管，无须虚构未来借阅分母。 |
| profile_loan_cycle | library_service | 物品数量 | Item(s) | 一个指定实体副本或数字权益、相同材料/版次/功能及声明实际借期约定的真实完整出借周期。D计唯一合格已履约周期，不计借出点击/下载/续借尝试。纳入承诺交付/访问、约定借期可用、实际实体返还/登记/必需修补/归架，或实际数字归还/到期执行/撤销及必需访问恢复/支持。仅到期日或预测到期不为实际闭合。续借延长一周期，除非真实不同声明业务；未解决/开放借阅为部分/情景，不按截止当返还。确认遗失/失败有真实终局但不是成功返还周期，群组保留失败周期资源及实际更换/结算义务。不推断实际阅读。 |
| profile_item_retrieval | library_service | 物品数量 | Item(s) | 一个指定馆藏资料按声明实际实体/数字端点、质量/无障碍/权益及请求范围提供可用。D计唯一已履约检索终局，必需交付及承诺返还/归架/支持须闭合，仅目录命中或排队/HTTP成功不足。实体送阅、授权数字访问及仅元数据交付是不同层，不作等效资料。不完整/不可得请求保留工作量，不计成功检索，不推断读者理解或整本阅读。 |
| profile_search_result | library_service | 物品数量 | Item(s) | 一个满足声明查询范围、来源覆盖/质量及实际接收端点的有限目录/参考咨询结果集合或记录答复。D计唯一合格完整结果，不计每次检索请求/命中。验证无匹配答复可满足声明完整检索功能，但不是成功取得承诺可得图书。有限检索及完整资料交付、异质咨询复杂度分别处理。必需澄清/支持闭合须有证据，不推断用户学习/使用。 |
| profile_patron_place | library_service | 物品数量 | Item(s) | 条件性一个声明业务/场所/无障碍/质量层实际占用的受支持馆内使用场所小时，不是独立商业工作场所出租。D=Σ场所/人合格观测占用墙钟秒并集/3600，保留标识/容量且不重复重叠。仅预订/进门不是实际完整占用，无人预订及空场所仍留资源分子。声明场所及到访/人计数区别与实际图书馆目的，不将座席等于读者，不声称阅读/学习/生产率。占用时长为零不作每场所小时比，馆藏保管/馆舍清单仍保留。 |
| event_temporal_modes | 出借、检索及咨询事件 | 画像特定计数 | Item(s) | 事件结果选择complete_cohort或period_throughput。完整C为W内开始的全部准入合格借阅/请求或完整指定有限群体，含失败/零输出，D为其全部期间自身已履约事件，分子为全部匹配作品/副本/保存/交付/客户端/出行/支持资源。各成员有真实终局，承诺范围全部必需返还/支持/保留/结算须闭合。截止、缺失数据或供应商LCI不能将未来返还/支持变事实，开放/删失/未知义务仅可部分/期间/情景。期间吞吐用同W资源/完整量及期初转入/期末转出/在制桥，明确不为完整每事件生命周期。观测保管期间/场所时长画像用其具证实际期间/状态及到期义务，不用未闭合无限借阅群组。 |
| measurement_equivalence | 全部图书馆功能 | 功能/材料/质量层 | Item(s) | 采用一种同质画像/单位定义/期间/格式/状况/功能/权益/端点/质量层。实体副本、数字作品/并发权益、到访、场所小时、检索结果及闭合借阅不可相加，一个书号/书目可有多卷/副本/权益，不自动等量。不强制借阅频率或固定寿命/阅读换算。实体/数字比较须匹配实际功能、内容/访问质量、期间、用户出行/阅读及完整馆藏/建筑/信息技术生命周期边界。不同指标各有D及核对完整资源份额，不为一次业务重复多个完整足迹。 |
| measurement_units | 原生实体及数字量 | 实际物理量 | GB; kWh; kg; m2 | 1GB=10^9字节，GiB=2^30字节，1小时=3600秒。存储GB月/作品月/实例小时及实体Item(s)/千克/楼面平方米是实际日历/配置下不同原生投入，不是借阅/读者。交流供应须实际电压/地域/组合，原生MJ1、kWh3.6换算一次。原燃气/水体积按实际压力/温度/组成有据有限正密度换一次，不用固定通用密度。不采用通用千瓦时每GB/借阅/到访/图书或默认设备/图书/建筑质量/寿命。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际机构、作品/副本/权益存量及实体/数字位置/义务、声明观测保管或其他业务画像 |
| starting_condition_role | 关联完整实际馆藏/馆舍/信息技术资源阶段的前景图书馆功能 |
| product_classification_scope | CPC3.0 84510 |
| recursive_input_rule | 同类馆际或外包业务按实际功能/原生覆盖仅入一次，不重创供应商工作或重复整个图书馆输出 |
| upstream_dataset_requirement | 实际作品及副本制造、权益、编目/数字化/保护材料、建筑/家具/暖通/信息技术生命周期、公用工程/出行及兼容处理 |
| disclosure | 画像/单位/期间/质量及到期义务闭合、材料/环境/存量位置、作品及副本和馆舍/资源范围、原生供应商、读者/工作人员出行及可选实际阅读、历史/寿命/质量/去向及缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_collection` | 作品、实体副本及权益 | 纳入实际持有印刷品/唱片制作、运输、加工、保护材料及剔除，加数字内容/权益/元数据/扫描/文字识别/格式校验/迁移/副本及保存。原智力作品B_w、各实体副本制造及图书馆数字化/目录/更新B_c为不同历史，追踪供应商覆盖并各分配全部受益者一次。旧/捐赠/公有领域存量不因购价为零而零负担，也不按每借阅一件新副本。不虚构未来借阅次数或无限寿命消除制造。 | `ifla-green-libraries-2026` |
| `boundary_physical` | 建筑、保存及馆内路线 | 纳入实际图书馆建筑建造/翻修、材料/物料表范围、家具/书架、照明/暖通/供热、水/保洁/消防/备用及处理/无障碍用户设备并实际归属。保护需求随格式、状况、气候及义务变化，记录实测温度/相对湿度/光/污染物状况及材料特定标准，不普遍采用IFLA设定值。分离建造及运营公用工程、已含及单列暖通/设备，建筑楼面面积LCI须匹配实际结构/阶段/配置。即使无借阅/来访仍保留实体保存基线。 | `ifla-green-libraries-2026` |
| `boundary_digital` | 实际数字馆藏及端点 | 数字访问含实际许可/并发/借阅限制、平台/数字版权/目录、存储/副本/校验/迁移/备份、网络及声明接收设备阶段。目录命中/HTTP/下载/许可到期不是实际借阅返还、访问恢复或阅读。必需技术访问/验收在主范围，可选后续阅读/收听、个人照明或分析用明确实际情景，绝不等同权益时长。数字化后保留实际实体源对象，不假定处置或自动避免印刷收益。 | `ifla-green-libraries-2026`; `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_baseline` | 完整日历池及观测 | 记录全部借阅前/借阅间及请求前/请求间馆藏存储、保护/环境、公共/工作人员场所、闲置容量/信息技术及权益/预留池。按完整有据材料体积/面积/时长/容量/责任权重，将各互斥实际日历池分配保管、出借、检索、场所、其他功能及未完成/未解决桶。归属基线在D前进入各所选分子一次，不只活跃借阅/流量。观测保管期间有其实际有限义务，不要求永久未来闭合，零借阅不消除保存。实质剩余阻断完整性，不虚构未来用户/借阅。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `boundary_fulfilment` | 必需返还/支持及模型 | 所选功能全部实际必需义务仍在主范围：适用P内观测保管/可用、借阅返还/登记/数字撤销/恢复、归架/修补及承诺访问/保留/帮助。完整事件群组须各真实终局及实际必需履约，供应商LCI/预测/截止不是返还或支持证据。完整供应商清单可替代已履约义务兼容资源，不替代实际履约。合理设备/图书/建筑寿命及模型寿命终结为不同清单约定，不证明未来业务已完成。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `boundary_transport` | 采购/馆际及人员 | 纳入声明功能内实际采购/馆际/外展/返还及工作人员/读者业务接入运输，具路线/方式/乘员及多目的归属，不按每借阅一趟或假定数字避免出行。图书馆包裹/包装/车队覆盖与自有包装/燃料互斥。用户行程或阅读若排除/限定，披露较窄结果并比较相同边界，不隐藏必需业务交付或虚构零。 | `ifla-green-libraries-2026` |
| `boundary_supply` | 完整或互斥生命周期及实体去向 | 选择兼容完整图书/作品/权益/建筑/保洁/数字/供应商生命周期，或有凭据互斥阶段。追溯原生单位/参考及实际物料表、化学体系/配置、馆藏/建造/信息技术/客户端/公用工程/处理覆盖，不重复完整包及组成。建筑建造及拆解原生面积须兼容实际清单，不虚构质量面积因子，范围缺失仍为缺口。实际遗漏材料/化学品/燃料/设备/废物/排放及介质须各具体卡。全部实际释放不论许可/合规均计，未知数量/介质不作零/淡水。实际可用转移与废物/未知去向分离，不自动计收益。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `collections` | 实体及数字馆藏获取 | required | 实际馆藏类型、作品、副本及权益 | 前景或兼容供应商生命周期 | 每参考流 |
| `processing` | 编目、保护及数字化 | required | 实际实体/数字处理及保存工作 | 前景或兼容供应商生命周期 | 每参考流 |
| `services` | 实体流通、检索及受支持读者场所 | required | 实际出借/检索/参考及馆内使用功能 | 前景或兼容供应商生命周期 | 每参考流 |
| `digital` | 数字保存、目录访问及实际接收 | conditional | 实际数字馆藏/信息技术及端点路线，不替代全部实体业务 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 图书馆馆舍、保存环境及公用工程 | required | 即使零借阅也实际自有/归属的实体设施，或兼容供应阶段 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配实体馆藏及资产去向 | conditional | 供应寿命终结覆盖以外实际或明确建模兼容生命周期去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：实体及数字馆藏获取 (`collections`)

#### 输入

##### 产品流

###### 印刷装订馆藏图书 (`printed_book`)

实际实体副本/版次/材料/配置。追踪上游清单纸张/印刷/装订及智力作品覆盖，不按每借阅一本新书。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：印刷装订馆藏图书
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 馆藏黑胶唱片 (`vinyl_record`)

条件性实际实体唱片格式及制造/作品范围，不将全部录音视为黑胶。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：馆藏黑胶唱片
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 馆藏音频光盘 (`audio_disc`)

条件性实际音频光盘总成及原创作品范围，与黑胶/图书分离。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：馆藏音频光盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 永久电子馆藏图书获取业务 (`perpetual_ebook`)

实际作品/版本/文件/权益授予及原创出版生命周期，须实际授予/获取证据。观测期间访问不证明全部未来永久支持已履约；calc_collection。

- 选定流：永久电子馆藏图书获取业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_collection`
- 来源：`ifla-green-libraries-2026`

###### 授权电子馆藏图书访问业务 (`licensed_ebook`)

仅实际供应商原生作品月，注明版次、并发、借阅上限、期限/日历、保存/下载/数字版权及生命周期覆盖。永久获取或其他单位须不同兼容卡片；calc_suppliers。

- 选定流：授权电子馆藏图书访问业务
- 流属性/单位：授权作品时长 / title-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 授权数字馆藏录音访问业务 (`licensed_recording`)

实际原生录音作品月权益及保存/访问覆盖，不是观测收听，也不按每借阅假定完整目录；calc_suppliers。

- 选定流：授权数字馆藏录音访问业务
- 流属性/单位：授权作品时长 / title-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 书目编目记录供应业务 (`catalogue_records`)

实际有标识已接收书目记录/集合及范围/来源，含上游创作/更新资源，不是HTTP检索次数；calc_collection。

- 选定流：书目编目记录供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_collection`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_catalogue_records)
  - 上限：max(H_catalogue_records)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 catalogue_records
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 馆藏资料包裹交付业务 (`material_delivery`)

实际供应商原生包裹/路线/质量/配置，注明采购/馆际/返还程，不默认每借阅一包，也不重复内含包装；calc_transport。

- 选定流：馆藏资料包裹交付业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_material_delivery)
  - 上限：max(H_material_delivery)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 material_delivery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：编目、保护及数字化 (`processing`)

#### 输入

##### 产品流

###### 图书馆编目及保护电力 (`processing_electricity`)

真实馆藏、业务或支持窗口实际交流终端用电，无重叠模式/计量纳入可归属照明/信息设备/暖通/充电/闲置损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ifla-green-libraries-2026`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_processing_electricity)
  - 上限：max(H_processing_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 processing_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆处理工作站 (`staff_workstation`)

实际元数据、保护、文字识别或数字迁移工作站，软件角色不增加硬件。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆处理工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆图书数字化扫描仪 (`book_scanner`)

实际兼容扫描仪、校准/分辨率/文字识别路线及源资料操作，不对每项馆藏强制。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆图书数字化扫描仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 无酸纸板馆藏存储盒 (`storage_box`)

实际耐用保护盒，不重复出版者包装，记录观测存量/寿命及匹配废物质量。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：无酸纸板馆藏存储盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_storage_box)
  - 上限：max(H_storage_box)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 storage_box
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆图书数字化业务 (`outsourced_digitisation`)

实际供应商原生已接收页，具页/画幅约定、分辨率/文字识别/元数据/源资料操作及生命周期，替代内含自有扫描仪/工作，不固定每书页数；calc_suppliers。

- 选定流：图书馆图书数字化业务
- 流属性/单位：数字化页 / page
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_outsourced_digitisation)
  - 上限：max(H_outsourced_digitisation)
  - 单位：page
  - 基准：每参考流，按 qa_matched_records 独立核对 outsourced_digitisation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 馆藏保护用无酸纸 (`repair_paper`)

实际实测修补/衬隔用量，不再加入图书制造已含原纸；calc_materials。

- 选定流：馆藏保护用无酸纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`

###### 配制小麦淀粉保护糨糊 (`starch_paste`)

实际成品糨糊组成/用量，现场配制时改用实际粉料/水独立卡，不重复糨糊及原料；calc_materials。

- 选定流：配制小麦淀粉保护糨糊
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_starch_paste)
  - 上限：max(H_starch_paste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 starch_paste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 棉质装订线 (`binding_thread`)

实际实测保护/重新装订线，不是未指定化学品/材料组；calc_materials。

- 选定流：棉质装订线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`

###### 聚丙烯图书保护膜 (`book_film`)

仅实际聚丙烯体系/用量，其他聚合物分开，计实际获取后保护，不重复原封面；calc_materials。

- 选定流：聚丙烯图书保护膜
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`

###### 图书馆射频识别标签 (`rfid_tag`)

实际新增/更换标签及配置，区分已含采购已加工图书的标签；calc_materials。

- 选定流：图书馆射频识别标签
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 保护纸边角废料 (`paper_offcut`)

实际实测单一纸质残余送有证处理，不代表全部保护废物；calc_materials。

- 选定流：保护纸边角废料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_offcut)
  - 上限：max(H_paper_offcut)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_offcut
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚丙烯图书保护膜 (`film_offcut`)

实际独立膜残余/移除膜，避免与完整废图书已含膜重复；calc_materials。

- 选定流：废聚丙烯图书保护膜
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_film_offcut)
  - 上限：max(H_film_offcut)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 film_offcut
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：实体流通、检索及受支持读者场所 (`services`)

#### 输入

##### 产品流

###### 图书馆流通及读者服务电力 (`service_electricity`)

真实馆藏、业务或支持窗口实际交流终端用电，无重叠模式/计量纳入可归属照明/信息设备/暖通/充电/闲置损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ifla-green-libraries-2026`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_service_electricity)
  - 上限：max(H_service_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 service_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆流通服务终端 (`service_terminal`)

实际工作人员/自助借还终端，不按软件角色增加实体机器。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆流通服务终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆流通射频识别读写器 (`rfid_reader`)

未集成完整自助终端的实际独立读写器。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆流通射频识别读写器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 钢制图书馆书架 (`bookshelf`)

实际耐用馆藏书架，不按每书目一个书架。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：钢制图书馆书架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 木制图书馆阅览桌 (`reading_table`)

实际桌及场所/容量范围，不假定人阅读。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：木制图书馆阅览桌
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 木制图书馆阅览椅 (`reading_chair`)

实际椅存量、共享及状况，不按每到访一把新椅。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：木制图书馆阅览椅
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 公共汽车旅客运输业务 (`patron_bus`)

声明范围内实际归属读者/工作人员接入行程，真实方式/距离/目的，不按每借阅一趟专程；calc_transport。

- 选定流：公共汽车旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`ifla-green-libraries-2026`

###### 铁路旅客运输业务 (`patron_rail`)

实际铁路行程/乘员/等级及多目的分配，不假定被数字供应避免；calc_transport。

- 选定流：铁路旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`ifla-green-libraries-2026`

###### 小客车运输业务 (`patron_car`)

实际汽车路线/乘员及图书馆目的份额，无观测乘员不将车辆换算旅客；calc_transport。

- 选定流：小客车运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`ifla-green-libraries-2026`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 图书馆业务，声明功能画像 (`library_service`)

一种所选观测馆藏保管单位期间、完整借阅周期、指定资料检索、有限目录/参考结果或实际馆内使用场所小时；这些功能不与馆藏数量、到访或阅读互换。

- 选定流：图书馆业务，声明功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `ifla-green-libraries-2026`

##### 废物流

##### 基本流

### 过程：数字保存、目录访问及实际接收 (`digital`)

#### 输入

##### 产品流

###### 图书馆数字服务电力 (`digital_electricity`)

真实馆藏、业务或支持窗口实际交流终端用电，无重叠模式/计量纳入可归属照明/信息设备/暖通/充电/闲置损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ifla-green-libraries-2026`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_digital_electricity)
  - 上限：max(H_digital_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 digital_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆目录及保存服务器 (`library_server`)

实际服务器角色/配置，目录/借阅/数字版权/存储功能共享真实宿主。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆目录及保存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆数字保存存储设备 (`digital_storage`)

实际独立存储/副本总成、校验/迁移/保留范围，不重复服务器硬盘。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆数字保存存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆网络路由器 (`network_router`)

完整供应商覆盖以外实际实体图书馆网络设备。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆以太网电缆 (`network_cable`)

实际实体在役长度/配置，不是网络路线距离。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆公共接入电脑 (`public_computer`)

实际公共客户端，分离目录/使用/其他工作负载及供电状态。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆公共接入电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_public_computer)
  - 上限：max(H_public_computer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 public_computer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 可刷新盲文图书馆终端 (`accessible_terminal`)

条件性实际无障碍设备及受支持格式，不普遍额外配置。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：可刷新盲文图书馆终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆出借电子阅读器 (`loan_reader`)

实际出借阅读器存量及所有权/窗口，所借作品及实体设备不同，不按每作品新配阅读器。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆出借电子阅读器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 远程图书馆用户便携式电脑 (`remote_laptop`)

实际技术接收/必需访问或明确声明阅读情景，相对其他/离线使用分配。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：远程图书馆用户便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 远程图书馆用户智能手机 (`remote_phone`)

实际兼容用户端点及正确移动/固定无线局域网接入，不将一台设备等于一位读者。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：远程图书馆用户智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 预留图书馆虚拟机业务 (`hosted_compute`)

实际原生配置/地域/实例小时，含闲置及完整/互斥生命周期；calc_suppliers。

- 选定流：预留图书馆虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 托管图书馆保存对象存储业务 (`hosted_storage`)

实际原生存储GB月、副本/等级/保留/迁移及实际部分月约定，不因零使用消除；calc_suppliers。

- 选定流：托管图书馆保存对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 预留电子图书馆平台业务 (`library_platform`)

实际平台小时/容量/权益/数字版权/支持及生命周期，不与原生许可/作品业务覆盖重叠；calc_suppliers。

- 选定流：预留电子图书馆平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 图书馆互联网数据传输业务 (`data_transit`)

实际供应商原生数据GB/接口/协议层及生命周期，不是下载/借阅/阅读计数；calc_suppliers。

- 选定流：图书馆互联网数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 图书馆固定互联网接入预留业务 (`fixed_access`)

实际连接小时/质量/容量及原生生命周期，含闲置；完整供应替换内含客户设备/网络；calc_suppliers。

- 选定流：图书馆固定互联网接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 图书馆移动接入预留业务 (`mobile_reservation`)

条件性实际原生预留覆盖/容量/就绪小时，含零使用，与完整数据业务基线互斥；calc_suppliers。

- 选定流：图书馆移动接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

###### 图书馆移动数据传输业务 (`mobile_access`)

实际移动GB/质量/生命周期，含实际完整供应商基线或互斥预留，绝不假定闲置为零；calc_suppliers。

- 选定流：图书馆移动数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：图书馆馆舍、保存环境及公用工程 (`facilities`)

#### 输入

##### 产品流

###### 图书馆设施电力 (`facility_electricity`)

真实馆藏、业务或支持窗口实际交流终端用电，无重叠模式/计量纳入可归属照明/信息设备/暖通/充电/闲置损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ifla-green-libraries-2026`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_facility_electricity)
  - 上限：max(H_facility_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 facility_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆建筑建造业务 (`library_building`)

实际匹配建筑总楼面面积建造清单，含材料/施工范围但分离前景运营。含寿命终结完整生命周期，或互斥建造加building_eol择一，绝不并计。保留实际结构/翻修/所有权及物料表/原生面积兼容性。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆建筑建造业务
- 流属性/单位：建筑总楼面面积 / m2
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆建筑翻修业务 (`building_refurbishment`)

实际独立资本翻修项目/原生面积及有据项目寿命，与完整建筑建造/维护互斥；声明已含处理及额外材料废物。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆建筑翻修业务
- 流属性/单位：翻修楼面面积 / m2
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_building_refurbishment)
  - 上限：max(H_building_refurbishment)
  - 单位：m2
  - 基准：每参考流，按 qa_matched_records 独立核对 building_refurbishment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆空气处理机组 (`air_handler`)

实际通风/保存/人员使用空气处理，被动式馆舍不自动要求。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆空气处理机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆压缩式冷水机组 (`chiller`)

实际制冷总成及制冷剂/充注范围，仅实际互斥转移时单列制冷剂。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆压缩式冷水机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆供热锅炉 (`heating_boiler`)

实际自有锅炉，与采购集中供热及建筑设备集成覆盖分离。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆供热锅炉
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 图书馆发光二极管顶灯 (`led_luminaire`)

实际灯具及数量，未已含所选建筑建造包。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：图书馆发光二极管顶灯
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_led_luminaire)
  - 上限：max(H_led_luminaire)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 led_luminaire
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定式铅酸备用蓄电池 (`backup_battery`)

实际化学体系/净存量，未含完整不间断电源总成，其他体系分开。 匹配窗口实测实际存量及有据日历寿命；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ifla-green-libraries-2026`

###### 热水集中供热供应 (`purchased_heat`)

实际计量采购热量/温度/供应边界及兼容供应商生命周期，不与自有锅炉燃料及输配损耗重复；calc_utilities。

- 选定流：热水集中供热供应
- 流属性/单位：能量 / MJ
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_purchased_heat)
  - 上限：max(H_purchased_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 purchased_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆供热天然气燃料 (`natural_gas`)

实际自有锅炉燃气，实测质量或一次有据压力/温度/组成特定体积密度转换，不用通用燃气密度；calc_utilities。

- 选定流：图书馆供热天然气燃料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_natural_gas)
  - 上限：max(H_natural_gas)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 natural_gas
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆设施保洁业务 (`building_cleaning`)

仅实际供应商原生清洁面积及实际服务事件/质量，含定义化学品/水/能量/废物生命周期，移除重叠前景供应，不假定保洁频率；calc_suppliers。

- 选定流：图书馆设施保洁业务
- 流属性/单位：清洁楼面面积 / m2
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_building_cleaning)
  - 上限：max(H_building_cleaning)
  - 单位：m2
  - 基准：每参考流，按 qa_matched_records 独立核对 building_cleaning
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆非冷却用自来水 (`sanitary_water`)

实际非冷却卫生/清洁/保护供应，具有总表/分表平衡，排除冷却及供应商已含水；calc_water。

- 选定流：图书馆非冷却用自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_water)
  - 上限：max(H_sanitary_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆建筑拆解及处理业务 (`building_eol`)

条件性兼容项目原生楼面面积寿命终结资源模型，具实际建筑/物料表及完整去向/处理范围，仅建筑LCI寿命终结覆盖外适用。年度等效模型与实际有日期已完成项目不同，不作未指定混合拆除废物流或固定千克每平方米；calc_retirement。

- 选定流：图书馆建筑拆解及处理业务
- 流属性/单位：建筑总楼面面积 / m2
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_building_eol)
  - 上限：max(H_building_eol)
  - 单位：m2
  - 基准：每参考流，按 qa_matched_records 独立核对 building_eol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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
- 来源：`ifla-green-libraries-2026`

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
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 图书馆冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：图书馆冷却自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`ifla-green-libraries-2026`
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

###### 剔除但可继续使用的印刷馆藏图书 (`reusable_book`)

实际可用转移/捐赠/出售，具测量标识/状况及下游责任，不是废物回收，也不自动计避免图书收益；calc_retirement。

- 选定流：剔除但可继续使用的印刷馆藏图书
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_reusable_book)
  - 上限：max(H_reusable_book)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 reusable_book
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

###### 送外部处理的图书馆生活废水 (`sanitary_wastewater`)

仅实际有表征废水溶液送外部处理，不是直接受纳水排放，也不假定全部入口自来水；calc_water。

- 选定流：送外部处理的图书馆生活废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_wastewater)
  - 上限：max(H_sanitary_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

###### 图书馆非冷却用水向空气排放的水蒸气 (`noncooling_vapour`)

仅指定非冷却范围实际测量/平衡的向空气蒸发水。材料内含或随材料转移的水在cp_water/calc_water中单列存量/转移，除非确实蒸发，不归入水蒸气；未知保留缺口；calc_water。

- 选定流：图书馆非冷却用水向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_noncooling_vapour)
  - 上限：max(H_noncooling_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 noncooling_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

### 过程：匹配实体馆藏及资产去向 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废印刷装订馆藏图书 (`retired_printed_book`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废印刷装订馆藏图书
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_printed_book)
  - 上限：max(H_retired_printed_book)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_printed_book
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废馆藏黑胶唱片 (`retired_vinyl_record`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废馆藏黑胶唱片
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_vinyl_record)
  - 上限：max(H_retired_vinyl_record)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_vinyl_record
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废馆藏音频光盘 (`retired_audio_disc`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废馆藏音频光盘
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_audio_disc)
  - 上限：max(H_retired_audio_disc)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_audio_disc
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆处理工作站 (`retired_staff_workstation`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆处理工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_staff_workstation)
  - 上限：max(H_retired_staff_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_staff_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆图书数字化扫描仪 (`retired_book_scanner`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆图书数字化扫描仪
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_book_scanner)
  - 上限：max(H_retired_book_scanner)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_book_scanner
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废无酸纸板馆藏存储盒 (`retired_storage_box`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废无酸纸板馆藏存储盒
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_storage_box)
  - 上限：max(H_retired_storage_box)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_storage_box
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆流通服务终端 (`retired_service_terminal`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆流通服务终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_service_terminal)
  - 上限：max(H_retired_service_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_service_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆流通射频识别读写器 (`retired_rfid_reader`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆流通射频识别读写器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_rfid_reader)
  - 上限：max(H_retired_rfid_reader)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_rfid_reader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废钢制图书馆书架 (`retired_bookshelf`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废钢制图书馆书架
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_bookshelf)
  - 上限：max(H_retired_bookshelf)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_bookshelf
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废木制图书馆阅览桌 (`retired_reading_table`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废木制图书馆阅览桌
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reading_table)
  - 上限：max(H_retired_reading_table)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reading_table
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废木制图书馆阅览椅 (`retired_reading_chair`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废木制图书馆阅览椅
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reading_chair)
  - 上限：max(H_retired_reading_chair)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reading_chair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆目录及保存服务器 (`retired_library_server`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆目录及保存服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_library_server)
  - 上限：max(H_retired_library_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_library_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆数字保存存储设备 (`retired_digital_storage`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆数字保存存储设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_digital_storage)
  - 上限：max(H_retired_digital_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_digital_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆网络路由器 (`retired_network_router`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆网络路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_network_router)
  - 上限：max(H_retired_network_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_network_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆以太网电缆 (`retired_network_cable`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_network_cable)
  - 上限：max(H_retired_network_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_network_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆公共接入电脑 (`retired_public_computer`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆公共接入电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_public_computer)
  - 上限：max(H_retired_public_computer)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_public_computer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废可刷新盲文图书馆终端 (`retired_accessible_terminal`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废可刷新盲文图书馆终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_accessible_terminal)
  - 上限：max(H_retired_accessible_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_accessible_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆出借电子阅读器 (`retired_loan_reader`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆出借电子阅读器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_loan_reader)
  - 上限：max(H_retired_loan_reader)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_loan_reader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废远程图书馆用户便携式电脑 (`retired_remote_laptop`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废远程图书馆用户便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_remote_laptop)
  - 上限：max(H_retired_remote_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_remote_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废远程图书馆用户智能手机 (`retired_remote_phone`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废远程图书馆用户智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_remote_phone)
  - 上限：max(H_retired_remote_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_remote_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆空气处理机组 (`retired_air_handler`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆空气处理机组
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_air_handler)
  - 上限：max(H_retired_air_handler)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_air_handler
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆压缩式冷水机组 (`retired_chiller`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆压缩式冷水机组
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_chiller)
  - 上限：max(H_retired_chiller)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_chiller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆供热锅炉 (`retired_heating_boiler`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆供热锅炉
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_heating_boiler)
  - 上限：max(H_retired_heating_boiler)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_heating_boiler
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废图书馆发光二极管顶灯 (`retired_led_luminaire`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废图书馆发光二极管顶灯
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_led_luminaire)
  - 上限：max(H_retired_led_luminaire)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_led_luminaire
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废固定式铅酸备用蓄电池 (`retired_backup_battery`)

仅匹配实际资产/副本、外部废物去向分数及实测净质量桥，可用转移/未回收/未知不默认为本废物。同一资产/阶段日历模型与实测期处置绝不叠加；calc_retirement。

- 选定流：废固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ifla-green-libraries-2026`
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
| `allocation_collection` | 作品、副本、数字化及元数据 | 分别追踪原智力作品、各制造副本及实际图书馆数字化/目录/保护增量，含供应商边界。资源至作品及作品至全部受益者划分各按完整总量一次，实际副本/日历制造份额与内容复用及业务分配不同。旧/捐赠/财务已折旧存量不自动为零LCI，应有寿命/群组历史而非价格证据。不按每借阅计完整原创或新实体书，不虚构未来借阅总数/寿命稀释存量。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `allocation_pools` | 馆藏/馆舍/信息技术闲置及用户 | 优先专用记录/计量/资产。将各完整互斥日历场所/保护/照明/暖通/副本/权益/存储/信息技术池按有理由材料体积/面积时长/容量/预留/负载键及全部受益者划分实际保管/出借/检索/场所/其他功能及未完成/剩余责任。即使零借阅/流量，归属固定基线也在D前入所选分子一次。不仅以成功交易消除空库架/闭馆日或闲置数字保存，未解决实质池仍不完整。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `allocation_lifecycle` | 完整供应、实体去向及比较 | 完整兼容作品/副本/权益/建筑/保洁/信息技术资源生命周期仅替代一次内含组成，仍须实际履约记录。同一实体资产/阶段日历模型寿命终结及实测期处置为不同一致备选模式，不叠加；可用转移、未回收/未知及废物去向分离，不自动计避免生产收益。实际馆藏/设施支撑零使用保管，阅读/到访/借阅不同，实体/数字比较须匹配内容、质量、期间、出行/使用及完整边界，不预设数字更低影响。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | collections; services; digital | 保管、借阅、检索/查询及场所终局 | 馆藏/流通/目录/权益/占用及支持记录 | 画像/模式；实际图书馆及出租/档案/内容功能；单位/副本/作品/卷/书目/许可/并发/格式/版次/状况；实际P/期限/UTC及保管/位置/义务区间；实测保存质量/可用性；借出/续借/实体返还/登记/修补/归架/遗失/数字撤销/恢复；准入群组含失败/开放；查询范围/结果/覆盖/实际端点；场所人员实际占用而非仅预订；各终局及必需支持；D | 将实体盘存/权益台账及区间并集与实际保管/借阅/查询/场所证据核对。保管P为观测有限义务，不是未来借阅估计，区分馆内/出借/外包状况。完整事件群组须实际返还或其他真实失败终局及全部必需支持履约，仅到期日/截止/预测/LCI不能证明。实际阅读分开，不用馆藏/借阅/座席数代表 | Item(s); wall s; 实际日历时长 | 逐存量/义务/借阅/查询/占用/支持事件及期间核对 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_collection` | collections; processing; digital | 作品/副本/权益历史及图书馆增量 | 获取/来源/版次及制作/数字化记录 | 原创作品B_w及出版者覆盖；实体副本材料/制造/运输；图书馆B_c目录/扫描/文字识别/迁移/保护；实际历史窗口/计量/资产日期/寿命/寿命终结/出行；授予/权益及已接收记录/页面范围；全部版本/副本/格式/受益者及不同复用/实体/业务份额；实际履约及资源模型 | 先按真实源窗口建立历史原创及图书馆增量再分配，追溯完整供应商及自有阶段，不因年代/捐赠/版权状态假定零。实体副本制造与智力创作及数字转换分离，供应商LCI不证明获取/支持已实际履约。保留不确定性，不虚构通用图书寿命/借阅次数 | Item(s); page; 实体单位 | 逐作品/副本/权益获取及实际处理增量 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_assets` | collections; processing; services; digital; facilities | 副本/设备/建筑存量及日历寿命 | 实体存量/资产/群组/物料表及实际建筑记录 | 资产/副本/型号/版次/材料/总成；实际原生数量/净千克/实体米/楼面平方米；真实日期/存量变化/位置/所有权；建造/翻修/运营/寿命终结阶段覆盖；原创/制造历史；真实源/业务日历交集T/有据寿命L；馆藏状况/群组生存证据，不以财务折旧替代；全部受益者份额 | 核对实际馆内/出借/外包存量及完整总成、复用/捐赠/租赁历史。在役日历含闲置/关机/睡眠及零借阅保管，不用通电小时/历史年龄。源B_c在复用前用自身日期，不裁当前P。楼面面积LCI须匹配实际建筑/物料表及内含设备/运输/寿命终结，否则缺口或互斥实际材料卡。缺失寿命/历史不为零，也不假定无限 | Item(s); kg; m; m2; 日历时长 | 逐实体存量变化及实际源/观测期间 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_materials` | processing | 实际保护/标签投入及残余 | 采购/库存/工单及实测材料平衡 | 具体纸/糨糊/线/膜/标签产品及配方；期初/收入/期末/外部转移；实际修补/使用千克或标签数量；留在图书内及移除残余；新增及内含产品覆盖；净废物质量/特征/去向；业务/群组份额 | 分别测量实际消耗及净残余，留存修补材料为存量，不立即当废物。完整已加工图书产品排除内含标签/封面重复，边角料/移除残余与后续完整废图书分离。不同化学品/聚合物/其他实际材料须各自卡片 | kg; Item(s) | 逐获取/使用/修补/废物事件及存量核对 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_energy` | processing; services; digital; facilities | 照明/暖通/馆藏/信息技术及客户端电力 | 校准计量、模式抽样及环境/位置记录 | 站点/设备/计量/交流供应；实际期间/源窗口；分时千瓦时/模式小时/群体；供热/制冷/照明/信息设备/扫描仪/充电；实测材料特定环境/光/状况及义务；馆内及借出图书；闭馆日/闲置池、全部材料体积/面积时长/用户/工作负载份额；电网/发电机/供应商范围 | 核对整设施/设备计量层级及代表性实际模式，不重复信息设备/照明/暖通/充电或电网/发电机。零借阅/到访仍保留观测保护/可用场所/信息技术基线，材料环境标准为场所特定，不抄设定值。历史处理源窗口在复用前核算，实际用户阅读情景与许可时长分开 | kWh; h | 实际P/窗口内分时/季节/开闭馆/模式抽样 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_suppliers` | collections; processing; digital; facilities | 权益/数字化/托管/接入/保洁原生业务 | 实际合同/授予/验收、供应商LCI及计数 | 供应商/产品/版本/阶段；原生作品月/日历/并发/借阅上限/权益、数字化页/画幅/分辨率/文字识别、实例小时/配置、GB月/副本/保留、平台/接入小时/容量、GB/协议层及清洁平方米/服务事件；实际履约/支持记录；完整来源/作品/副本/建筑/信息技术/客户端/水/能量/化学品/寿命终结覆盖；实际池/份额及窗口 | 独立于LCI模型核验原生单位及实际产品/验收/支持。完整供应商资源生命周期或互斥阶段/基线/变量组成，不再计内含自有存量/公用工程。保留零使用授权/保留/预留容量及完整日历池。永久授予或页面计数等其他单位须实际匹配卡，不虚构期限/页数/流量换算 | title-month; page; instance-h; GB-month; h; GB; m2 | 逐实际授予/验收/预留/使用/月/保洁及完整池 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_transport` | collections; services; facilities | 实际包裹、采购/返还及工作人员/读者行程 | 承运/工单、路线调查及乘员/目的记录 | 路线/阶段/日期/作品/资产/群组；实际包裹数/质量/尺寸/供应商原生参考、车辆/旅客公里/方式/乘员/等级；采购/馆际/外展/返还；工作人员/读者接入及多目的图书馆份额；全寿命资本部署/回收及实际期间维修；T/L/所有权；包装/燃料/供应商覆盖 | 实际业务/借阅/馆藏/来访程及维修在真实窗口直接计，不按每借阅一次到访/行程/包裹，返程/多目的分配须记录。初始资本及年度等效回收遵循匹配资产T/L，实际事件回收须一致制造/寿命终结模式。原生包裹/车辆/旅客单位分开，无实际基准不转载荷或乘员，不重复内含包装/燃料 | Item(s); vehicle-km; passenger-km | 逐实际运输/行程/项目及声明抽样期间 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_utilities` | facilities | 采购热量、实际燃料及燃烧 | 热/燃气/燃料计量、库存及碳/烟气记录 | 集中供热MJ及供回边界；燃气/柴油原质量/体积及实际压力/温度/组成/密度；燃料期初/收入/期末/转移；自有锅炉/发电机及采购供应；化石碳/氧化或实测烟气千克；全部污染物及份额记录 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对真实计量热量及燃气/燃料质量平衡，必要时一次有据体积转质量。自有燃烧及采购热/电互斥，不默认密度/碳/氧化/排放因子。二氧化碳采用测量或特定碳平衡，其他实际污染物独立卡 按来源核对各股净排放与同边界总量。 | MJ; kg; m3 | 逐计量/燃料事件及实际期间核对 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_water` | facilities | 非冷却水、废水及蒸发 | 总/分计量、溶液/组成及处理/存量记录 | 互斥非冷却子系统入口/出口/存量；原立方米/溶液千克、温度/组成/密度及水分数；市政及材料内含/复用投入、冷却及供应商覆盖；生活外送处理千克、蒸气、内含/保留/转移水、实际直接释放/污染物/介质、未知缺口；份额 | 定义无重叠整体/子系统边界。立方米按实际有限正密度转溶液千克一次，再按有据[0,1]分数转水组分千克；保留完整废水溶液千克作送外部处理的废物输出/转移。材料内含水单列存量/转移，除非有据实际蒸发，不归入蒸气。全部水组分与存量/蒸发/其他转移核对，不假定全部自来水入排水或复用产生新外部水。实际直接释放不论许可须特定介质/污染物卡，未知仍为缺口，不作零/淡水 | kg; m3 | 逐实际转移/使用及月度/观测期间平衡 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |
| `cp_retirement` | collections; facilities; retirement | 副本/设备/建筑去向及原生桥 | 净称重、群组/物料表及实际转移/处理记录 | 具体副本/资产/总成/群组/阶段；原生数量/千克/实体电缆米及匹配实测千克每件或千克每米、或直接净千克；建筑实际楼面面积/物料表兼容完整拆解资源范围及寿命终结覆盖；所选年度等效T/L或实际有日期事件/制造核对；可用/捐赠/未回收/未知/废物分数及去向；原责任/历史/供应商重叠；份额 | 各实体废物流选一个实测净质量桥，不固定副本/设备重量，不以路线换电缆。完整废总成及移除纸/膜/标签部件互斥。实际可用图书为产品转移，不是废物/自动收益。同一资产/阶段模型寿命终结及实测期处置不叠加。建筑原生面积完整处理模型须实际匹配物料表/阶段，无支撑时取互斥具体材料流/LCI或保留缺口，不假定混合拆除千克或未来处理已履约 | kg; Item(s); 实体m; m2; 日历时长 | 逐实际/建模去向记录及匹配源/业务窗口 | 真实作品/副本/来源及所选观测/业务窗口，全部期间完整事件或标注部分同W比，明确抽样/缺口 | 全部所选馆藏/材料/画像及实际馆舍/自有/供应商/用户资源 | 每参考流 | 原始盘存/合同/义务日志、校准、材料/物料表及完整池/供应商/群组核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | library_service | 保管期间D=Σ实际同质馆藏单位P内合格保管区间/duration(P)，实际占用馆内场所D=Σ合格场所/人区间并集/3600，均不假定借阅或人阅读。事件D分别计实际已履约借阅周期、资料检索或有限咨询结果。完整C含全部准入尝试、自身全部期间输出/资源及各真实终局/必需返还/支持，未知/开放/截止/预测仅可部分/情景。期间比用同W清单/输出及跨期/在制，不称完整每事件生命周期。有限观测保管/场所功能用实际P/状态及到期义务，不要求无限未来借阅闭合。不混实体副本/书目/权益/座席/到访或月/年约定。输出固定1Item(s)。 | cp_function | 一个所选图书馆功能 | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| `calc_collection` | 实际作品/权益/元数据及图书馆增量 | 先按实际源窗口实体资源及记录建历史智力作品B_w及图书馆编目/数字化/保护增量B_c，再复用。资源至作品及作品至全部格式/副本/产品受益者各按完整总量划分一次，最终合并归属/D一次。实体副本制造/日历存量在calc_assets另匹配，不按每借阅重创原创。完整供应商阶段排除相同自有记录，价格/捐赠/年代不等于零足迹。观测实际授予/获取/处理/维护履约，LCI本身不证明。归属作品份额匹配实际保管P或完整事件群组，或明确历史遗漏的同W部分范围。 | cp_collection; cp_assets; cp_energy; cp_function | 每参考流具体作品/业务资源 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_assets` | printed_book; vinyl_record; audio_disc; staff_workstation; book_scanner; storage_box; service_terminal; rfid_reader; bookshelf; reading_table; reading_chair; library_server; digital_storage; network_router; network_cable; public_computer; accessible_terminal; loan_reader; remote_laptop; remote_phone; library_building; building_refurbishment; air_handler; chiller; heating_boiler; led_luminaire; backup_battery | 各投入=Σ_s(互斥变化片s内净原生存量Item(s)/千克/实体米/实际建造或项目楼面平方米×T_s/L_s×一次归属份额)/D。T_s为实际在役日历与真实作品/副本/源或所选保管/事件/场所窗口交集，含关机/睡眠/闲置/零借阅存量，绝不用历史年龄/通电小时。L_s为相同单位有据材料/副本/设备/建筑/项目日历有效寿命，不是财务折旧或虚构借阅数。追踪原历史、实际变化及完整总成/供应商阶段，内容复用与实体寿命分离，已建B_w/B_c因子不再应用。保管存量位置/借出状态不同于暖通库架占用，建筑完整建造及灯具/运输/寿命终结仅一次。缺失寿命/历史保留缺口，不默认零/无限。 | cp_assets; cp_collection; cp_function | 每参考流原生副本/资产/建筑投入 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_materials` | 实际保护材料及残余 | 各具体材料投入=期初+收入-期末-外部未使用转出，核对实际消耗千克或新增/更换标签数×一次份额/D。完整已加工副本投入排除内含材料/标签。残余输出=实际实测具体净千克×一次份额/D，区分留存修补材料、可用存量及移除边角料/膜。寿命终结完整图书/盒废物排除已单列移除部件。未知平衡/去向不为零，实际其他化学品/材料须独立卡。 | cp_materials; cp_function | 每参考流各具体原生投入/残余 | `ifla-green-libraries-2026` |
| `calc_energy` | processing_electricity; service_electricity; digital_electricity; facility_electricity | 各电力行=Σ(无重叠实际分时电量×一次最终资源/功能份额)/D，抽样时先实际实测模式功率×模式/群体时长。采用复用前历史处理/创作窗口、含闭馆/零借阅期间实际保管P、完整匹配事件/支持窗口或部分同W范围。完整保存/照明/暖通/场所/信息技术/客户端闲置池核对全部受益者/剩余，归属基线计一次，不只借还/请求CPU。采用实际材料/状况环境标准及传感记录，不固定IFLA温度/湿度因子。不重复B_c/站点设备/供应商/电网发电机，不从许可时长假定阅读小时。 | cp_energy; cp_assets; cp_collection; cp_function | 每参考流千瓦时 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_suppliers` | 原生权益/数字化/托管/接入/保洁 | 各实际作品月/页/实例小时/GB月/平台或接入小时/GB/清洁平方米投入=匹配窗口实际原生数量×一次份额/D。保留真实期限/日历/并发/借阅上限/已接收页/画幅/质量/等级/副本/保洁事件条件，不假定页数或借阅数。核对零使用授权/保留/闲置/权益/存储池，完整兼容供应或互斥阶段，不重复内含自有扫描仪/馆藏/设备/能量/水/寿命终结。实际授予/已接收数字化/保洁/支持分别具证，资源LCI及未来义务预测不证明履约。缺失原生/供应商范围保留缺口，不任意转换。 | cp_suppliers; cp_function | 每参考流原生供应投入 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_transport` | 实际资料及工作人员/读者运输 | 真实获取/借阅/返还/业务/源窗口实际包裹数或原生旅客/车辆距离×一次归属份额/D，不假定每借阅行程/包裹/到访，乘员及多目的归属采用实际。初始资本部署=全寿命匹配路线×关联资产/群组T/L×份额/D，更换部署遵循更换资产。实际期间维修不再摊销。回收用匹配全寿命路线×年度等效T/L，或一致制造/事件寿命终结的实际有日期路线，绝不并计。实际返程/动员一次，不重复内含燃料/包装/完整供应商。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生运输投入 | `ifla-green-libraries-2026` |
| `calc_utilities` | purchased_heat; natural_gas; backup_diesel; combustion_co2 | 采购热投入=实际计量MJ×一次份额/D，与自有燃料供热互斥。各燃气/柴油使用=期初+收入-期末-外部转移减燃前泄漏和报废量，实测千克或原体积×有据实际状态密度一次，投入×一次份额/D。向空气二氧化碳=Σ所选实测烟气千克，或各燃料千克×有据化石碳分数×氧化分数×44/12，再一次份额/D，选择无重叠来源/方法。44/12为CO2/C化学计量质量推导，不是IFLA/ITU排放因子。不同时计采购发电电力及其同一燃料，其他实际污染物独立卡。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流具体MJ/千克交换 | `ifla-green-libraries-2026` |
| `calc_water` | sanitary_water; sanitary_wastewater; noncooling_vapour | 互斥非冷却水子系统中，原立方米按实际温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据[0,1]分数。期初+全部外部水组分投入=期末+外送处理废水所含水+蒸气+实际内含/输出/其他有据出口，均千克，内部复用相抵。材料内含水单列存量/转移，仅有据实际蒸发部分进入蒸气。生活废水转移保留完整溶液千克而非仅水，不假定全部入口成排水。不重复总/分计量冷却及供应商已含水。实际直接释放/污染物不论许可须特定介质/卡，未知数量/介质仍缺口，不作零/淡水。各实际交换×一次份额/D。 | cp_water; cp_function | 每参考流具体千克交换 | `ifla-green-libraries-2026` |
| `calc_cooling` | 全部冷却卡 | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。记录全部实际水/污染物释放，不论许可/合规状态，含未获准或意外释放；合规另作元数据，不得移除物理平衡项。未知数量/介质保持明确未解决释放/平衡缺口，绝不视零或假定淡水去向。污染物/溶质输出及实际其他受纳水体须独立基本流卡，外送处理废水是废物转移，不是直接淡水排放。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_function | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | 实体馆藏/设备及建筑去向 | 各废物卡选一个净质量桥：校准批量净千克，或匹配数量×实测千克每件、实际实体电缆米×实测千克每米、或原生电池/材料千克。不固定图书/设备质量，不重复包装/移除部件，不以路线/纤芯长度作电缆。年度等效实体废物=Σ(原生存量质量×同资产/日历T/L×有据废物去向分数×一次份额)/D，与制造一致。实际有日期处置仅在明确制造/群组/时间核对后用实测事件质量×去向×份额/D，不再T/L；同一资产/阶段两模式绝不叠加。实际可用图书输出=具证可用转移数量×份额/D，记录状况/所有权/历史，不作废物或自动收益；其他可用格式须自身卡。分离未回收/未知/原位去向，不假定零。building_eol模型用兼容实际楼面面积/物料表完整处理资源数量×匹配T/L×份额/D，或核对事件模式下实际已完成项目数量×份额/D；仅已含建筑寿命终结之外适用，不以通用质量面积或未指定混合废物替代。清单模型寿命终结不证明未来处理/支持已实际完成。 | cp_retirement; cp_assets; cp_function | 每参考流具体废物/产品/原生处理 | `ifla-green-libraries-2026` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | library_service | 一种实际图书馆功能/画像、同质材料/副本/权益/单位/状况/无障碍/期间/端点/质量。区分保管存量、馆藏/书目/卷/副本、许可并发、闭合出借、检索、查询结果、占用场所、到访及实际阅读，不无条件换算或合并D。图书馆与出租/档案/内容按实际供应功能评估，不仅按收费/公共所有权/格式。实体/数字比较仅匹配功能/质量/出行/使用及完整馆藏/建筑/信息技术边界，不自动数字占优。 | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| quality_histories | 原创作品、副本及耐久实体馆藏 | 保留原智力创作B_w、制造实体副本及图书馆目录/数字化/保护B_c覆盖矩阵，各阶段在供应商/自有记录间仅一次。完整图书/副本LCI若已含原创或运输，不再相加；上游历史缺失不因年代/捐赠/价格视零。用真实历史源窗口及实际实体存量/日历寿命证据，不裁当前期间、不虚构副本/借阅数或财务折旧。内容复用、实体寿命及业务分配为不同完整划分。永久/珍藏或超过名义寿命存量须有据历史/寿命情景或明确缺口，不作无限零份额。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| quality_windows | 观测保管、事件闭合及完整基线池 | 观测保管P要求实际有限保管义务/质量/位置及到期支持，不要求未来借阅闭合；零借阅/到访仍保留保存/馆舍/权益/信息技术清单。完整事件群组要求各真实终局、实际返还/撤销/恢复及必需支持履约，到期日/预测/截止/完整供应商LCI不证明。未知/开放/删失义务仅可部分/期间/情景，同W部分比保留期初转入/期末转出/在制桥。全部借阅前后/请求前后及保管/场所/环境/存储/闲置/预留池核对全部功能/受益者/剩余，归属基线入分子一次。实质剩余阻断完整声明，不虚构未来借阅者。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| quality_physical | 原生材料/建筑/公用工程/去向及身份证据 | 须实际实体副本/设备/物料表/原生面积/供应商覆盖、实测寿命/净质量桥及一致模型或事件寿命终结，同一资产/阶段模式不叠加。材料特定环境/状况取实际记录，不用通用IFLA温湿度或抵消收益。完整供应商资源模型不是已履约义务，合理实体寿命/模型寿命终结与未来支持事实分开。全部实际释放不论许可，未知数量/介质不作零/淡水。正式官方直读身份/属性/单位收据仅支持兼容UUID，不作新认证、科学审批或默认图书/设备/建筑因子。 | IFLA/信息技术/化学语境及实际存量/计量/履约/直读身份记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 参考及图书馆画像 | 要求固定1Item(s)、一种同质实际图书馆画像及全部限定。保管P用实际单位/义务区间并集，无须借阅；借阅周期须实际交付/返还或数字执行/恢复及支持，不用点击/到期日；咨询/检索及实际场所占用各有谓词。馆藏/书目/副本/权益/座席/到访/借阅/阅读不可相加，异质格式/期间/质量不自动等效。实际期间/日历同质且有真实UTC边界，不混月/年或固定365日。明确匹配实体/数字比较全部边界及实际功能，不自动认为数字更低影响。 | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| `validate_history` | 原创、副本、观测期间及支持 | 核验B_w/副本制造/图书馆B_c阶段覆盖一次及复用前真实历史资源窗口，不裁当前P或按每借阅新副本/原创。实际保管P及到期义务有限具证，零借阅仍保留长期馆藏/馆舍保存。完整事件要求各真实终局/必需返还/支持履约，不用预测/截止/供应商LCI，缺失/开放/删失义务仅可部分/情景。全部期间事件分子/D或部分同W比须跨期/在制桥，完整日历池归全部实际功能/剩余，不虚构未来借阅/寿命消除存量或基线。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `validate_finite` | 全部实体及功能计算 | 全部原数量有限非负，资源/复用/组成/碳/氧化/去向份额有限[0,1]且完整权重/去向核对。D、实际P/窗口/期限/月/年时长、全部日历寿命、作分母的实际楼面/参考面积、实测燃气/水密度及千克每件/千克每米桥、分配总量及各除数有限严格正。缺失/非有限/零负分母或无支撑单位/时间/质量/功能转换须失败或明确待审，绝不默认/通过。不作零来访/借阅强度，保留实际保管/设施资源清单。 | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `validate_lifecycle` | 供应商、实体保存及去向 | 核验实际材料馆藏、建筑/物料表及完整或组成制造/运营/运输/寿命终结覆盖，实际热/燃气/照明/暖通/水/信息技术边界互斥。同一资产/阶段模型寿命终结及实测期处置不叠加，可用捐赠/产品转移不自动作废物/收益，不用未指定混合建筑废物或通用质量面积。实际释放不论许可均计含意外，合规另记，未知数量/介质为缺口，不作零/淡水。水组分及溶液、外部处理及直接释放、整设备加储存化学库存/内含预充及重复散装采购或设备带出/回收气体重复分别处理，内部回收相抵。负数/未闭合/未知平衡不通过，不作固定环境/寿命/借阅次数、抵消/数字更绿/阅读/生产率/科学审批声明。 | `ifla-green-libraries-2026`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | natural_gas; backup_diesel | 本 PCR 自定校验规则。分别按统一质量口径核对天然气和柴油的库存变动、供应、燃烧进料及燃前损失。不得跨燃料抵销差额，未解释的差额保留为未解决。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明画像的归因型实际实体/数字图书馆业务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配观测保管或实际完成业务/场所画像、馆藏单位/材料/质量/期间/权益/支持及馆舍/信息技术/用户边界 |
| excluded_use | 出租/档案/内容替代、馆藏/借阅/到访/阅读换算、自动数字占优、通用图书寿命/借阅数/设备或环境/抵消因子、无支撑返还/支持履约 |
| required_metadata | 全部限定、实际材料/副本/权益/日期/状况及作品/制造/数字化矩阵、观测义务/周期/占用及D、全部日历池、供应商原生及建筑/物料表范围、寿命/质量/去向 |
| required_quality_disclosure | 实测/建模/部分保管/环境/可用性及实际借阅/返还/检索/场所/支持覆盖、原创历史/寿命缺口、零使用时借阅前后存储/闲置、用户出行/阅读范围、供应商重叠/原生质量/化学及UUID缺口 |
| update_trigger | 馆藏/副本/权益/状况或保存质量变化，新P/期间/画像/借阅/检索/场所/支持情景，建筑/暖通/许可/供应商/信息技术/原生单位/寿命/去向或分配变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF443,84510/84520. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整收集/编目/保护/检索及出借范围，明确录像带/图书出租排除及档案邻类，不按收费或仅数字规则 |
| ifla-green-libraries-2026 | official_guidance | IFLA Guidelines for Green Libraries,January2026,§§1.2–1.5,3.1–3.4,4.1–4.2,7.1–7.5,8.1. https://repository.ifla.org/bitstreams/9b71fdb8-0d95-492a-8236-dab027791382/download | 无障碍实体/数字馆藏、保存/数字化/文字识别、建筑/材料/照明/暖通/水/废物及实际计量实践语境，不采用比较LCA、数字占优、抵消或通用环境/寿命/借阅因子。具体馆藏/池/历史/画像方程为自拟 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 仅实际信息技术业务/物品/软件/网络/客户端生命周期及日历/共享分配，不是实体保护标准或全馆默认因子，实际义务证据分开 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性数字缓存/变体/部分/范围/304语境，不证明实际整作品访问、借阅到期/撤销、人阅读或能耗 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录，完整实际内含/预充及水平衡为自拟，不采用默认泄漏/全球变暖潜势因子 |
