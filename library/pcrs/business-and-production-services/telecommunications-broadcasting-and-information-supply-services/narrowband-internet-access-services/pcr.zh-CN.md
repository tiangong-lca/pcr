---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.narrowband-internet-access-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 窄带互联网接入服务

## 1. 范围与适用性

本PCR覆盖下行速率严格低于256kbit/s的直接窄带互联网连接，包括有线、无线、卫星及地面固定无线互联网接入。范围依据`unsd-cpc30-narrowband`印刷439页CPC3.0 84221完整注释，采用该阈值，不替换为现代某司法辖区的宽带定义。依相邻84222注释，恰好256kbit/s及更高不属于本子类。以合同及配置并结合运行证据确认所提供/开通的下行服务场景；宽带方案因拥塞、中断或额度耗尽暂时变慢，不自动成为窄带产品，速率场景不明须待审。调制解调器/无线原始线速与应用吞吐不能替代明确的接入服务速率。

实际ISP包可包含电子邮件、客户网页空间、简单网页设计工具、聊天、防病毒/反间谍/防火墙安全软件及技术支持，也可包含远程/其他接入，以及国际漫游、额外邮箱等升级。记录每项提供组件的实际范围/可用性，包括免费组件；零价格不等于零资源。未提供的可选功能须合同/配置证据，不默认零值。84133移动数据服务仍排除；漫游/远程接入或便携Wi-Fi用户设备本身不证明移动数据订阅，保留实际互联网接入服务类型和速率场景。独立托管/内容/互联网电话产品不得暗中并入接入包。

覆盖实际模拟拨号、ISDN及其他合格低速有线接入，以及合格固定无线和固定卫星路线。DSL、同轴或光纤设备仅在所提供接入服务本身满足窄带边界时纳入，而非仅测速较慢。年度账户服务功能为主基准，合同权益时长、连接会话分钟、流量及捆绑邮箱/存储/计算使用是不同数量。保留零会话/零流量账户、空闲/待机及失败/重试/中断资源，服务/设备/供应商生命周期边界不得重叠。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.narrowband-internet-access-services |
| classification_refs | CPC3.0 84221 Narrowband Internet access services；语义背景不构成已接受映射证据 |
| covered_products | 下行低于256kbit/s的直接ISP接入，经合格有线/无线/固定无线/卫星路线及实际附属接入/包功能/升级 |
| excluded_products | 下行达到或高于256kbit/s的接入；84133移动数据订阅；实际接入包之外独立提供的托管/内容/互联网应用 |
| representative_product | 一个当量年度窄带ISP账户，具有明确下行场景、服务水平、会话/流量使用、设备及可选功能包 |
| production_route | 用户接入主机/CPE经实际拨号/ISDN/铜对/同轴/光纤/固定无线/卫星接入、ISP认证/路由及互联网转接，并独立划分功能包计算/支持 |
| market_state | 按可追溯订阅或权益提供的在运营直接互联网接入，不是标称技术名称或计费价格 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供明确的窄带互联网账户权益及其实际连接/使用和捆绑功能 |
| How much | 一个当量年度账户服务，分别保留合格权益账户小时、会话分钟、尝试及交付流量/功能使用 |
| How well | 已证实正下行服务速率低于256kbit/s，声明上行、可用性、连接成功、延迟/丢失、路线及功能配额/质量；不同方案/功能包分层 |
| How long or cycle | 明确连续十二个月日历期，含实际合同权益、独立记录的中断及会话区间 |
| reference_flow_link | access_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度窄带互联网接入账户服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 所提供/开通下行速率及证据；上行速率；接入类型及服务/适用性边界；账户权益/方案/服务水平；研究日期及实际日历小时；合格权益账户小时；连接会话分钟及失败尝试；收发计数层/报头/去重定义；流量质量及GB约定；用户主机/CPE范围；可选邮件/网页空间/网页工具/聊天/安全/支持纳入和配额；远程接入/漫游/额外邮箱条件；供应商阶段边界；资产日期/日历寿命/寿命终止模式；分配及不确定性 |

年度服务使用及真实场景依据`itu-l1410-2024`第7.2.2.3–7.2.2.4条。W=[study_start,study_end)为实际十二个月观测窗口，保留时间戳/时区，H为其实际小时，A为已开通且合格的合同账户权益区间裁剪至明确观测窗口W后、重叠取并集的总和，U=A/H为当量账户年。合同权益仍有效时，闲置/未使用、技术故障、拥塞、停机及维修均保留在A内。仅有日期的取消或真正合同停用改变权益，原因/证据与服务故障分开；退款或服务质量失败不自动减少A。认证别名/多次登录及额外邮箱不产生新账户，真正不同的合同服务实例采用不同账户键。按需拨号权益不表示电路全年占用，会话连接分钟须实测分开。零会话/零流量账户仍承担可用性、设备及功能包/支持份额。U为零或未知时保留期间清单，将归一标为不可用，不能声称可用年度账户数据。计数属性及单位组原始参考单位Item(s)、meanValue1已核实；本PCR采用该原生单位，不声称另一拼写是官方别名，精确年度窄带服务产品UUID仍未解决。

在明确的源/接收交接点及协议层计量流量。提供、线上、计费、确认、唯一受理及应用负载字节分别保留，不能把同一次交付入口和出口观测相加。真实上传/下载及目标接收方分开，在规定层抑制供应商重复/重试副本，同时保留资源负荷。记录压缩/报头/填充规则及丢失/损坏，IP/传输确认不证明更高应用层收到。GB为十进制10^9个八位字节，GiB为2^30字节（`nist-binary-prefixes`）。流量可描述年度账户，但不能替代供给分母；可选流量强度要求同期间同层实测交付为正，属于年度吞吐平均值，不是完整交易/队列足迹。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| narrowband_rate | 服务适用性 | 数据速率 | kbit/s | 在明确服务场景下建立0<所提供/开通下行速率<256kbit/s，256不纳入。保留合同/配置及观测质量，不用现代监管替代或一次瞬时慢速测试。上行速率独立记录，不是子类阈值。 |
| annual_account | 参考产品及全部交换 | 物品数量 | Item(s) | 一个参考流为一个当量年度合格账户，全部交换按每参考流计。合同有效权益小时保留闲置/故障/维修持有，仅有日期的合同取消/停用移除权益。运行可用性和连接分钟是独立质量/使用指标，不能替代本分母。 |
| traffic_layer | 流量台账 | 数据量 | octet; GB | 固定协议/层/报头、方向/接收方及接收受理，分开尝试、重复、线上及计费计数。GB=1000000000字节，每字节8比特；GiB须明确换算。不从低层总量或标称速率推断应用唯一数据。 |
| traffic_scope_context | 流量台账及access_service | 数据量 | octet; GB | 在明确的源/接收交接点及协议层计量流量。提供、线上、计费、确认、唯一受理及应用负载字节分别保留，不能把同一次交付入口和出口观测相加。真实上传/下载及目标接收方分开，在规定层抑制供应商重复/重试副本，同时保留资源负荷。记录压缩/报头/填充规则及丢失/损坏，IP/传输确认不证明更高应用层收到。GB为十进制10^9个八位字节，GiB为2^30字节（`nist-binary-prefixes`）。流量可描述年度账户，但不能替代供给分母；可选流量强度要求同期间同层实测交付为正，属于年度吞吐平均值，不是完整交易/队列足迹。 |
| electrical_units | 购入电力 | 能量 | MJ | 实测千瓦时乘3.6得兆焦。UPS/冷却/CPE电源损耗只计一次，不重复终端电力已含配电损耗。 |
| electricity_lv_identity | network_power_lv, user_power, bundle_power, support_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 已核实的能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`采用兆焦1和千瓦时3.6，本规则不建立中压身份。 |
| asset_overlap | 网络、用户及功能包资产 | 物品数量；长度；质量；体积 | Item(s); m; kg; m3 | 按各实际资产/队列安装及真实退役/服务退出日期计算与观测年的日历交集；仍在役资产以研究期末截尾，不虚构退出日。为服务持有的闲置/关机/维修期仍纳入。模型寿命终止当量与本年观测到的实物退役区分。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确窄带ISP账户人群及实际年度权益/会话/流量/功能包场景，从所需用户设备经接入/ISP至独立划界互联网转接/功能包供应商 |
| starting_condition_role | 声明功能及交接边界，不构成既有/租赁设备或供应商零负荷起点 |
| product_classification_scope | 下行低于256kbit/s直接互联网接入及实际功能包/升级，不自动替代84133移动数据或84222宽带 |
| recursive_input_rule | 购入接入/转接/托管段按精确交接点及原生数量/阶段范围链接，于供应商边界终止递归，不再加入其网络、能源、设备、软件或寿命终止阶段 |
| upstream_dataset_requirement | 匹配能源/材料、实际接入/转接/可用性及功能包服务，网络/用户/功能包设备制造/运输和寿命终止，含精确单位及供应商重叠证据 |
| disclosure | 速率/服务合格性、账户和可用性、会话、流量/协议层、逐项功能包、用户/CPE及供应商边界、年度资产/日期/寿命终止模型、分配、截断及数据/身份缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_complete | 纳入可归属用户接入主机/CPE、有线/固定无线/卫星接入、实际拨号/ISDN终接、ISP认证/路由、互联网对等互联/转接、供电/冷却、制造、运输、运行、软件及寿命终止。实际其他硬件/燃料/化学品/废物/物种独立原子交换纳入。明确接入/功能包之外无关应用/内容服务器排除并披露。 | itu-l1410-2024; unsd-cpc30-narrowband |
| boundary_bundle | 纳入实际邮件、客户网页空间、简单网页设计工具、聊天、防病毒/反间谍/防火墙软件和技术支持，以及实际远程接入/漫游/额外邮箱升级。自有供应资源与完整购入服务互斥。按归属纳入软件开发/分发、预留容量、用户侧执行及支持；功能缺失及供应商已含用户阶段须证据。零价格不是分配依据。 | unsd-cpc30-narrowband; itu-l1410-2024 |
| boundary_supply | 保留账户可用性、预留接入/托管容量、空闲/待机/关机/测试/中断、失败连接/数据尝试、重试及控制。按需线路/会话服务与可用小时基线不同，采用一个完整供应商模型或独立基线/可变组件。零会话/数据也记录完整年度功能。 | itu-l1410-2024 |
| boundary_satellite | 实际卫星接入包含固定终端及应归属空间、发射、地面生命周期、能源及处置，并有寿命/容量分配依据。保留高空排放/再入表征不完整性，不重复供应商已含终端/地面资源。 | arcep-ict-gap-2023; itu-l1410-2024 |
| boundary_omissions | 纳入应归属网络/功能包管理、开通、计费、办公及现场出行。既有或租赁资本不为零负荷。按质量、能源、环境重要性和累积效应共同评价遗漏，披露土建/建筑范围和重要敏感性。 | itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| network | 窄带ISP接入运行 | required | 各合格场景，权益有效时保留故障期，各交换按实际路线/阶段范围纳入 | 权益/接入、ISP/转接及固定年度产出 | 1 Item(s)年度账户 |
| assets | 接入网络资本和寿命终结 | required | 完整供应商阶段之外的实际自有/租赁网络设备，以及关联网络/用户/捆绑功能队列的互不重叠资本货运、安装和寿命终结运输 | 日历交集资本归属及明确寿命终结模式归属 | 每参考流 |
| user | 用户接入设备及电力 | required | 接入功能实际所需且供应商未含的主机/CPE | 设备生命周期及共享活动/待机需求 | 每参考流 |
| bundle | 捆绑互联网功能 | conditional | 有文档且实际提供的逐项功能，包括免费功能 | 自有/购入邮件、网页空间、工具/聊天/安全及升级 | 每参考流 |
| support | 开通及技术支持 | required | 实际技术支持、软件/服务工作、计费和现场工作 | 人员工时/计算/出行/办公资源 | 每参考流 |

### 过程：窄带ISP接入运行（`network`）

#### 输入

##### 产品流

###### 网络低压电力（`network_power_lv`）

计算规则：`normalize_account`。仅实际地理/年度/消费组合匹配的低于1千伏终端供电适用。已含中低压变压/配电损耗不得再加。保留空闲、接入/认证、路由及独立冷却/UPS池。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_power_lv)
  - 上限：max(H_network_power_lv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_power_lv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 网络中压电力（`network_power_mv`）

计算规则：`normalize_account`。实际中压购电按自身转换/交付边界纳入，不又计作低压购电。UUID未验证。

- 选定流：中压交流电网电力
- 流属性/单位：能量 / MJ
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_power_mv)
  - 上限：max(H_network_power_mv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_power_mv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 备用柴油（`backup_diesel`）

计算规则：`normalize_account`。纳入实际测试及中断运行，燃料供应排除另列现场燃烧。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

计算规则：`water_balance`; `normalize_account`。仅实际水冷系统适用，核对存量、液流及纯水释放。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 独立购入R410A补充（`r410a_input`）

计算规则：`normalize_account`。仅独立购入散装R410A。设备清单内工厂预充不作为第二次散装输入，但所含质量是库存边界外部带入。其他实际制冷剂另列具体流。

- 选定流：R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

###### 购入拨号电路承载（`dialup_carriage`）

计算规则：`normalize_account`。仅实际拨号路线连接/尝试工作，明确供应商原生分钟/尝试定义及已含网络阶段。连接分钟不是权益小时，供应商已含基线不得再加。

- 选定流：拨号电话接入承载服务
- 流属性/单位：时间 / min
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 购入窄带接入可用性（`wholesale_access`）

计算规则：`normalize_account`。按一个明确端口/账户记录实际配置低于256kbit/s的可用性。采用一次完整全包或与可变拨号/数据独立的基线，保留零会话，供应商已含CPE不再加入。

- 选定流：批发窄带互联网接入可用性服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 购入固定卫星窄带接入（`satellite_access`）

计算规则：`normalize_account`。实际所提供低于256kbit/s互联网接入，明确轨道/波束/频段/容量/服务水平、权益及供应商空间/发射/地面/终端范围。供应商与自有终端/电力分开，包含空闲可用性。对实际供应商逐一核实所需空间/发射/地面/终端阶段，未覆盖阶段保持明确数据/身份缺口并须补全，不能假定零。

- 选定流：固定位置窄带卫星互联网接入服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_access)
  - 上限：max(H_satellite_access)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_access
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入互联网转接流量（`internet_transit`）

计算规则：`normalize_account`。记录供应商原生流量/报头/方向单位及实际字节换算。完整流量因子与独立端口基线不能重叠，仅每GB数据不能建立零使用端口负荷。

- 选定流：明确交接点十进制1GB互联网转接服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 购入互联网转接端口可用性（`transit_availability`）

计算规则：`normalize_account`。按实际预留/共享端口容量及服务水平纳入，包括零流量。仅采用完整转接/接入供应商清单未含基线，保留原生配置及实际小时。

- 选定流：互联网转接端口可用性服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 年度窄带账户产出（`access_service`）

固定参考产出为1 Item(s)，不分配或再次除U。观测年度账户功能包含实际零使用权益及功能包场景。

- 选定流：年度窄带互联网接入账户服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_access`
- 来源：`itu-l1410-2024`

###### 回收R410A散装产品外运（`recovered_r410a`）

计算规则：`normalize_account`。仅独立回收散装气体被接收为可再用产品时适用。内部存储转移及离开设备内残余充注不构成第二次气体外运，不自动抵扣避免生产。

- 选定流：回收R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r410a)
  - 上限：max(H_recovered_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 回收R410A散装废物外运（`waste_r410a`）

计算规则：`normalize_account`。实际独立外运再生/销毁废物；带充设备退出是独立内含质量移动，除非退出前已回收气体。后续处理释放不是现场泄漏。

- 选定流：废R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r410a)
  - 上限：max(H_waste_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却排污水（`cooling_blowdown`）

计算规则：`water_balance`; `normalize_account`。送处理废水，与蒸发及液态漂水分开，不是直接基本排放。

- 选定流：冷却塔排污废水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 冷却蒸发（`water_vapour`）

计算规则：`water_balance`; `normalize_account`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水蒸气，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

###### 冷却液滴漂水（`water_drift`）

计算规则：`water_balance`; `normalize_account`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水滴，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

###### 机组二氧化碳（`diesel_co2`）

计算规则：`combustion_species`; `normalize_account`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：化石二氧化碳，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组氮氧化物（`diesel_nox`）

计算规则：`combustion_species`; `normalize_account`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：氮氧化物，以二氧化氮计，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_nox)
  - 上限：max(H_diesel_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组细颗粒物（`diesel_pm25`）

计算规则：`combustion_species`; `normalize_account`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：小于2.5微米颗粒物，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_pm25)
  - 上限：max(H_diesel_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-32释放（`hfc32_air`）

计算规则：`refrigerant_release`; `normalize_account`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：二氟甲烷（HFC-32），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc32_air)
  - 上限：max(H_hfc32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-125释放（`hfc125_air`）

计算规则：`refrigerant_release`; `normalize_account`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：五氟乙烷（HFC-125），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc125_air)
  - 上限：max(H_hfc125_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc125_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：接入网资本及寿命终止（`assets`）

#### 输入

##### 产品流

###### ISP分组路由器日历寿命当量（`isp_router_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际路由型号及端口配置，完整硬件在各功能间只计一次。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：ISP分组路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网远程接入集中器日历寿命当量（`access_concentrator_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际自有拨号/ISDN/认证终接适用，排除完整承载/供应商已含节点。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：互联网远程接入集中器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### DSL接入复用器（DSLAM）日历寿命当量（`dslam_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际独立DSLAM机框/线卡配置及共享端口；已集成于MSAN的相同功能不是第二项DSLAM资产。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：DSL接入复用器（DSLAM）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_dslam_asset)
  - 上限：max(H_dslam_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 dslam_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 多业务接入节点（MSAN）日历寿命当量（`msan_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际集成MSAN包，记录DSL/ISDN/语音/数据功能及完整物理共享，排除已计集中器、路由器或DSLAM部件。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：多业务接入节点（MSAN）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_msan_asset)
  - 上限：max(H_msan_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 msan_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电缆调制解调器终接系统（CMTS）日历寿命当量（`cmts_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际独立CMTS接入终接，含端口/信道配置；已集成于所计CCAP时不额外计资产。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：电缆调制解调器终接系统（CMTS）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cmts_asset)
  - 上限：max(H_cmts_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cmts_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 融合电缆接入平台（CCAP）日历寿命当量（`ccap_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际集成CCAP硬件及容量份额，已含CMTS/机框/线卡不另作完整资产。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：融合电缆接入平台（CCAP）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ccap_asset)
  - 上限：max(H_ccap_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 ccap_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC光节点日历寿命当量（`hfc_node_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际位于完整供应商/机框包之外的HFC光电接入节点，记录节点及射频/光配置，不假定默认HFC拓扑。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：HFC光节点
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc_node_asset)
  - 上限：max(H_hfc_node_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc_node_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### PON光线路终端（OLT）日历寿命当量（`pon_olt_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际OLT机框/端口及PON配置，在全部开通服务间共享；现代物理线速不改变已证实的窄带订户场景。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：PON光线路终端（OLT）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pon_olt_asset)
  - 上限：max(H_pon_olt_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 pon_olt_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 主动以太网接入交换机日历寿命当量（`ethernet_access_switch_asset`）

计算规则：asset_overlap_equivalents; normalize_account。实际主动以太网接入交换机及容量/端口配置，与已计路由或集成机框分开。仅实际自有/租赁且服务于合格低于256kbit/s互联网场景的设施适用，记录实物标识、实际配置、实测千克/Item(s)、寿命及观测年交集。完整批发接入仅在已核实节点/生命周期覆盖时替代这些自有阶段，未覆盖阶段保持缺口，不置零。不提供默认拓扑、质量或功率。

- 选定流：主动以太网接入交换机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethernet_access_switch_asset)
  - 上限：max(H_ethernet_access_switch_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 ethernet_access_switch_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 双绞铜线通信电缆日历寿命当量（`copper_cable_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际合格有线接入，采集电缆米数/对数/线径及千克/米，不用导体米数，避免重复上游承载线路。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：双绞铜线通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 同轴通信电缆日历寿命当量（`coaxial_cable_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。仅在本物理路线提供已证实窄带服务场景时适用；线缆技术名称或慢速测试不是合格证据。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：同轴通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤电缆日历寿命当量（`fibre_cable_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。窄带账户实际使用接入/回传，声明容量共享及供应商边界。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：光纤电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定无线互联网接入基站日历寿命当量（`fixed_radio_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际固定无线窄带接入，不自动把移动数据订阅作为参考产品纳入。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：固定无线互联网接入基站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fixed_radio_asset)
  - 上限：max(H_fixed_radio_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 fixed_radio_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 微波回传收发机日历寿命当量（`microwave_radio_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。仅实际共享回传，供应商服务已含无线/场址包不重计。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：微波回传收发机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸蓄电池日历寿命当量（`lead_battery_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。仅实际此备用化学体系，千克存量不再乘千克/件。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 钢制电信塔架日历寿命当量（`steel_tower_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际场址塔架且位于其他完整资产/供应商包之外。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：钢制电信塔架
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_tower_asset)
  - 上限：max(H_steel_tower_asset)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_tower_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢筋混凝土无线塔基础日历寿命当量（`foundation_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际基础体积及千克/立方米，钢筋在完整基础清单中只计一次。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：钢筋混凝土无线塔基础
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 初始资本公路货运，吨公里基准（`capital_road_tkm`）

计算规则：capital_stage_attribution; normalize_account。采用实际初始设备/队列载荷和路线，匹配原生吨公里清单；仅计完整供应商交付之外运输阶段。同次运输与车辆公里基准互斥。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：重型货车公路货运，吨公里基准
- 流属性/单位：运输 / tkm
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

###### 初始资本公路货运，车辆公里基准（`capital_road_vkm`）

计算规则：capital_stage_attribution; normalize_account。仅实际原生车辆公里，载荷分配及已含空返程须有记录，不自动转换吨公里或默认车辆载荷。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：重型货车公路货运，车辆公里基准
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

###### 初始资本海运（`capital_sea_freight`）

计算规则：capital_stage_attribution; normalize_account。仅实际初始海运及匹配原生服务，具有实测载荷/路线及供应商港口/返程范围，集装箱数不得按虚构载荷换算。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：集装箱船海运货运
- 流属性/单位：运输 / tkm
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

###### 初始资本空运（`capital_air_freight`）

计算规则：capital_stage_attribution; normalize_account。仅实际初始空运，实测货物/路线且匹配供应商边界，不默认距离、载荷或排放因子。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：货运飞机空运货运
- 流属性/单位：运输 / tkm
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_capital_air_freight)
  - 上限：max(H_capital_air_freight)
  - 单位：tkm
  - 基准：每参考流，按 qa_matched_records 独立核对 capital_air_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 资本安装，配置作业基准（`capital_install_job`）

计算规则：capital_stage_attribution; normalize_account。仅实际原生配置安装作业及匹配完整安装清单，包含明确材料/工具/能源/出行。安装工时或自有资源模式替代重叠阶段，未覆盖安装资源保持缺口。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：单配置作业电信设备安装服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_capital_install_job)
  - 上限：max(H_capital_install_job)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 capital_install_job
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 资本安装，安装工时基准（`capital_install_hour`）

计算规则：capital_stage_attribution; normalize_account。仅供应商/前景清单确实按实际安装工时表达且有配置及完整阶段范围时适用。工时本身不是环境因子，不虚构作业至工时换算或叠加完整重叠作业清单。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：单安装工时电信设备安装服务
- 流属性/单位：时间 / h
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

###### 初始安装人员出行（`capital_install_travel`）

计算规则：capital_stage_attribution; normalize_account。仅完整安装/供应商清单之外实测初始安装人员出行，不是经常性年度维护。按实际人员/路线建立人公里，不默认乘员数。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：柴油乘用车客运服务
- 流属性/单位：运输 / person-km
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_capital_install_travel)
  - 上限：max(H_capital_install_travel)
  - 单位：person-km
  - 基准：每参考流，按 qa_matched_records 独立核对 capital_install_travel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 寿命终止公路运输，吨公里基准（`eol_road_tkm`）

计算规则：capital_stage_attribution; normalize_account。将实际或有依据寿命终止收集/处理路线与明确寿命终止模式及原生吨公里匹配。供应商处理已含运输时排除此重复行。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：重型货车寿命终止公路货运，吨公里基准
- 流属性/单位：运输 / tkm
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

###### 寿命终止公路运输，车辆公里基准（`eol_road_vkm`）

计算规则：capital_stage_attribution; normalize_account。同寿命终止阶段采用实际原生车辆公里的备选方式，具载荷/路线/返程证据，不与同次吨公里或完整处理运输模型相加。capital_stage_attribution先把完整阶段数量归属实际关联队列，再应用匹配寿命/观测事件份额，随后年度分配及账户归一各一次。

- 选定流：重型货车寿命终止公路货运，车辆公里基准
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_capital_stages`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 归属ISP分组路由器寿命终止（`waste_isp_router`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废ISP分组路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_isp_router)
  - 上限：max(H_waste_isp_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_isp_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属互联网远程接入集中器寿命终止（`waste_access_concentrator`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废互联网远程接入集中器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_access_concentrator)
  - 上限：max(H_waste_access_concentrator)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_access_concentrator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属DSL接入复用器（DSLAM）寿命终止（`waste_dslam`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废DSL接入复用器（DSLAM）
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dslam)
  - 上限：max(H_waste_dslam)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dslam
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属多业务接入节点（MSAN）寿命终止（`waste_msan`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废多业务接入节点（MSAN）
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_msan)
  - 上限：max(H_waste_msan)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_msan
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属电缆调制解调器终接系统（CMTS）寿命终止（`waste_cmts`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废电缆调制解调器终接系统（CMTS）
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cmts)
  - 上限：max(H_waste_cmts)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cmts
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属融合电缆接入平台（CCAP）寿命终止（`waste_ccap`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废融合电缆接入平台（CCAP）
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ccap)
  - 上限：max(H_waste_ccap)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ccap
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属HFC光节点寿命终止（`waste_hfc_node`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废HFC光节点
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_hfc_node)
  - 上限：max(H_waste_hfc_node)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_hfc_node
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属PON光线路终端（OLT）寿命终止（`waste_pon_olt`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废PON光线路终端（OLT）
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pon_olt)
  - 上限：max(H_waste_pon_olt)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pon_olt
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属主动以太网接入交换机寿命终止（`waste_ethernet_access_switch`）

计算规则：asset_overlap_equivalents; normalize_account。同一实际实物队列及观测年寿命份额的模型寿命终止归属当量，采用实测千克/Item(s)。真实退役日期/质量与当量分开，不重复供应商集成寿命终止或集成机框。

- 选定流：废主动以太网接入交换机
- 流属性/单位：质量 / kg
- 数量规则：按关联记录及明确资本/寿命终止阶段模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ethernet_access_switch)
  - 上限：max(H_waste_ethernet_access_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ethernet_access_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属双绞铜线通信电缆寿命终止（`waste_copper_cable`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废双绞铜线通信电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_copper_cable)
  - 上限：max(H_waste_copper_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_copper_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属同轴通信电缆寿命终止（`waste_coaxial_cable`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废同轴通信电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_coaxial_cable)
  - 上限：max(H_waste_coaxial_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coaxial_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属光纤电缆寿命终止（`waste_fibre_cable`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fibre_cable)
  - 上限：max(H_waste_fibre_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fibre_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属固定无线互联网接入基站寿命终止（`waste_fixed_radio`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废固定无线互联网接入基站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fixed_radio)
  - 上限：max(H_waste_fixed_radio)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属微波回传收发机寿命终止（`waste_microwave_radio`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废微波回传收发机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_microwave_radio)
  - 上限：max(H_waste_microwave_radio)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_microwave_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属固定式铅酸蓄电池寿命终止（`waste_lead_battery`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lead_battery)
  - 上限：max(H_waste_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属钢制电信塔架寿命终止（`waste_steel_tower`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废钢制电信塔架
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_steel_tower)
  - 上限：max(H_waste_steel_tower)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel_tower
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属钢筋混凝土无线塔基础寿命终止（`waste_foundation`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废钢筋混凝土无线塔基础
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_foundation)
  - 上限：max(H_waste_foundation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_foundation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：用户接入设备及电力（`user`）

#### 输入

##### 产品流

###### 模拟拨号调制解调器日历寿命当量（`analog_modem_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际模拟拨号配置及电话接口，不假定电路全天占用。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：模拟拨号调制解调器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### ISDN终端适配器日历寿命当量（`isdn_adapter_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际信道/绑定配置及低于256kbit/s提供场景，不编造标准信道数或速率。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：ISDN终端适配器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### DSL调制解调器日历寿命当量（`dsl_modem_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。仅合同/配置已证明窄带服务，不把拥塞或额度限速宽带方案自动重标。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：DSL调制解调器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### 同轴互联网接入调制解调器日历寿命当量（`cable_modem_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际提供窄带方案及完整设备包，排除已集成或供应商已含调制解调器。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：同轴互联网接入调制解调器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cable_modem_asset)
  - 上限：max(H_cable_modem_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cable_modem_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光网络终端日历寿命当量（`optical_terminal_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。仅实际服务于合格速率场景的CPE，排除其他处已计集成组件。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：光网络终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### 固定无线互联网接入终端日历寿命当量（`wireless_terminal_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际固定/无线接入服务类型及配置窄带场景；设备类型本身不能建立84133排除或适用。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：固定无线互联网接入终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### 固定卫星地球终端日历寿命当量（`satellite_terminal_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际完整天线/射频/调制解调包，且未含于购入卫星接入。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：固定卫星地球终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_terminal_asset)
  - 上限：max(H_satellite_terminal_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_terminal_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 台式计算机日历寿命当量（`desktop_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际用户接入主机，在互联网接入/功能包使用及全部其他功能间分配，不重复设备存量。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### 笔记本计算机日历寿命当量（`laptop_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际便携接入主机，硬件可移动本身不构成蜂窝移动数据订阅。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`

###### 用户主机及CPE电力（`user_power`）

计算规则：`normalize_account`。测实际完整输入/插座需求及活动/空闲状态；共享主机按有依据使用/可用性在功能间分配，不为每项功能各计整机。电源损耗只计一次。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_user_power`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_user_power)
  - 上限：max(H_user_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 user_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 归属模拟拨号调制解调器寿命终止（`waste_analog_modem`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废模拟拨号调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_analog_modem)
  - 上限：max(H_waste_analog_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_analog_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属ISDN终端适配器寿命终止（`waste_isdn_adapter`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废ISDN终端适配器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_isdn_adapter)
  - 上限：max(H_waste_isdn_adapter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_isdn_adapter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属DSL调制解调器寿命终止（`waste_dsl_modem`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废DSL调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dsl_modem)
  - 上限：max(H_waste_dsl_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dsl_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属同轴互联网接入调制解调器寿命终止（`waste_cable_modem`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废同轴互联网接入调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cable_modem)
  - 上限：max(H_waste_cable_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cable_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属光网络终端寿命终止（`waste_optical_terminal`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废光网络终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_optical_terminal)
  - 上限：max(H_waste_optical_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_optical_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属固定无线互联网接入终端寿命终止（`waste_wireless_terminal`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废固定无线互联网接入终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wireless_terminal)
  - 上限：max(H_waste_wireless_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wireless_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属固定卫星地球终端寿命终止（`waste_satellite_terminal`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废固定卫星地球终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_terminal)
  - 上限：max(H_waste_satellite_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属台式计算机寿命终止（`waste_desktop`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废台式计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_desktop)
  - 上限：max(H_waste_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 归属笔记本计算机寿命终止（`waste_laptop`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废笔记本计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_user_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_laptop)
  - 上限：max(H_waste_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：捆绑互联网功能（`bundle`）

#### 输入

##### 产品流

###### 机架式服务服务器日历寿命当量（`bundle_server_asset`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。实际自有邮件/网页/工具/聊天/安全托管或开发基础设施。跨网络及功能包共享实物主机只记录一次，不按应用重复。完整购入供应商服务排除这些重复资产。仅实际观测年持有交集贡献，总成/供应商包互斥。

- 选定流：机架式服务服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`

###### 自有功能包托管电力（`bundle_power`）

计算规则：`normalize_account`。网络/用户/支持计量及购入供应商之外自有邮件/网页/工具/聊天/安全托管/开发电力。保留预留存储/空闲，全站电表不再乘开销。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_bundle_power)
  - 上限：max(H_bundle_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 bundle_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入捆绑邮箱服务（`email_service`）

计算规则：`normalize_account`。实际开通邮箱数小时、配额、存储/保留及消息/流量场景，包括额外邮箱。供应商阶段范围明确是否含能源/硬件/用户软件。采用实际配置功能小时及明确单位配置，或有记录的精确供应商换算。自有实现与完整购入生命周期互斥。

- 选定流：电子邮件邮箱托管服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_email_service)
  - 上限：max(H_email_service)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 email_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入客户网页空间（`webspace_service`）

计算规则：`normalize_account`。实际预留网页空间小时及容量/流量/可用性；客户网页不等于用户访问的所有独立网站。采用实际配置功能小时及明确单位配置，或有记录的精确供应商换算。自有实现与完整购入生命周期互斥。

- 选定流：客户网页托管服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`

###### 购入简单网页设计工具（`webdesign_service`）

计算规则：`normalize_account`。实际捆绑权益、配置、开发/分发及执行范围；完整软件服务已含自有/用户计算不重计。采用实际配置功能小时及明确单位配置，或有记录的精确供应商换算。自有实现与完整购入生命周期互斥。

- 选定流：简单网页设计软件服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`

###### 购入捆绑聊天（`chat_service`）

计算规则：`normalize_account`。仅接入包实际包含的聊天，明确用户/并发/存储及供应商生命周期范围；无关独立聊天订阅不属参考包。采用实际配置功能小时及明确单位配置，或有记录的精确供应商换算。自有实现与完整购入生命周期互斥。

- 选定流：ISP捆绑聊天服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_chat_service)
  - 上限：max(H_chat_service)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 chat_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入捆绑端点安全（`security_service`）

计算规则：`normalize_account`。实际防病毒/反间谍/防火墙功能、设备许可、更新/分发及用户侧执行范围。一个组合供应商服务不重复作为多个完整许可数据。采用实际配置功能小时及明确单位配置，或有记录的精确供应商换算。自有实现与完整购入生命周期互斥。

- 选定流：端点安全软件服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`

#### 输出

##### 废物流

###### 归属机架式服务服务器寿命终止（`waste_bundle_server`）

计算规则：`asset_overlap_equivalents`; `normalize_account`。默认按同一观测年交集形成模型寿命终止归属当量，不声称本年实际处理实物废物。真实退役日期/质量另存，不加入已归属/供应商已含寿命终止。按需采用实测千克/件、千克/米或千克/立方米，千克存量不变。

- 选定流：废机架式服务服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：模型估计（`modelled_estimate`）
- 适用范围：场景特定（`scenario_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_bundle`
- 来源：`itu-l1410-2024`; `unsd-cpc30-narrowband`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_bundle_server)
  - 上限：max(H_waste_bundle_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_bundle_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：开通及技术支持（`support`）

#### 输入

##### 产品流

###### 支持电力（`support_power`）

计算规则：`normalize_account`。独立实际开通/技术支持/软件/计费/办公电力，网络/用户/功能包/云池分开。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 现场维护出行（`field_travel`）

计算规则：`normalize_account`。实际此方式出行采用完整供应商数据，不重复燃料或车辆生命周期。

- 选定流：柴油乘用车客运服务
- 流属性/单位：运输 / person-km
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_field_travel)
  - 上限：max(H_field_travel)
  - 单位：person-km
  - 基准：每参考流，按 qa_matched_records 独立核对 field_travel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入管理计算（`management_compute`）

计算规则：`normalize_account`。按明确虚拟CPU/内存/存储/可用性及已含阶段的实际外部接入管理/认证/计费计算，不重复自有服务器/电力。

- 选定流：虚拟机计算服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_compute)
  - 上限：max(H_management_compute)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 management_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入ISP技术支持（`technical_support`）

计算规则：`normalize_account`。实际购入支持工作，明确完整供应商办公/计算/出行范围。自有员工工时为采集/分配记录，自有资源与完整外包支持服务不能同时计入。

- 选定流：ISP技术服务台支持服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`

#### 输出

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_direct | 优先直接归属实际专用资源，在全部服务/用户间以完整分母划分共享网络/用户/功能包/支持池。按物理设备标识对共享主机、调制解调器、集成部件及供应商包去重，一个功能不产生第二台设备。 | itu-l1410-2024 |
| allocation_supply | 拆分实测流量/会话相关需求与负载无关账户/接入/托管可用性。负载关系重要时按实测使用时间或其他有依据负载驱动分配控制/接入，待机/预留容量按合理可用性/容量时间在全部共享服务间分配。专属账户/功能供给即使零会话/数据也承担负荷，不假设通用线性每GB或每会话能耗因子。 | itu-l1410-2024 |
| allocation_user | 用户主机/CPE生命周期及活动电力按有依据互联网接入/功能包使用与其他全部功能分配，待机采用披露且合理的可用性模型。不能把整台主机分别计给接入、邮件、聊天及安全。供应商已含用户执行/设备阶段与自有主机清单互斥。 | itu-l1410-2024 |
| allocation_bundle | 按实际提供及使用的功能配置，以适当邮箱/存储容量时间、网页空间/流量、软件执行/开发和技术支持工作为驱动。免费和付费功能均有物理负荷，价格不证明资源份额。自有供应资源与完整购入功能清单是不同边界模式。不同功能包场景分层，不按价格混成虚构账户。 | unsd-cpc30-narrowband; itu-l1410-2024 |
| allocation_supplier | 各接入/会话/转接/功能输入与原生参考单位及已含生命周期匹配。选择一个完整供应商包，或独立可用性基线加可变服务，不重复已含空闲/失败/重试/CPE/寿命终止。缺失年度零使用基线证据仍为缺口。 | itu-l1410-2024 |
| allocation_once | 先产生未分配年度原始记录、资产交集当量及各污染物。annual_allocation仅应用一次目标物理份额形成Q_year，normalize_account只将已归属Q_year除以U。固定access_service产出保持1 Item(s)，排除于两步之外。 | itu-l1410-2024 |
| allocation_eol_support | 默认资本/寿命终止按实际观测年持有交集作寿命归属，模型寿命终止当量与实际退役事件清单区分。另经论证的一致观测退役/队列模型替代而非增加同一供应商/寿命终止阶段。支持按实测工作/交易或合理匹配物理驱动，经济后备及回收约定须披露/敏感性，不自动抵扣避免生产。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_access | network | 年度账户/参考及合格性 | 合同、开通及接入日志 | 主合同账户服务键；认证/登录别名；不同服务实例；账户/方案；所提供/配置下上行速率及单位；配置变化；合格性；研究起止/时区/H；合同权益区间；取消/合同停用日期及原因；独立故障/中断/闲置/维修区间；权益小时A；连接分钟；尝试/成功/失败；路线/CPE；功能矩阵/升级 | 核对主合同服务键/场景及运行证据，对别名、多次登录和邮箱升级去重，真正独立合同服务保留。合格权益在W内裁剪/合并，权益有效时故障/闲置/维修均纳入；实际有日期合同停用/取消另列。运行可用性及按需连接不减少A。确认正且低于256kbit/s的下行服务，升级跨类时分开。计算account_years，不用会话/流量替代可用性 | kbit/s; h; min; Item(s) | 每次配置/权益/会话变化，月结 | 实际连续十二个月 | 一致的合格账户人群，含零使用账户 | 每参考流 | 合同/配置；速率证据；中断/会话核对；纳入排除及功能矩阵 |
| cp_traffic | network | 实际收发及质量 | 源/接收计数及会话台账 | 端口；协议/层/报头；提供/线上/计费/受理字节；方向/接收方/标识/偏移；重复/重试/控制；压缩；时间/重置；延迟/丢失/损坏；期初/期末工作；后续跟踪 | 核对同层源/接收及唯一交付单元，不相加同单元双端观测。上传/下载与开销分开，记录同年事件和队列边界，较晚队列跟踪分开。不作无依据应用负载推断 | octet; bit; GB; min; time | 连续计数及月度核对 | 相同资源年，跟踪截止单独注明日期 | 全部明确用户/ISP/转接交接点及目标流量 | 每参考流 | 计数模式；单位/层桥接；受理证据；去重及未知覆盖 |
| cp_energy | network | 自有网络电力 | 电表及账单 | 场址；电压；交付组合/年度；电表层级；千瓦时；接入/认证/路由/冷却/UPS；空闲/关机/测试/中断状态；完整驱动 | 核对购入及独立分表，保留实际零会话待机及失败资源。千瓦时转兆焦，形成年度原始池，再各一次annual_allocation及normalize_account | kWh; MJ; h | 分时电表/月账单 | 相同完整十二个月 | 纳入自有/租赁接入和ISP设施 | 每参考流 | 校准；账单；负载状态/模型验证；计量重叠及缺测比例 |
| cp_fuel | network | 备用柴油及各尾气物种 | 油罐及机组 | 期初/期末存量；外部接收/输出；密度；质量；机型/负载/治理/小时；物种因子/单位或实测 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对燃料质量及运行日志，体积换算用实际正密度；按匹配证据先算各未分配燃烧物种，再分配归一一次 按来源核对各股净排放与同边界总量。 | kg; h; kg pollutant/kg fuel | 每次接收/运行及年度平衡 | 相同完整年 | 纳入实际备用机组 | 每参考流 | 存量/密度证据；匹配发动机及因子来源；不确定性 |
| cp_cooling | network | 水/制冷剂及外运 | 计量、存量及维修事件 | 存水/输入/排污/蒸气/漂水/其他输出；密度/温度/水比例；设备/库存制冷剂；散装接收/输出；预充设备进入及带充设备退出；内部转移；完整释放组成；回收产品/废物分类；处理 | 应用water_balance。按互斥散装及设备内含跨界移动核对设备加库存制冷剂，内部回收抵消。不把工厂充注重复为散装补充，也不把带充设备退出重复为气体外运；保留完整物种闭合，再各分配归一一次 | m3; kg | 月度计量及各维修/资产/外运事件 | 相同完整年 | 纳入实际冷却系统及场内库存 | 每参考流 | 校准计量；存量/维修及设备充注记录；物种/组分；处理/转移路线 |
| cp_supplier | network | 接入/承载/转接/可用性 | 供应商合同、原生计数及清单 | 供应商/交接点；原生分钟/小时/GB/尝试单位；下上行速率；配置/容量/服务水平；实际会话/可用小时；流量/协议层；全包/基线/可变模式；自有/供应商CPE；制造/使用/寿命终止；卫星空间/发射/地面 | 将原生服务量与实际状态及单位匹配，包含零使用可用性。不假设年度权益等于连接分钟。划分完整包及独立组件，以及各已含硬件/用户阶段，精确供应商换算须记录 | min; h; Item(s); GB; octet | 月度及路线/合同变化 | 相同完整年 | 各购入接入、电话网、转接或卫星段 | 每参考流 | 供应商单位/边界；原生计数；年度基线；交接点/生命周期和CPE重叠图 |
| cp_assets | assets | 各网络资产及寿命终止 | 有日期的实物台账、地理信息及供应商清单 | 唯一资产/队列；标称件/米/千克/立方米；安装/实际退出日；在役/截尾状态；观测年交集；有依据总寿命小时；型号/线路规格；千克/件、千克/米、千克/立方米；功能；寿命终止模式；真实退役日期/质量；处理/保留；已含阶段 | 核对实际设备和路线，不用假设全年存量。按真实日期交集及有依据总寿命计算asset_overlap_equivalents。实际退役事件单存，每队列/阶段只用一种寿命终止模式，总成/供应商包仅计一次 | Item(s); m; kg; m3; h | 年度台账及各安装/退出/退役 | 精确观测年左闭右开区间，寿命证据单独注明日期 | 实际ISP/集中器/DSLAM/MSAN/CMTS/CCAP/HFC/PON/主动以太网/有线/无线/场址队列 | 每参考流 | 台账/日期；截尾状态证据；供应商清单/规格；称重；寿命场景及实际退役/处理记录 |
| cp_user_assets | user | 实际主机/CPE及寿命终止 | 端点库存及供应商包 | 唯一设备；主机/调制解调器/适配器/接口；方案/速率合格性；完整包；实际安装/退出；观测交集；有依据总寿命小时；实测千克/件；全部功能/用户；供应商纳入；寿命终止模式/事件/日期/质量 | 抽样实际所需用户人群，实际其他主机/设备类型各新增具体原子行。集成组件和供应商纳入去重。实际持有与寿命证据取日期交集，模型寿命终止不是实际事件台账 | Item(s); kg; h | 年度人群调查及变更 | 相同观测年及有记录寿命/队列范围 | 实际接入主机及模拟/ISDN/DSL/同轴/光/无线/卫星CPE | 每参考流 | 人群抽样；配置/完整包；真实日期/称重/寿命；事件及重叠审计 |
| cp_user_power | user | 主机/CPE活动及待机需求 | 插座电表及使用抽样 | 设备；插座千瓦时；输入/电源损耗；活动会话/互联网/功能包与其他使用；待机/关机/维修持有；权益/会话小时；供应商已含客户端阶段 | 测实际用户状态及完整输入电力，仅按有依据驱动在全部功能间分配共享使用及待机。启用免费功能不是额外整机清单。供应商/用户及电源边界分开 | kWh; MJ; h; min | 状态试验及重复月度/场景抽样 | 代表实际完整年及方案/设备组合 | 实际用户接入主机/CPE | 每参考流 | 电表校准；抽样覆盖；状态/年度核对；分配不确定性 |
| cp_bundle | bundle | 实际可选功能、自有主机及购入服务 | 功能/配置、服务器及供应商记录 | 各邮件/网页空间/网页工具/聊天/防病毒/反间谍/防火墙/支持纳入；远程/其他接入/漫游/额外邮箱升级；生效日；邮箱数/配额/存储时间；网页空间/流量；许可/执行；自有服务器唯一标识/日期/寿命/质量/寿命终止；自有千瓦时；供应商单位及已含开发/分发/用户阶段 | 建完整提供功能矩阵，缺失和提供均举证，价格不是物理驱动。记录配置功能小时/容量及实际工作/流量，选择自有资源或完整供应商阶段，对共享服务器/客户端计算去重；自有资本取日期交集，再唯一分配归一 | h; Item(s); kg; kWh; GB; quota/time | 月度使用及各功能/资产/合同变化 | 相同观测年，功能权益裁剪至真实日期 | 实际功能包主机/软件及供应商 | 每参考流 | 功能条款/配置；原生容量/使用；供应商清单单位/阶段；自有台账/电表及重叠证据 |
| cp_support | support | 服务/技术工作、电力/出行/云 | 工单、账单及供应商清单 | 开通/技术支持/软件/计费工时；目标及全部被支持服务；千瓦时；出行方式/乘员数/人公里；虚拟机小时/虚拟CPU/内存；外包服务台小时及范围 | 优先直接归属目标工作，核对共享工作与完整服务池。自有实物资源和完整购入服务台/云/出行阶段互斥，保留失败和零使用支持，再唯一分配归一 | kWh; h; person-km | 月度及各支持/访问事件 | 相同完整观测年 | 运维/支持办公、现场路线及供应商 | 每参考流 | 工时抽样；账单/收据/配置；完整池及生命周期重叠证据 |
| cp_capital_stages | assets | 初始货运/安装及寿命终止运输 | 交付、安装及收集记录，附供应商生命周期覆盖 | 阶段/队列标识；初始/事件日期；实际原生清单单位；货物千克及包装/载荷定义；实际路线/公里/方式；车辆公里/空返程范围；实际人员/人公里；配置作业/安装工时及已含工具/材料/能源；各队列完整阶段量；overlap_h/L_h；寿命终止模式/事件/跨入跨出；供应商/总成/处理覆盖 | 证明完整供应商交付/安装/寿命终止运输覆盖，或计量独立实际阶段。保留原生吨公里、车辆公里、人公里、配置作业或安装工时，仅按实际载荷/距离/乘员及匹配清单范围桥接。多资产阶段按完整有依据权重分至队列，再用capital_stage_attribution。年度维护仍是当年cp_support，不作寿命缩放资本行程 | tkm; vehicle-km; person-km; Item(s); h; kg; km | 每次初始交付/安装/寿命终止运输，年度覆盖核对 | 初始阶段可早于W，但须实际记录及匹配队列份额；观测寿命终止事件按真实日期 | 完整供应商阶段之外实际关联网络/用户/功能包队列 | 每参考流 | 提单/派车；实际重量/路线；人员及安装日志；原生清单/阶段矩阵；队列桥接及实测共享 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligibility_and_bundle | access_service | 以一致kbit/s建立所提供/配置下行服务0<速率<256，256排除，上行单列。合同/配置及运行区分实际窄带和瞬时慢速宽带。逐项记录完整可选功能/升级矩阵和生效日期；出现漫游字样也仍排除84133移动数据。范围/速率/功能覆盖未知须待审。 | cp_access; cp_bundle；合同；配置 | 合格方案/功能包服务层及明确排除 | unsd-cpc30-narrowband |
| account_years | access_service | W=[study_start,study_end)为明确连续十二个月观测窗口，H为其实际小时。各主合格合同服务实例有效已开通权益与W取交并合并重叠，0<=A_i<=H。A=sum A_i，U=A/H。权益仍有效时纳入闲置、中断、关机、拥塞和维修。仅有日期的取消或真正合同停用及原因/证据移除权益，故障、退款及零使用不自动移除。认证别名/多次登录/邮箱升级去重，真正独立合同服务分开。运行可用性及连接分钟单独记录，绝不替代A或假设连续电路占用。 | cp_access; H; A_i | 正U当量年度账户，保留零使用账户 | itu-l1410-2024 |
| annual_allocation | 除access_service外的所有清单行 | 年度原始池数量乘f得目标Q_year，f为目标物理驱动总量除以全部功能/服务/用户完整总量。直接归属记录f=1，完整池份额和为1。按测量或验证模型拆分使用相关、可用/待机及功能包/支持驱动。原始资产、水及物种量尚未分配。 | 年度原始池；完整驱动；相关协议 | 归一前归属年度Q_year | itu-l1410-2024 |
| normalize_account | 除access_service外的所有清单行 | 每参考流交换等于已归属Q_year/U，仅适用有限正U，本步骤不再应用f。固定access_service保持1 Item(s)，不分配或相除。U=0/未知时保留期间Q_year并报告归一不可用。零会话/数据不使正权益供给无效，也不删负荷。 | annual_allocation的Q_year；account_years的U | 每1 Item(s)年度账户数量 | itu-l1410-2024 |
| asset_overlap_equivalents | isp_router_asset, access_concentrator_asset, dslam_asset, msan_asset, cmts_asset, ccap_asset, hfc_node_asset, pon_olt_asset, ethernet_access_switch_asset, copper_cable_asset, coaxial_cable_asset, fibre_cable_asset, fixed_radio_asset, microwave_radio_asset, lead_battery_asset, steel_tower_asset, foundation_asset, waste_isp_router, waste_access_concentrator, waste_dslam, waste_msan, waste_cmts, waste_ccap, waste_hfc_node, waste_pon_olt, waste_ethernet_access_switch, waste_copper_cable, waste_coaxial_cable, waste_fibre_cable, waste_fixed_radio, waste_microwave_radio, waste_lead_battery, waste_steel_tower, waste_foundation, analog_modem_asset, isdn_adapter_asset, dsl_modem_asset, cable_modem_asset, optical_terminal_asset, wireless_terminal_asset, satellite_terminal_asset, desktop_asset, laptop_asset, waste_analog_modem, waste_isdn_adapter, waste_dsl_modem, waste_cable_modem, waste_optical_terminal, waste_wireless_terminal, waste_satellite_terminal, waste_desktop, waste_laptop, bundle_server_asset, waste_bundle_server | 各实际队列a=max(实际服务进入日,研究起点)，b=min(实际服务退出日,研究终点)；有证据仍在役/截尾者用研究终点。overlap_h=max(0,b-a)，单位小时。原始寿命当量输入=q_installed*overlap_h/L_h，L_h为有依据且与已知年龄/日期一致的正总日历寿命。保留闲置/关机/维修持有，不用开机小时或虚构退役。默认模型寿命终止当量采用相同比例和实测千克/件、千克/米、千克/立方米，千克存量不变，处理/保留份额完整；它不是本年实际处理废物。实际退役质量/日期另存，事件仅在[研究起点,研究终点)内才进入观测退役模型；另经论证的一致队列模型替代而非增加同一寿命/供应商寿命终止。随后各分配归一一次。 | cp_assets; cp_user_assets; cp_bundle；真实日期；标称存量；L_h；实测质量换算；寿命终止模式/去向 | 日期支持的原始年度资本/寿命终止当量及独立观测事件证据 | itu-l1410-2024 |
| traffic_and_intensities | access_service | 按层/报头/标识/方向/接收方核对同年收发数据，重试/失败/控制及源/计费计数分开；1GB=1000000000字节，1GiB=1073741824字节。可选流量/会话强度采用年度目标Q_year除以同期间兼容正D_GB或连接分钟；等价为每账户清单除对应每账户计数，不除原始年度计数。跨入/跨出工作及较晚跟踪分开。本指标是年度吞吐比，不是完整队列或边际影响。计数为零时不提供该强度，仍保留年度接入结果。 | cp_traffic; cp_access; Q_year; U；同期间正D_GB或连接分钟 | 流量/质量描述及可选限定年度强度 | nist-binary-prefixes; itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 原始燃料消耗等于期初存量加外部接收，减期末存量及非发电外部输出减燃前泄漏和报废量，体积按实际密度换算。各物种按实测总量或实际发动机/负载/治理特定因子及可追溯单位计算，不提供通用因子。先形成原始年度物种，再各分配归一一次。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_fuel；密度/质量；各匹配因子或实测 | 各年度/每账户燃烧物种 | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | 原始释放等于期初设备加库存质量，加散装接收及进入/预充设备内含充注，减期末设备加库存质量、散装输出及离开设备内含充注。各类别互斥，设备清单已含工厂充注不重复补充输入，带充设备退出不再重复回收气体外运。内部回收/充注抵消。实际完整释放分数有限、非负、位于[0,1]，在有记录测量/舍入不确定性内合计为1；未知组分保留缺口，不暗中归一。计算各实际物种后各分配归一一次，负平衡须调查。 | cp_cooling；散装/设备跨界移动；存量；完整释放组成 | 各年度/每账户物种质量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | 期初存水加外部水输入等于期末存水、排污、蒸气、液滴漂水及其他水输出之和。体积按有限严格正实测密度和[0,1]水质量分数换算，重要化学品/固体分开。蒸发残差须全部非蒸气/存量项有依据，否则明确实测/建模并标缺口。唯一分配归一前形成原始年度各流，拒绝负或不闭合残差。 | cp_cooling；存量；体积/密度/水分数；全部输出 | 独立年度/每账户水、废水、蒸气及漂水 | itu-l1410-2024 |
| capital_stage_attribution | capital_road_tkm, capital_road_vkm, capital_sea_freight, capital_air_freight, capital_install_job, capital_install_hour, capital_install_travel, eol_road_tkm, eol_road_vkm | 队列j完整初始交付/安装阶段已量化时，原始年度量=q_stage,j*phi_j，phi_j=asset_overlap_equivalents的overlap_h_j/L_h_j。不再给完整队列运输/作业乘一次在役资产数量。多队列阶段先按完整实测载荷/工作权重分配一次，再各用phi。初始日期可早于W，寿命归属当量不是本年实际运输。仅匹配吨公里数据时原生tkm=(实际承载千克/1000)*实际归属公里；原生车辆公里及人公里保留实际路线/载荷/乘员和已含返程，不默认换算。寿命终止寿命模式采用完整有依据队列阶段量乘同一phi；观测模式按W内真实阶段事件及明确退役/存储/运输跨入跨出队列桥接，不再乘phi。模式替代重叠供应商/寿命终止阶段。资本交付/安装/卫星覆盖缺失保持缺口，绝不置零。随后annual_allocation及normalize_account各一次，经常性维护仍为观测年cp_support。 | cp_capital_stages；关联队列阶段量；原生单位/清单；实际质量/距离/乘员；overlap_h；L_h；寿命终止模式/日期 | 原生单位寿命归属或明确观测资本/寿命终止阶段量，再按年度账户计 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| annual_function | 年度接入结果 | 报告实际账户人群、合格性/速率/服务水平、H/A/U、连接会话/尝试及质量、实际路线/主机、各功能包/升级纳入和归一前完整年度Q_year，包括零使用账户。 | cp_access；全部协议；itu-l1410-2024 |
| bundle_matrix | 功能包 | 各邮件/网页空间/网页设计/聊天/防病毒/反间谍/防火墙/技术支持及远程/其他接入/漫游/额外邮箱组件有注明日期的提供/缺失决定、数量/配置、供应商/自有生命周期模式及质量披露。免费价格绝不表示缺失或零负荷。 | cp_bundle；合同/配置；unsd-cpc30-narrowband |
| dq_eligibility | 类别边界 | 采用UN精确下行阈值，不用监管更新、不因漫游字样纳入移动数据、不按设备类型假设。服务场景不明仍待解决。 | cp_access; unsd-cpc30-narrowband |
| dq_meter | 全部资源 | 核对完整计量/状态/分配池，保留待机、失败及零使用供给；所有实际新增公用设施/化学品/废物/排放是独立原子行。 | cp_energy; cp_user_power; cp_cooling; cp_support |
| dq_dates | 资产资本/寿命终止 | 真实进入/退出/截尾及观测年交集可追溯，寿命与已知年龄一致，事件定日退役不混同模型寿命当量。每寿命终止/队列阶段只计一次。 | cp_assets; cp_user_assets; cp_bundle；台账及事件记录 |
| dq_traffic | 使用质量 | 声明层/报头/接收/去重及GB规则，不暗中重复进出或推断应用有效负载。未知、失败及较晚队列结果区别于同年受理。 | cp_traffic; nist-binary-prefixes |
| dq_capital_stages | 资本货运、安装及寿命终止运输 | 各资产/供应商包明确初始交付、安装及寿命终止运输的覆盖或排除。自有实际阶段记录/原生单位及队列寿命/事件份额补足未覆盖阶段，卫星空间/发射/地面覆盖缺失或不确定明确保留。不用年度维护人公里替代，不编造运输距离/载荷/乘员默认值，不叠加供应商已含阶段。 | cp_capital_stages; cp_assets; cp_user_assets; cp_bundle；供应商阶段矩阵 |
| dq_identity | 身份 | 参考服务及未核实原子UUID在精确直读前保持明确缺口，通用电信/托管不建立低于256kbit/s年度账户身份。计数/能量支持不建立适用性或科学审批。 | manifest缺口；规范内容外真实直读证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_scope | 要求完整参考限定信息及已证实正下行提供场景低于256kbit/s，排除256及更高和84133移动数据。保留完整实际可选功能清单和远程/漫游区别，不以现代阈值替代或按瞬时慢速重标。 | unsd-cpc30-narrowband |
| validation_supply | 核实W/H/A/U、主账户键及区间并集；权益有效时包含故障/闲置/维修，真实有日期的合同取消/停用单列。别名/登录/邮箱不能扩大A，真正不同服务实例保持独立。运行可用性和连接时间不是权益分母。保留年度零会话/数据及空闲/关机/失败负荷。固定产出为1 Item(s)，原始资源只分配一次、除U一次，且U为正。 | itu-l1410-2024 |
| validation_dates | 资产交集采用实际进入/退出及研究日期，在役状态有依据，不编造未知日期/寿命，已知年龄与寿命冲突须待审。模型寿命终止当量和真实退役事件分别标记，年外观测事件不能作为本年废物，同阶段寿命终止不重计。 | itu-l1410-2024 |
| validation_boundaries | 核对物理设备标识、集成CPE/服务器部件、自有/购入功能包、供应商全包或基线/可变模式、用户侧软件和寿命终止，避免生命周期重叠。基线/数据缺失保留缺口，不置零。 | itu-l1410-2024 |
| validation_numeric | 全部数量、速率、日期/时长、驱动、密度、寿命、组成及指标须有限，数量/权重非负。H、U、L_h和适用驱动总量/密度严格正。可用性/交集/分配/取出/处理/水/物种分数位于[0,1]，完整释放混合物在有记录不确定性内合计为1。日期区间有序，负存量/水残差、缺失分母或范围未知触发错误/待审。可选流量/会话比要求正且兼容计数，零使用保留年度清单。 | itu-l1410-2024; nist-binary-prefixes |
| validation_identity | 身份完整发布前核实精确流/属性/单位组、单位及正式双语身份。候选机械检查不建立完整身份、科学批准或发布权限。 | itu-l1410-2024 |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024 |
| verify_fuel_draw | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型年度窄带ISP账户服务清单，具有实际速率/服务水平、会话/流量、生命周期/日期及功能包场景 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 身份及方法审查后，适用相同合格低于256kbit/s服务、年度权益/服务水平、用户/CPE/路线及实际功能包 |
| excluded_use | 宽带/现行监管阈值或移动数据替代；通用每GB/每会话因子；无条件比较不同包；把寿命终止当量称为实际年度废物；边际/完整队列或避免碳排放声明 |
| required_metadata | UN速率合格性及合同/配置；实际H/A/U及会话；全部功能/升级决定；接入/流量层及质量；用户/CPE/主机/供应商边界；真实资产日期/交集/寿命/寿命终止模式；供电组合/电压；分配及来源版本 |
| required_quality_disclosure | 一手数据/未知日期覆盖；零使用/空闲归属；功能包与供应商/用户重叠；观测与模型寿命终止；组成/因子/寿命及抽样不确定性；外推/截断及敏感性 |
| update_trigger | 速率/方案合格性变化包括跨阈值；权益/服务水平、接入技术/路线、用户/设备或功能升级；资产日期/寿命/寿命终止模型、供电组合、供应商范围或重要新证据/身份 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-narrowband | official_guidance | 联合国统计司CPC Version3.0 Explanatory Notes，2025年6月30日，印刷439–440页8422/84221/84222，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 精确下行<256kbit/s阈值、接入技术、完整可选功能/升级及84133排除，256及更高为相邻宽带边界 |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024)，https://www.itu.int/rec/T-REC-L.1410-202411-I/en ；第7.2.2.3–7.2.2.4、7.2.3–7.2.5、7.3.1–7.3.3.9条 | 年度服务使用功能/场景、用户/网络/软件生命周期、质量及分配。日期/存量及前景实施须实际证据，不规定通用强度或寿命因子。 |
| nist-binary-prefixes | official_guidance | NIST Definitions of the SI units: The binary prefixes，https://pml.nist.gov/cuu/Units/binary.html | 十进制/二进制数据单位和八位字节，不提供能耗或使用因子 |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME技术专家委员会，Assessment of the environmental impact of the ICT sector: methodological gap analysis，2023年4月，附录IV，https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | 条件卫星空间/发射/地面边界及影响方法缺口 |
