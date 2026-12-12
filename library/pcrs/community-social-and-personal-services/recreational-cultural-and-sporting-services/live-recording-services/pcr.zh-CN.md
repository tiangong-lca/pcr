---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.live-recording-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 公开音乐会现场多轨录音服务

## 1. 范围与适用性

本 PCR 适用于在演出场地受委托录制一场公开音乐会的已声明演出时段，仅采集音频。承包方操作录音链路、核验同步的原生多轨 WAV 文件，并以约定的可移除数字介质交付验收包。该路线包括可单独归属的场馆音频分接或专用话筒拾音、线路和试音检查、录制、监控文件写入完成、核验及离线交付。实例包括场地服务方实际采用电气隔离的舞台分接和原始文件交付的录音，以及一家音乐演出场所单独提供以演出者自备闪存介质交付的未混音多轨录音服务。设备说明书展示市电供电的现场录音设备写入存储卡。合同范围、技术设置及数量均以实际场地为准。［来源：`unsd-cpc3-live-recording-2025`、`hideaway-venue-capture`、`holding-venue-handoff`、`zoom-l20-capture`］

CPC 子类还包括其他公开活动的现场录制及在录音棚内录制直播广播。本 PCR 只涵盖所述音乐会路线。录音棚非直播录音、自操作设备租赁、直播节目制作和广播传输在范围之外。举办音乐会、观众扩声、观众出行、视频采集、编辑性混音和母带制作、后续复制和分发及录音原件的权利利用，均不属于服务产出。同一供应者同时收费的多项活动也须分别划界。同一原始文件用于录音原件制作时，底层录制清单只追溯一次。［来源：`unsd-cpc3-live-recording-2025`、`holding-venue-handoff`、`eu-pef-annex-i`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.live-recording-services |
| classification_refs | CPC 3.0 96112，现场录制服务；较窄的受委托公开音乐会现场录音 |
| covered_products | 由服务方操作的公开音乐会约定时段数字多轨音频采集，并通过约定的可移除数字介质交付核验后的原生 WAV 包 |
| excluded_products | 非直播录音棚工作、录音棚直播广播、无服务人员操作的设备租赁、演出举办及观众扩声、视频或广播制作、编辑性后期、录音原件权利及后续复制 |
| representative_product | 一场公开音乐会的一个约定演出时段对应的一项验收录音服务 |
| production_route | 明确范围和接线计划 → 调运与试音 → 采集和保存多轨 → 核验文件及交付认可的介质 |
| market_state | 已完成合同约定的现场录音，且有独立可追踪的客户验收和首次交付 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 采集并交付约定公开音乐会时段的同步原生多轨 WAV 包 |
| How much | 一场音乐会在一个场地的一个明确定义时段所对应的一项验收录音服务 |
| How well | 覆盖约定的时段和通道，核验对齐、连续性、文件完整性、可播放格式及符合合同的验收记录 |
| How long or cycle | 从实际调运和布置，经采集、撤收和核验，到首次约定交付及验收，包括可归属尝试和返工 |
| reference_flow_link | `accepted_live_capture` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 公开音乐会现场多轨录音验收服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工作单和服务编号; 公开音乐会和场地; 演出日期和含停顿的采集时段; 约定覆盖范围和时长; 音轨和通道映射; 信号分接或专用拾音; 原生格式、采样率和位深; 同步参考与容差; 中断和恢复情况; 文件包校验和清单; 首次交付和验收日期; 介质路线及所有权; 录音和核验地点、供电及供应方边界; 资产、运输和场地分配范围 |

须同时证明服务验收和首次交付。备用录音机、备选录音、第二份复制品、单条音轨或许可证不足以证明另一项完成服务。仅在演出范围、质量、覆盖、路线及交付方式相符时比较。录制时长、通道小时和字节数用于描述服务，不能替代已验收服务数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | required_property | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_count` | 参考产品 | 物品数量 | item | 按 cp_accept 统计一份验收的受托文件包，不单独统计通道、文件分段或介质。 |
| `electricity_basis` | venue_electricity; verification_electricity | 能量 | kWh | 按供能来源和阶段采集实际输入能量。对接数据集要求 MJ 时用 kWh 乘以 3.6。分别记载插座输入与下游电池输出以作核对，充电量和损耗只计入一次。 |
| `journey_basis` | capture_van; crew_rail | 距离 | vehicle-km; passenger-km | 保留各运输方式的分母。铁路实际距离乘以记录的可归属乘客数。车公里涵盖可归属货车全部路段及实际空程。仅在独立货运供应者模式匹配、归属质量与距离有证据时采用吨公里。 |
| `media_basis` | delivery_usb; recorder_card; spent_recorder_card | 物品数量或实测质量 | item; kg | 采用实际发放件数和路线；通过经核实的型号质量或扣皮称量将废弃件数换算为千克。文件字节数或标称容量不能给出介质质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已有受委托的公开音乐会录制方案及场地、演出时段、接线清单和议定原始文件包；录制服务开始调运及现场布置 |
| starting_condition_role | foreground_start |
| product_classification_scope | 由服务方操作的公开音乐会现场录音；一份经约定物理数字介质交付的验收原始多轨包 |
| recursive_input_rule | 向供应方追溯录音设备、电力、耗材、运输及外包核验和交付；仅在有物理录制份额时归属共用场地或扩声输入；向关联原件传递底层采集清单一次 |
| upstream_dataset_requirement | 按配置、边界、地区和声明期匹配能源供应、实际运输方式、录制资产与介质、供应者活动及废物处理 |
| disclosure | 场地及供应方角色、共用信号路径、运行/重试/备用时序、介质所有权、实际验收和交付终点、可归属出行及设备、排除项及上游缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_window` | 布置和采集 | 纳入设备调运、线路和试音检查、预热和待机、现场采集、实际启用的备份录制、真实中断和替代工作、安全完成文件写入、撤收和返运。明确区分约定现场覆盖、排练和事后录音棚替代。 | unsd-cpc3-live-recording-2025; hideaway-venue-capture; zoom-l20-capture |
| `boundary_signal` | 录制和扩声 | 描述录音、扩声和观众支持的信号边界和供电边界。专用分接/隔离链、路由、监听和录音物资直接归属。共用设备或电力仅纳入有物理因果关系的份额，并与活动清单核对。 | hideaway-venue-capture; eu-pef-annex-i |
| `boundary_acceptance` | 核验及交付 | 纳入必要临时副本、对交付介质的复制和重复复制、核验、防护包装、首次约定实物交付及修正，直至验收和交付均完成。记录较晚的时点，保留其间的处理或储存。首次成功交付与验收均完成后的档案保存另计，编辑性混音、母带制作及后续分发也另计。 | holding-venue-handoff; academy-delivery-2025 |
| `boundary_assets` | 装备、支持与残余物 | 纳入实际使用份额对应的设备制造、准备、支持、维护、回收和报废，以及实际服务方出行和废物。按实际用途追踪客户原有交付介质和临时介质。避免重复统计供应方物流和设备清单。每项出现的物理交换单独建行。 | eu-pef-annex-i; zoom-l20-capture |
| `boundary_original` | 录音复用 | 同一底层录制计入一次，在随后评估录音原件时作为输入或组成部分对接。演出制作、所有权或许可变更、音视频采集、信号传输及后续已编辑的原件均不计另一项本服务。 | unsd-cpc3-live-recording-2025; holding-venue-handoff |

## 6. 过程清单结构

使用同一个工作台账关联输入清单、场地用电、写入的介质及交付。每种实际来源、介质、硬件及废物流单列。条件卡用于说明有明确身份的物理交换。筛查实际路线中的缺项，包括音频接口、已含在计量链中的幻象供电、线缆和支架、电池、耗材、快递及电子废物。路线改变时应记录新增直接燃料或范围外交换，重新判断资格。普通市电和可充电备用供电在范围内；独立燃料发电不属于指定路线。供应电力及车辆燃烧留在所对接供应方清单中，除非前景运营方自行核算底层能源载体和实际排放。

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| setup | 调运和核验录制线路 | required | 实际装运、进场、接线和线路检查 | foreground_production | 每参考流 |
| capture | 采集约定的现场演出时段 | required | 通电的同步多轨采集及实际备用 | foreground_production | 每参考流 |
| handoff | 核验、复制供交付并交付 | required | 原生文件覆盖、完整性、首次约定介质交付及验收 | foreground_production | 每参考流 |
| support | 归属已使用设备、耗材和回收 | required | 实际使用设备的生命周期及条件性支持、运输及废物 | foreground_support | 每参考流 |

### 过程：调运和核验录制线路（`setup`）

#### 输入

##### 产品流

###### 柴油轻型货车运输（`capture_van`）

仅在柴油轻型货车实际运输人员或设备时纳入。纳入引致的空驶部分并记录乘员；其他方式和燃料分别建行。采用车辆类型和边界匹配的车公里清单。

- 选定流：柴油轻型货车运输
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：每参考流可归属的实际完整行程车公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_routes`
- 来源：`eu-pef-annex-i`

###### 铁路客运（`crew_rail`）

用于有记录的独立成员铁路出行。声明实际列车系统和牵引用能；避免重新计入其他供应服务已涵盖的里程。

- 选定流：铁路客运
- 流属性/单位：乘客距离 / passenger-km
- 数量规则：每参考流相关乘客人数乘经核实距离的合计。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_routes`
- 来源：`eu-pef-annex-i`

### 过程：采集约定的现场演出时段（`capture`）

#### 输入

##### 产品流

###### 场地低压电网电力（`venue_electricity`）

在输入端计量信号分接、录音链路、监听及相关布置、撤收和待机设备。纳入同一供电来源的可归属场地备用充电，不把电池输出作为第二笔购电。

- 选定流：场地低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流场地实测可归属用电量，含待机。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy_capture`
- 来源：`zoom-l20-capture`

###### 可重复使用的 SD 录音存储卡（`recorder_card`）

归属实际占用的工作卡和备用卡，包括换卡重试及交付前保留介质。第二张卡单独承担份额，但不增加产出。

- 选定流：可重复使用的 SD 录音存储卡
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按已追踪写入或保留及有证据寿命活动确定的存储卡当量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_media_capture`
- 来源：`zoom-l20-capture`

### 过程：核验、复制供交付并交付（`handoff`）

#### 输入

##### 产品流

###### 核验场所低压电网电力（`verification_electricity`）

计量元数据处理、文件完整性检查、播放、复制及相关储存用电，直至首次成功交付与验收中的较晚时点。仅在独立追踪时使用此供电流行；与场地供电和充电核对。

- 选定流：核验场所低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流归属实测电力，包含另行计量的充电或重试覆盖。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy_handoff`
- 来源：`eu-pef-annex-i`

###### 客户交付用 USB 闪存盘（`delivery_usb`）

实际以 USB 闪存盘提供服务时使用。核实所有权及重复使用或退回状态。新交付介质与使用的装备在台账分列。实际使用其他介质时建立单独交换。

- 选定流：客户交付用 USB 闪存盘
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际新增交付件数或有据共用当量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_media_handoff`
- 来源：`holding-venue-handoff`

###### 瓦楞纸板运输箱（`delivery_box`）

用于首次交付时称量箱体实际质量，并单列各其他包装部件。记录供应者包装范围重叠，并记录未使用包装的介质交付。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属箱体材料净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_media_handoff`
- 来源：`eu-pef-annex-i`

#### 输出

##### 产品流

###### 公开音乐会现场多轨录音验收服务（`accepted_live_capture`）

受托演出时段须证明已完成、核验及交付。对应介质及权利不另计服务次数。

- 选定流：公开音乐会现场多轨录音验收服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accept`
- 来源：`holding-venue-handoff`

### 过程：归属已使用设备、耗材和回收（`support`）

#### 输入

##### 产品流

###### 变压器隔离式无源音频分接器（`splitter_share`）

仅适用于实际使用的该类设备。用可比的已部署信号通道小时或部署次数归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：变压器隔离式无源音频分接器
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`hideaway-venue-capture`

###### 电容式话筒（`condenser_share`）

仅适用于实际使用的该类设备。用可比的采集时长或部署次数；在录音链路表计中记录幻象供电归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：电容式话筒
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`zoom-l20-capture`

###### 动圈式话筒（`dynamic_share`）

仅适用于实际使用的该类设备。用可比的采集时长或部署次数归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：动圈式话筒
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`zoom-l20-capture`

###### 平衡式 XLR 话筒线组件（`xlr_share`）

仅适用于实际使用的该类设备。用可比的部署次数，或物理上相关时的线缆安装小时归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：平衡式 XLR 话筒线组件
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`zoom-l20-capture`

###### 落地话筒支架（`stand_share`）

仅适用于实际使用的该类设备。用可比的部署次数归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：落地话筒支架
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

###### 数字多轨现场录音机（`recorder_share`）

仅适用于实际使用的该类设备。用通电设备小时，包括待机、测试和冗余录制归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：数字多轨现场录音机
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`zoom-l20-capture`

###### 笔记本式音频核验工作站（`workstation_share`）

仅适用于实际使用的该类设备。用按工作状态区分的实际运行和待机小时归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：笔记本式音频核验工作站
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`academy-delivery-2025`

###### 音频临时副本用外置固态硬盘（`ssd_share`）

仅适用于实际使用的该类设备。用资产清单驱动量所支持的占用存储活动及写入归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：音频临时副本用外置固态硬盘
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`academy-delivery-2025`

###### 可充电现场备用锂离子电池组（`backup_pack_share`）

仅适用于实际使用的该类设备。用实际充电吞吐量，并对按时间衰减及备用占用作敏感性分析归属匹配的耐用品清单；区分整机及嵌套组件以防重复。

- 选定流：可充电现场备用锂离子电池组
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流按件当量计的实际资产寿命可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

#### 输出

##### 废物流

###### 废弃 SD 录音存储卡（`spent_recorder_card`）

采用已证实的卡处置或损失及记录的处理；不假定一般填埋或回收。

- 选定流：废弃 SD 录音存储卡
- 流属性/单位：质量 / kg
- 数量规则：每参考流按与供应商相符质量基准记录的实际处理或有依据可归属废物量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_media_support`
- 来源：`eu-pef-annex-i`

###### 退役数字多轨录音机（`retired_recorder`）

将退役与资产对应的实际或有证据预计路线关联。仅在对接的资产或供应商清单未包含时另设处理交换。

- 选定流：退役数字多轨录音机
- 流属性/单位：质量 / kg
- 数量规则：将可追溯退役记录的净质量 kg 乘以可归属寿命份额，再除以已验收且交付的合规服务件数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`eu-pef-annex-i`

###### 废弃现场备用锂离子电池组（`spent_backup_pack`）

在使用且退役时记录单独处理的废弃锂离子电池组；区分不同化学体系及供应方已计的运输或处理。

- 选定流：废弃现场备用锂离子电池组
- 流属性/单位：质量 / kg
- 数量规则：将可追溯退役记录的净质量 kg 乘以可归属寿命份额，再除以已验收且交付的合规服务件数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`eu-pef-annex-i`

###### 废弃瓦楞纸板箱（`packaging_carton`）

仅纳入服务边界内实际丢弃的纸箱，注明实测干态或收到状态和处理。完整交出或退回的纸箱继续记录在物料托管台账。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流按与供应商相符质量基准记录的实际处理或有依据可归属废物量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_media_support`
- 来源：`eu-pef-annex-i`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_signal` | 共用扩声、录制、场地和核验 | 优先分拆专用表计、信号路径、设备供电和供应方任务。无法分拆时，仅分配能解释实测物理负载的相关通道、接口、运行时段或分区用量；区分设备空闲和引致负载，记录实际因果用途。将录音、扩声、其他功能和未分配使用与同一总量核对，对实质性共用份额进行敏感性检验。不得按票务收入、员工工时或仅按活动时长分摊观众扩声、灯光或场地总量。 | hideaway-venue-capture; eu-pef-annex-i |
| `allocate_accepted_package` | 采集和交付 | 将所有服务尝试、测试、备用录音、传输和确认损失保留在相应服务工作项。对捆绑服务，分拆实测专用作业，按物理因果用途在采集、广播及后期之间归属共用作业一次。多份拷贝、备用设备和重复音轨增加负荷，不增加服务次数。失败或取消工作消耗资源但没有验收产出；能归属交付作业时归入，否则另外核对研究范围内的共同支持负荷。 | holding-venue-handoff; academy-delivery-2025; eu-pef-annex-i |
| `allocate_assets` | 各录音机、换能器、接口、线缆、介质、存储设备和备用电源 | 使用持续存在的资产编号和配置。按负荷及资产特征选取可比较通电时长、部署周期、介质写入/保留或电池吞吐量等物理寿命驱动量。使用有依据的全寿命活动量，含其他项目、租用、历史和剩余使用。每项资产清单的历史、本期已分配与剩余份额之和为 1；报废时核对最终累计份额为 1，通过可追踪调整更新并保留不确定性。单一观察期仅分配有证据的当期寿命份额。制造、维护、更换及退役仅计一次；供应方合计与前景资产行不得重叠。 | eu-pef-annex-i |
| `allocate_routes` | 运输和介质 | 直接追踪专用人员、装备及交付行程。优先分拆共用行程；否则根据所选供应商清单采用经核实的额外里程、实际乘员及负载与容量关系。记录由本服务引致的空程并核对各路段总份额。已建模货车搭载的人员不再计同路段客运。对交付介质归属实际新增件数或有记录的重复使用介质份额，并计实际返还。 | holding-venue-handoff; eu-pef-annex-i |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_event_setup | setup | 合同、进场、接线方案、线路检查及实际布置尝试 | 场地布置台账 | 工单及场地编号、合同窗口、进场及接线图、布置和线路检查时段、尝试及电表和设备编号 | 按工单和约定信号边界核对动员及线路检查时段。以工单关联现场录制台账，各次布置均保留，验收另行记录。 | min; channels | 逐项工作单建档，逐次记录设备进场、线路或试音检查及布置尝试。 | 从筹划、进场、信号接线及布置检查到具备约定现场录制条件，包括失败检查及布置重试。 | 实际演出场地和录制设备的进场点、接线和分路点；标明录制路径与共用信号处理的前后关系。 | 每参考流 | 合同或工作单、台本及经核实的接线图以确认约定信号和时窗；带时间戳的录音机或线路检查日志，与工单、设备和各次布置相连。 |
| cp_event_capture | capture | 合同覆盖的实际录制及撤收时间线，包括中断和安全备份录制 | 实际录制及撤收台账 | 工单及录音机编号、现场窗口、运行通道、分段和时段编号、中断、安全录制及撤收时段 | 按约定接线和窗口关联各录制时段与安全备份。额外录制归属作业量，验收统一由 cp_accept 处理。 | min; channels | 逐个记录现场录制时段、片段和缺口、中断、恢复或安全备录事件，并逐次登记撤收。 | 从录制开始到文件安全关闭及撤收，覆盖实际约定的现场时窗和各次录制，保留中止和恢复片段及备份使用。 | 实际演出场地及承载约定信号路径的录制设备、录音机和音轨输入点。 | 每参考流 | 工作单和台本与核实的接线方案、带时间戳的录音机日志及音轨清单对应；保留缺失、中断、恢复片段和安全备录的依据。 |
| cp_energy_capture | capture | venue_electricity | 场地支路及源端充电台账 | 电表和供电编号、时段读数、布置、运行、待机和撤收状态、源端 kWh、场地充电及电池荷电和损耗 | 场地支路及备用供电输入只计一次，按时段与交付及其他负荷核对父表。电池放电仅用于核对输入、损耗和荷电变化。 | kWh | 条件允许时连续计量，否则按场地作业阶段读表并逐次记录场内充电。 | 覆盖布置和试音、现场采录、待机、中断、返工及撤收，并纳入服务可归属的场内充电。 | 实际演出场地的录制支路和录音设备输入端及实际场内备用电源充电点；共用电路关联其总表。 | 每参考流 | 带时间戳的校准表计轨迹，注明仪表精度和分段时长；实测设备运行模式及共用负载分配核对；核对充电输入、电池荷电变化及损耗。 |
| cp_energy_handoff | handoff | verification_electricity | 核验支路及场外充电台账 | 场址、供电和电表编号、工单、核验复制存储及重试时段读数、场外充电端输入及相应荷电变化 | 计量完整性检查、复制和暂存至初次交付及验收完成的输入。按供电、时段和充电编号与总表及场地记录核对，场地输入和内部放电不重复计量。 | kWh | 连续计量，或逐个记录核验、复制、存储及重试时段，逐次记录场外充电。 | 覆盖核验、复制、必要的留存及更正，截止于首次约定交付完成和验收中较晚者，包括两端点之间可归属的运行以及该工单的场外充电。 | 录制运营方核验及存储设备输入端，以及实际场外充电点；共用供电表关联场地或其他负载。 | 每参考流 | 带仪表精度和作业时长的校准表计轨迹；复制和重试记录、交付及验收时间戳；与场地充电台账核对共用负载、场外充电输入、电池状态及损耗。 |
| cp_accept | handoff | accepted_live_capture | 文件包和验收台账 | 工作和演出编号；预期和实际通道及分钟数；按序分段的区间；同步锚点；原生采样率/位深；文件名、大小和校验和；播放检查、缺口、批准和首次交付记录 | 核对文件与约定音轨及时间窗；测试播放或导入、通道对齐和连续性；比对端点哈希，记录验收权利人并处理追加交付 | item | 每次完成或拒收交付 | 截至首次约定交付和验收中较晚者 | 运营方核验及首次客户交付点 | 每参考流 | 合同、介质/文件清单、播放和时间戳检查、交付及验收记录 |
| cp_media_capture | capture | recorder_card | 在用录音卡登记 | 持续卡片编号及所有者、领还、写入、重试或备份用途、留存期及有据卡片寿命活动 | 按实物卡片核对在用或安全备份写入和留存。按有据寿命活动归属使用份额，按卡号关联处置。复制数据仅在确实另用卡时才增加实物记录。 | item; writes; h | 按每张工作卡或备份卡逐次登记领用、写入、留存时段及退回或移交。 | 从原始录制追踪工单仍使用的卡，截止于首次约定交付成功和实际验收中的较晚者，包括重试及备份；留存卡的份额以有依据的全寿命清单为基础。 | 实际演出场地的录制设备及卡片领退点，以及保管同批卡片的运营方核验或存放点。 | 每参考流 | 将文件清单和校验和与卡片编号及写入、留存记录匹配；保留保管记录和复用介质有依据的全寿命活动。 |
| cp_media_handoff | handoff | delivery_usb; delivery_box | 交付介质和包材发放台账 | 工单及交付介质编号、所有权、新用或复用及退回状态、发放件数、包材部件及去皮质量、保管凭证 | 交接时记录实际交付介质和包装部件，区分新件和分摊复用，按发放及保管编号关联 cp_accept。文件副本不增加实物介质或服务。 | item; kg | 逐次记录实物介质及包装的领用、移交和退回，包括重新交付引起的事件。 | 覆盖首次交付准备、重复复制、纠正、重新交付及保管权变化，截止于首次约定交付成功和实际验收中的较晚者。 | 运营方准备和核验点，以及客户实际首次交付或退回点。 | 每参考流 | 匹配的文件清单及校验和、实物和包装部件台账、皮重和材料声明、接收凭证或等效交接记录，以及发放包装或介质的供应方证据。 |
| cp_media_support | support | spent_recorder_card; packaging_carton | 卡片及包材处置台账 | 库存或卡片及废物批次编号、废弃件数、扣皮净质量 kg 或核实的准确配置质量、接收方和实际路线 | 对分拣后的录音卡或纸箱废物称重，按领用、退回和期末库存核对实物变动。以同一编号关联使用及交付，仅已核实废弃物作为处理输出。 | item; kg | 逐次记录已识别废物的发出或处置及处理交接。 | 将可追溯至录制及首次交付的卡片和纸箱核对到实际处置交接，包括退回和结余库存；报废的可复用卡关联其有依据的全寿命清单。 | 场地及运营方或供应方的收集、核验点，包括来自客户的实际回收点，直至实际处理接收方。 | 每参考流 | 匹配的卡片或库存和废物批次保管台账，皮重及材料声明或经核实的同配置质量记录；供应方和接收方对实际处理路线的凭据。 |
| cp_assets | support | splitter_share; condenser_share; dynamic_share; xlr_share; stand_share; recorder_share; workstation_share; ssd_share; backup_pack_share | 资产运行台账 | 持续资产编号、配置及所有者；运行/待机/使用；维修；寿命驱动量及预期或实际全寿命总量；历史/本期/剩余份额；供应方及退役路线 | 按实际使用时段或部署次数对接相符的制造、维修和退役清单；追踪所有用户和时期并核实早期记录及后续调整 与 cp_retirement 复用持续资产和部件编号，按退役记录核对供应方与设备清单。 | item; h; cycle; kWh | 每次资产部署、重大维修、移交和退役 | 有支持的全寿命或有记录且做敏感性评估的预期寿命 | 实际录制、核验、运输和供应方地点 | 每参考流 | 带日期的资产寿命记录、供应方覆盖、份额守恒及处理凭证 |
| cp_retirement | support | retired_recorder; spent_backup_pack | 退役及废物流实测交付台账 | 资产编号、制造商、型号和配置；废物批次、化学体系或部件身份；分配置件数；净质量 kg、皮重、称量来源或经核实的同型号净质量记录；接收方和交接单；重叠部件及供应方边界；可归属及全寿命驱动量；已验收并交付的合规服务件数 | 以资产台账和接收单核对每件退役设备。用经校准的秤称量分拣批次，去除容器和无关材料；也可用可追溯且配置完全相同的净质量乘以记录件数。录音机整件质量扣除另行处理的电池或单列部件，并将互不重叠的净质量核对至原批次。记录具体称重或质量资料来源、凭证和去向，并单独列出有据的预期退役情景。核对接收方和供应方边界，独立处理清单仅补充设备、部件及供应方已关联清单未覆盖的处理。 | kg; item | 每次处理或有据的退役情景 | 整个使用寿命及有记录的退役 | 运营方资产台账及实际废物接收方 | 每参考流 | 校准或准确型号质量记录；资产与件数核对、扣皮净质量、接收证明、供应边界和服务验收 |
| cp_routes | setup | capture_van; crew_rail | 分运输方式台账 | 车辆及燃料或运输方式；行程和路段编号；距离、乘员和装备质量；共用工单；纠正或重新交付、回程及空驶路段；供应方清单及核算依据 | 将实际车辆和铁路路段与工单、路线及预订记录匹配。同一行程台账覆盖动员、首次交付、可归属的纠正及重新交付，以及相关空驶或回程。各工序间每段实物运输只记录一次，各份额核对至实际路线或供应方总量。 | vehicle-km; passenger-km; tonne-km | 逐次记录实际进场、交付、纠正或重新交付路段，以及相关空驶或回程路段。 | 覆盖全部服务可归属路段，截止于首次约定交付成功和实际验收中的较晚者，纳入两端点之间可归属的纠正、重新交付及相关回程或空驶路段。 | 全部起点、现场及交付地点 | 每参考流 | 里程表、调度及出行记录、实际乘员及装载和供应方对账；将纠正、重交及其回程路段与相应工单和交接记录关联。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_normalization` | 所有清单行 | 归属每项工作和共用份额至相应服务。对可比项目合并时，可归属交换总量除以已完整验收且交付的服务数量。保留演出时段及质量维度；不得仅按音轨数、字节数或工时归一化。无已验收作业无法生成数据集。 | cp_event_setup; cp_event_capture; cp_accept; 可归属交换量合计 | 每参考流的交换量 | holding-venue-handoff; eu-pef-annex-i |
| `meter_reconciliation` | venue_electricity; verification_electricity | 核对供电端初末读数及可归属的场外充电。扣除有记录的无关任务。电池放电视为充电、损耗和荷电变化的内部平衡，不作为额外供应交换。工作各阶段及实际备用支持均只计一次。 | cp_energy_capture; cp_energy_handoff; cp_event_setup; cp_event_capture; cp_assets | 每参考流的 kWh | zoom-l20-capture; eu-pef-annex-i |
| `life_fraction` | 录音及支持资产 | 对各资产及负荷，以可归属驱动量除以有依据的全寿命驱动量，乘以匹配的资产清单。核对已分配与剩余份额之和为 1，并在退役时核对实际分配之和为 1。跨验收范围归一化前与供应方单位对齐。 | cp_assets; cp_media_capture; cp_media_handoff; cp_media_support; cp_accept | 每参考流的分配资产量 | eu-pef-annex-i |
| `retirement_mass` | retired_recorder; spent_backup_pack | 对各互不重叠的资产或部件，以核实的退役净质量 kg 乘以可归属使用驱动量与该资产有据全寿命驱动量之比后求和，再除以同组已验收且交付的合规服务正件数。区分预期处理与核实的实际处理。核对已分配和剩余份额之和为 1，退役时所有实际份额之和为 1。扣除重叠设备、电池或供应方清单已纳入的处理及部件质量。 | cp_retirement; cp_assets; cp_accept | 每参考流的分配退役废物 kg | eu-pef-annex-i |
| `custody_balance` | recorder_card; delivery_usb; delivery_box; spent_recorder_card; packaging_carton | 核对期初库存加采购和收回等于期末库存加发放、退役和损失。即使更换或重复制，首次交付包只计一次；保留物流、物料和用电的变化。按各自实际包装及废物供应方匹配分项材料质量。 | cp_media_capture; cp_media_handoff; cp_media_support; cp_accept; cp_routes | 每参考流的可归属物料及介质数量 | academy-delivery-2025; holding-venue-handoff |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_event` | 演出时段和交付物 | 核实公开活动场地、服务方实际录制、合同授权以及录制和交付时段；记录采集不连续情况，不将替代素材重新标记为现场录制。 | cp_event_setup; cp_event_capture; cp_accept |
| `quality_signal` | 活动和计量 | 核对计量、原始和备用轨迹、布置和撤收、文件核验及实际供应方边界。区分设备部署占空情况、实测功率及设备额定值。 | cp_event_setup; cp_event_capture; cp_energy_capture; cp_energy_handoff; cp_assets |
| `quality_supply` | 能源、设备、物料和路线 | 披露数据集版本、地区、模式、年份、匹配路线/配置、分配不确定性、缺口、返工及日期；使用证据和实际总量，不默认资产寿命或典型行程，不以铭牌替代实际用电。 | cp_energy_capture; cp_energy_handoff; cp_media_capture; cp_media_handoff; cp_media_support; cp_assets; cp_routes; eu-pef-annex-i |
| `quality_retirement_mass` | retired_recorder; spent_backup_pack | 核实资产及部件编号、实际件数、扣皮净质量 kg 及具名原始称重来源或准确配置质量记录，核对接收方及其覆盖边界、互不重叠的废物与供应方处理清单、全寿命份额闭合及正值验收参考分母。 | cp_retirement; cp_assets; cp_accept |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 类别和路线 | 要求在所声明的公开音乐会现场受托录制，并有可追踪的受操作音频链。拒绝一般录音棚或录音棚广播作业、无操作人员租用、广播/视频或纯制作记录，以及对本实物介质变体仅采用数字传输的交付。 | unsd-cpc3-live-recording-2025; holding-venue-handoff |
| `validate_reference` | 文件包验收 | 要求关联一份验收包，含准确的约定时段、音轨图、时序及格式、完整性和播放证据，并同时具备首次交付及验收。实质缺失时段或通道应标记未解决，除非声明合同和验收确定修订后的完整时段。拒绝为备份、分段、编辑、介质和原件权利重复计数。 | hideaway-venue-capture; holding-venue-handoff; academy-delivery-2025 |
| `validate_meter` | 设备及设施 | 拒绝以铭牌功率代替实测用电、遗漏待机或重试、重复计算电池供应能源，以及没有实测物理因果关系却分配全部演出设施。记录缺失数据，不将其赋零。 | zoom-l20-capture; eu-pef-annex-i |
| `validate_shares` | 资产、场地及行程份额 | 要求寿命总量、持续跨项目核对及库存/剩余份额凭证；拒绝每个项目再次计入整台耐用设备、无据的份额分母及重复供应方或运输方式。 | eu-pef-annex-i |
| `validate_completion` | 可复用清单 | 要求对接真实上游、实际介质/运输和废物处理，保证地区和单位相符，运营方与供应方不重复。完整生命周期声明前须披露未覆盖活动、资产及时序。 | eu-pef-annex-i |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | contracted_live_concert_audio_recording |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 当路线、采集规格、场地和交付相符时，将一项明确的现场音乐会采集作为录音原件或限定复用模型的组成部分对接一次 |
| excluded_use | 整场音乐会足迹、一般录音棚或广播足迹、权属或许可评估、单独母带制作、未增加后续环节的录音发行制作 |
| required_metadata | 参考限定信息、合同范围和交付状态、场地和供电/供应方边界、文件完整性及路径、登记的设备/介质和物流、区分的共用角色 |
| required_quality_disclosure | 覆盖及数据缺口、修订、失败和恢复采集、备份策略、供应方或对接数据集版本、资产寿命和路线份额不确定性 |
| update_trigger | 现场范围、录制或备用路线、信号链、场地或供电、目标覆盖或格式、介质/运输、验收或纳入供应方变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-live-recording-2025 | official_guidance | 联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，PDF 第 521–522 页，96111–96113 和 96121–96123。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分现场与直播广播录制、非直播录音棚录制、原件及节目制作；无资源用量 |
| hideaway-venue-capture | literature | Hideaway Audio，“Local Partnerships”，概述及关于调音台信号和 WAV 文件的问答。https://hideawayaudio.nyc/petes-info/ | 服务方实际纽约场地录音、隔离分接、同步原始 WAV 音轨和另行混音的实例；不规定通用链路、用量或交付期限 |
| holding-venue-handoff | literature | The Holding Company（Ocean Beach），场地制作信息，“Audio Recording Services”。https://theholdingcompanyob.com/backline/ | 场地方单独提供的未混音多轨录音服务，由演出者自备闪存介质；与立体声及视频产品区分，不采用其价格、时长或容量阈值 |
| zoom-l20-capture | handbook | ZOOM LiveTrak L-20 快速指南，第 2–3 及 10–13 页。https://zoomcorp.com/media/documents/E_L-20_QuickGuide.pdf | 市电适配器、输入配置、可移除录音卡、多轨启用、录制、安全结束写入及播放；设备实例，不提供能耗或寿命因子 |
| academy-delivery-2025 | handbook | 美国录音学院制作人与工程师分部，《录音音乐项目交付建议》，印刷第 4–8 页（PDF 第 6–10 页）。https://media.grammy.net/uploads/2026/05/PE_Guidebook_241016.pdf | 文件组织、元数据、兼容的原生和备用拷贝及实物交付；建议格式不作为公开活动合同的普遍阈值 |
| eu-pef-annex-i | official_guidance | 欧盟委员会第 (EU) 2021/2279 号建议，更正后附件 I 第 4.2、4.5、4.6.5 节，PDF 第 39–40、87–88、100 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 生命周期边界、分拆和因果物理分配、数据质量；实际服务证据确定具体演出驱动量和归属份额 |
