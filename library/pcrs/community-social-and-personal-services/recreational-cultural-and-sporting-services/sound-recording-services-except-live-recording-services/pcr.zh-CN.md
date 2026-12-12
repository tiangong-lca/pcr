---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-recording-services-except-live-recording-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 由录音师操作的棚内录音与数字交付服务

## 1. 范围与适用性

本规则适用于专用录音棚内由服务方操作的非直播音乐录制订单。服务方提供主要录音师，使用棚内采集设备将一个或多个录制片段录入数字音频工作站，并将约定的片段文件交付委托方。纳入的整理工序限于完成录制交付所需的文件汇集、约定的片段级裁剪或编辑、核验与交付。Six Fingers Studios 的录音师操作录制服务与混音、母带制作和客户自行操作的场地租用分别提供。美国录音学院将录制阶段交付与批准的混音及母带制作后成果区分。(`six-fingers-recording-service`、`academy-delivery-2025`)

排除客户自备主要操作人员的单纯租用、公开现场活动录音、棚内直播广播录音。排除独立销售的编辑、混音或母带制作，模拟磁带录制，音视频制作，节目制作，收费复制和分发。合同产出为独立销售或授权的原始录音资产时，应适用原始资产范围。用于制作该资产的录制服务只向资产系统传递一次清单。无观众棚内多名乐手同步录制，若服务于非直播录制订单，仍适用本规则。(`unsd-cpc3-studio-recording`)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-recording-services-except-live-recording-services |
| classification_refs | CPC 3.0 96111，录音服务，较窄范围 |
| covered_products | 由录音师操作并完成数字片段验收交付的棚内音乐录制服务 |
| excluded_products | 客户自行操作的租棚，现场活动录音，直播广播录音，独立后期制作，作为合同产出的原始资产，复制，模拟录音和音视频路线 |
| representative_product | 一项由录音师操作、以首次数字片段验收交付结束的棚内音乐录制订单 |
| production_route | 场次准备 → 录制与检查片段 → 核验并交付约定的数字片段文件 |
| market_state | 已完成的录音服务，由录音棚作为操作方收费或按其他形式签约 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由录音师操作提供非直播棚内音乐录制，直至数字交付 |
| How much | 一项完成并通过验收的录制订单及其约定的录制片段集 |
| How well | 服务方操作录音设备，按记录的验收条件交付合同约定的可读文件、声道和片段集 |
| How long or cycle | 从订单专属准备到首次成功交付且客户验收，包含归属于该订单的补录和纠正性交付 |
| reference_flow_link | `accepted_tracking_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的棚内音乐录制服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 订单与客户验收标识; 录音棚及地区; 服务方操作职责; 音乐和配置类别; 录音室与控制室; 占用时数与录制时数; 验收片段范围与录制内容时长; 声道数; 原始采样率和位深; 导出文件格式和版本; 准备及补录范围; 交付方式及保管截止点; 同一订单的分包范围; 电力供应 |

按唯一已验收的服务订单计数。跨多次进棚的订单若根据同一套已声明片段规格结单，仍计一件。录音数、片段数、经过时数、声道数、音频时长和文件字节数用作描述参数，或在适用时作为经测量的物理动因。验收需要带日期的签收，或合同约定的可追溯验收记录，并有成功交付凭证。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `booking_count` | 参考产品 | 件数 | 件 | 使用 cp_booking 计数符合条件且已验收的唯一订单标识。失败片段、订单内修订和重复传输均计入该订单分子。取消订单和文件副本均不计作已完成产出。 |
| `electricity_energy` | 录音棚电表 | 能量 | MJ | 保留原始分时读数和表计倍率。归属后将 kWh 乘以 3.6 转为 MJ。区分用能量与峰值功率。 |
| `timed_load` | 共用房间、设备及网络归属 | 时间 | h | 使用统一校时的时间戳计算经过时间。区分房间锁定时段、实际录制、设备负载状态和实际存储时长。发票或预约时数无法单独证明实测负载。 |
| `physical_identity` | 辅助交换 | 各交换专用流属性 | 声明的物理单位 | 使用场址实际能源载体、设备、制冷剂物种、材料、废物或外购服务的单位。记录实测换算参数。不得直接以文件量、收费时数或收入换算能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已委托的非直播录制订单，在开始订单专属准备时明确表演者、客户提供的投入和委托使用的录音棚资源 |
| starting_condition_role | foreground_start |
| product_classification_scope | 由棚内主要操作方提供的数字录制服务，止于首次约定的片段文件验收交付 |
| recursive_input_rule | 外购同范围工作仅连接一次独立记录的分包清单。连接前追踪服务标识、边界和与场址数据的重叠。反复租用的资产仍属于订单资源台账。 |
| upstream_dataset_requirement | 能源、设备、装修、运输、公用工程、耗材、外购服务及废物处理应匹配物理供应、地理范围、技术、时期和单位。数字交付须匹配实际路线及服务商覆盖范围。 |
| disclosure | 声明场址、纳入的订单组和时间窗口、工序、供应商、数字文件保管时长、电力及房间边界、设备寿命假设、缺失数据与下游排除项。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_tracking_cycle` | 全部适用订单 | 纳入订单专属布置与试音、录制与监听、必要的回放和补录、片段级编辑与导出、录音室及控制室复位，以及首次成功文件交付直至验收。纳入直至首次成功交付和验收均完成的实际服务方支持、临时备份及存储，包括两者之间的等待和纠正活动。分别记录两个日期，以较晚事件为截止点。 | six-fingers-recording-service, academy-delivery-2025 |
| `boundary_studio_support` | 录音棚资源服务于订单 | 纳入可归属的插座负载、照明、通风与空间环境调节、占用及可归属待机时段、维护、装修和已安装设备份额。筛查实际用水、燃料、耗材、清洁、冷却水服务、制冷剂泄漏和废物。建筑共用系统只分配一次。暖通空调系统若在录制时段之外运行，核对整个表计期间。 | doe-metering-2010, ec-pef-allocation-2021 |
| `boundary_provider` | 实际外购或委托运营 | 连接录音棚委托且服务于订单的人员出行和录音资源货运、租赁设备及外购交付服务。将客户自行安排的表演者出行和乐器列在服务边界之外并披露；不得因此漏计棚方合同提供的交通或资产。按场址及活动核对供应商数据。 | ec-pef-allocation-2021 |
| `boundary_cutoff` | 服务结单后或超出录制合同 | 将独立销售的原始资产、分发、按需反复下载、收听、验收后归档、下游混音或母带制作分别建模。披露与录制捆绑的任何可区分服务，并在比较前细分服务清单。 | unsd-cpc3-studio-recording, six-fingers-recording-service, academy-delivery-2025 |

## 6. 过程清单结构

下列流卡描述常见配置中的独立交换。筛查实际能源载体、制冷剂物种、资产和装修材料、替换零件、耗材、委托交通、具体废物和直接排放。每项已确认交换独立建行，保留排除项证据。直接泄漏与电力上游负荷分开。电力流卡按用途及时间划分，不得将上级总表负荷在各卡重复计入。资产份额连接其生命周期清单的一部分，不表示每个订单都购买一台新设备。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `studio_prepare` | 录音棚准备与复位 | required | 订单专属布置、检测和房间复位 | foreground_production | 每参考流 |
| `track_music` | 录制与监听片段 | required | 由录音师在棚内操作录音设备 | foreground_production | 每参考流 |
| `handoff_takes` | 核验与交付数字片段 | required | 首次交付约定文件集并完成验收 | foreground_production | 每参考流 |
| `support_studio` | 运行与维护棚内共用基础设施 | required | 归属实际可用房间配套负荷，并与工序表计边界核对 | foreground_production | 每参考流 |

### 过程：录音棚准备与复位（`studio_prepare`）

#### 输入

##### 产品流

###### 布置与复位用电（`prepare_electricity`）

计量相应时段内订单专属工作站布置、线路测试和复位用电。使用 cp_meter 及 electricity_pool 的工序份额。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_meter`
- 来源：doe-metering-2010

### 过程：录制与监听片段（`track_music`）

#### 输入

##### 产品流

###### 录制用电（`capture_electricity`）

计量检测、录制及补录时可归属的话筒供电装置、调音台、数字接口、监听装置和工作站用电。使用 cp_meter 及 electricity_pool。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_meter`
- 来源：doe-metering-2010

###### 电容式话筒份额（`condenser_microphone`）

实际使用时，根据 cp_asset 及 asset_share 按型号和序列号连接寿命期份额。采用相匹配的设备清单。

- 选定流：电容式话筒
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 数字调音台份额（`digital_console`）

实际使用时，按有证据支持的使用寿命分配每台调音台，包含其他服务的使用。使用其他类型调音台时另列实际流。使用 cp_asset 和 asset_share。

- 选定流：数字调音台
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 录音工作站硬件份额（`recording_workstation`）

使用 cp_asset 和 asset_share 跨准备、录制和导出时段分配同一硬件份额。保留直至交付的工作站占用记录。

- 选定流：数字音频工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

### 过程：核验与交付数字片段（`handoff_takes`）

#### 输入

##### 产品流

###### 核验与交付用电（`handoff_electricity`）

计量文件准备、核验与实际传输期间可归属的本地工作站、现场短期存储设备和网络设备用电。使用 electricity_pool 和 cp_meter。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_meter`
- 来源：doe-metering-2010

###### 临时托管存储（`hosted_audio_storage`）

结单前使用外部存储时纳入。使用 cp_handoff，按留存期间积分求得归属容量时数。按 supplier_partition 连接服务商工作负载清单。

- 选定流：数字音频文件托管存储服务
- 流属性/单位：数据容量 × 时间 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_handoff`
- 来源：academy-delivery-2025

###### 托管文件传输（`file_transfer`）

存在单独签约或建模的网络传输时纳入。用 cp_handoff 记录截至结单的实际流量及重试。若存储服务已包含该流量，按 supplier_partition 核对连接。

- 选定流：托管数字文件传输服务
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_handoff`
- 来源：academy-delivery-2025

#### 输出

##### 产品流

###### 已验收的录制订单（`accepted_tracking_service`）

依据 cp_booking 记录已验收服务，包含纠正性交付。按 booking_normalization 每订单计数一次。

- 选定流：已完成的棚内音乐录制服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_booking`
- 来源：six-fingers-recording-service, academy-delivery-2025

### 过程：运行与维护棚内共用基础设施（`support_studio`）

#### 输入

##### 产品流

###### 建筑配套用电（`support_electricity`）

纳入 cp_meter 记录的可归属房间通风、照明、热泵和待机负载。分配上级总表前扣除已纳入工序流卡的负荷。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_meter`
- 来源：doe-metering-2010

###### 场址管道天然气（`natural_gas`）

燃烧服务于录音棚时纳入。使用 cp_site，以实测或账单体积及有记录的当地热值和体积基准换算。实际燃烧排放按物种分行，天然气供应留在上游。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site`
- 来源：doe-metering-2010

###### 生活饮用自来水（`tap_water`）

存在棚内实际用水时纳入。使用 cp_site 记录经计量或按物理关系分配的供水量。适用时单独建模排水。

- 选定流：生活饮用自来水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site`
- 来源：doe-metering-2010

###### 玻璃纤维吸声板份额（`fiberglass_absorber`）

安装玻璃纤维吸声板时纳入。用 cp_asset 记录安装质量及占用面积。按有依据的使用寿命应用 asset_share。其他实际装修材料分别识别。

- 选定流：玻璃纤维吸声板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

#### 输出

##### 废物流

###### 进入市政管网的生活污水（`sanitary_wastewater`）

排入市政管网时纳入。使用 cp_site 采集实际体积或核对过的水平衡，保留实际处理去向。已处理或回用水量分别记录。

- 选定流：生活污水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site`
- 来源：doe-metering-2010

###### 送处理的报废工作站（`retired_workstation`）

实际处置时纳入。使用 cp_asset 退役记录和 cp_site 处理记录。资产清单若已纳入实际退役处理，按 asset_share 仅计一次。

- 选定流：报废数字音频工作站计算机
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site`
- 来源：ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 可以将资源连接到单个订单或工序 | 拆分共用负荷池前，按订单、活动、分表或设备分时日志细分。失败片段和纠正传输归入原订单。说明取消或中止工作归集的位置。共用的未成功订单间接负荷须放入单独披露的负荷池，并用有依据的动因分配给受益服务类别。 | ec-pef-allocation-2021 |
| `allocate_utility` | 表计服务多个工序、房间或服务 | 按时间间隔对齐总表和分表。用实测负荷或实测运行状态功率乘以时长将余量分给实际受益方。共用通风和冷却按归属热负荷或条件相当的分区风量与运行时长分配；仅在确认强度可比时使用受调节面积乘以受调节时长。记录待机和未分配时段，核对全部份额。负荷不同时不得以未经加权的订单数或房间数分配。 | doe-metering-2010, ec-pef-allocation-2021 |
| `allocate_capital` | 同一资产用于多个订单或其他用途 | 根据各资产有证据支持的全寿命有效使用量分配相匹配的资产生命周期清单。电子设备采用运行或占用设备时数；共用建筑空间采用条件可比的受调节面积时数，装修采用装修面积时数。纳入所有使用方、工序和非录制用途。实际维护、更换及退役处理应计入资产清单或另行列示。 | ec-pef-allocation-2021 |
| `allocate_outputs` | 一个订单有多个片段或与独立市场产出共享资源 | 同一个已验收订单内的录制片段、备份和修订属于同一服务的组件。先按专属活动细分独立产品或服务，再按有记录的物理关系分配余量。无可辩护的动因时披露未解决拆分，暂缓比较。资产模型可连接录制服务清单，或重建相同活动；每项活动只计一次。 | unsd-cpc3-studio-recording, academy-delivery-2025, ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_booking` | handoff_takes | 服务分母 | 合同和结单记录 | 订单与客户标识、房间、操作方、进棚次数、占用与录制时数、规格、片段和版本清单、交付与验收时间戳、取消状态 | 对订单标识去重，连接研究订单组的到访、合同变更、文件清单及验收和交付凭证。从准备到结单追踪每项纳入订单，包括验收组日期范围外的时段。 | 件 | 每项订单和变更 | 明确的验收订单组及所纳入订单的完整周期 | 与清单相同的录音棚和服务商划分 | 每参考流 | 订单、录制日志、验收与交付记录、未完成订单处理 |
| `cp_meter` | support_studio | 电力和房间配套 | 分时表计及运行记录 | 时间戳与时区、回路及上级表、校准、倍率、工序和房间时段、经审计状态功率、热量或风量或面积数据、地区与电压 | 优先计量生产回路及暖通空调和照明辅助负载。无终端表时对实际代表状态测量功率并记录状态时长。按完整账期核对上级表并划分非订单负荷。 | kWh、kW、h | 与活动匹配的时间间隔，逐账期核对 | 完整订单周期和共用表计窗口 | 录音室、控制室、本地信息设备及提供配套的建筑系统 | 每参考流 | 表计图、读数导出、校准、状态日志、账单和余量台账 |
| `cp_site` | support_studio | 实际额外交换 | 表计、收据、废物和服务凭证 | 实际材料或物种、量及单位、资产或工单标识、时段、供应商和场址、运输方式与距离、废物去向、强度基准 | 通过房间和设备现场核查以及设施、采购和流转记录识别全部物理交换。核验直接释放、污水和处理凭证。棚方义务关联的运输使用实际运输活动量。 | 交换专用单位 | 每笔交易、泄漏或废物流转；公用工程按时段 | 完整订单周期及共用分配期间 | 录音棚、配套系统和委托活动 | 每参考流 | 对账单、盘存、流转记录、称量凭证或公用工程平衡 |
| `cp_asset` | track_music | 设备和基础设施寿命期使用 | 资产台账和服务日志 | 资产标识及配置、资产数据集范围、投用与退役日期、寿命依据、逐工序时数或面积时数、其他使用方、维修和退役处理 | 将每台设备或安装数量与其生命周期清单匹配。推导有证据支持的全寿命有效使用量并涵盖所有受益方。对在用资产采用使用历史和有界预测，掌握退役信息后核对。 | 件、kg、h、m²·h | 每次使用变化、更换或退役和每次研究更新 | 资产全寿命估计及实际订单使用 | 录音棚、工作站、共用房间和使用的外包资产 | 每参考流 | 台账、维护及处置记录、安装量证据、寿命份额核对 |
| `cp_handoff` | handoff_takes | 文件完整性、托管存储及流量 | 传输日志和供应商记录 | 范围和版本、格式、采样率、声道、校验和或等效完整性凭证、实际传输字节、存储起止、重试、验收、供应商纳入工序 | 核验文件清单及播放检查或等效的有记录完整性检测。仅为实际采用的方式计量外部存储容量时数及实际传输量，含纠正传输，核实供应商分配及重复计入边界。 | GB、GB·h、h | 每次验收交付及重试、存储时段 | 从生成首个副本到服务结单 | 本地设备及实际外部服务商 | 每参考流 | 服务商工作负载或清单、带时间戳传输日志、签收或经核实验收凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `booking_normalization` | 所有清单行 | 在已声明的可比订单组中，以 cp_booking 核实的已验收唯一订单数为 N。将各交换在完整服务周期中直接归属和分配的数量求和后除以 N，得到每参考流交换量。N 必须为正。单订单模型的 N = 1。相应失败片段与修订负荷在除法前纳入。另行追踪排除订单和未成功订单共享负荷的分配。 | cp_booking、已归属交换合计 | 每参考流交换量 | ec-pef-allocation-2021 |
| `electricity_pool` | prepare_electricity, capture_electricity, handoff_electricity, support_electricity | 未分表余量为各时段总表用电量扣除互不重叠的已直接归属计量负荷。余量按目标经验证的物理动因量占所有受益方及余量类别动因总量的比例分配。必要时按实测 kW 乘以状态时数计算状态能耗。分别按工序和订单汇总归属 kWh，乘以 3.6 MJ/kWh，再应用 booking_normalization。记录计量项、分配项和未解决项的平衡，负余量处理后才可报告完整结果。 | cp_meter、cp_booking、已核对动因权重 | 按工序的每参考流 MJ | doe-metering-2010, ec-pef-allocation-2021, nist-si-energy |
| `asset_share` | condenser_microphone, digital_console, recording_workstation, fiberglass_absorber, retired_workstation | 每项资产用其代表的物理数量乘以已纳入订单的有依据使用量除以全寿命经证实或有合理依据的有效使用总量。分子分母采用相同动因单位并覆盖全部服务。台账记录已分配、剩余及未解决的寿命份额，总和为一，各份额介于零与一之间。在用资产报告寿命敏感性，并对纳入的份额应用 booking_normalization。以相匹配的资产清单核对实际退役。 | cp_asset、cp_site、cp_booking、资产清单 | 每参考流资产当量或退役量 | ec-pef-allocation-2021 |
| `supplier_partition` | hosted_audio_storage, file_transfer | 将实测分配 GB 对留存经过时数积分。按声明的十进制或二进制单位约定汇总独立计量的传输字节。将工作负载连接到相匹配的供应商清单。供应商覆盖范围应标明运行用电、上游资本品和已纳入的网络或存储，以核对与录音棚边界的重叠。报告缺失的强度、活动或边界。 | cp_handoff、供应商边界及工作负载记录 | 独立的每参考流 GB·h 与 GB 及关联供应商清单 | academy-delivery-2025, ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_booking` | 全部订单 | 将源数据时段、文件版本和验收连接到订单标识。根据验收期台账和公开说明的取消、中止或范围外分派核对订单组。按有实质差异的录制路线与配置类别分层。 | 订单台账、录音师记录、交付和验收记录 |
| `dq_energy` | 录音棚及供应商 | 匹配表计时段、回路、倍率、运行状态、地区、电压和供应商边界。检查校准、缺失时段及异常正负号；与账单核对并保留重要不确定性。 | 表计图、状态测量与账单、记录的缺口或可信不确定范围 |
| `dq_lifetime` | 设备和装修 | 明确配置、有效寿命和使用动因。匹配实际供应商覆盖范围，核对已分配、剩余及未解决份额。为任何估计寿命提供敏感性情景。 | 时数记录、安装资产台账、维护政策、供应商清单、寿命终止凭证 |
| `dq_handoff` | 托管存储、传输和本地文件处理 | 保留已验收文件的范围、重试及保管截止。核验供应商实际边界或标记缺口。流量与留存分别量化。不得仅凭流量假定能耗。 | 文件清单、上传与验收日志、供应商记录 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 适用性 | 客户自行操作的租用、公开活动录音、棚内直播广播和独立销售的原始资产均不适用。非公开棚内同步录制须符合合同约定的非直播交付范围。 | unsd-cpc3-studio-recording |
| `validate_output` | 已验收服务件数 | 拒绝缺失符合范围的订单标识、分母为零、重复计数及用时数、音频时长或文件副本替代参考数量的情况。要求提供范围明确的交付及验收凭证、过程条件和限定信息。 | six-fingers-recording-service, academy-delivery-2025 |
| `validate_balance` | 计量或分配交换 | 拒绝无法解释的负余量、重复的表计或供应商数量、不守恒的寿命份额、分子时间窗不匹配及无依据的换算系数。每行使用一个物理流身份。 | doe-metering-2010, ec-pef-allocation-2021 |
| `validate_missing` | 声明数据集完整 | 相关表计时间窗、物理动因、寿命、供应商边界、释放量或处理量未解决时标记为不完整。有记录的实际不存在可支持排除；缺少记录不得作为零值凭证。 | ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已完成的由录音师操作的棚内音乐录制服务的单元过程清单 |
| downstream_use | 将一份已分配的录制清单连接到委托方或后续原始录音生产模型 |
| allowed_use | 在已记录技术质量、场次规模、支持工序和验收交付条件时比较等效录制范围 |
| excluded_use | 将原始录音作为资产、单纯租用、现场录音、独立后期制作或后续收听分发建模 |
| required_metadata | 参考限定信息、边界和过程图、验收订单组和表计窗口、各供应商与寿命方案、分配和截止依据 |
| required_quality_disclosure | 披露失败订单处理、待机分配、估计值、所匹配的交换来源与重要数据缺口 |
| update_trigger | 棚内电气或环境调节配置变化、重大设备或装修变化、路线或存储商变化、订单规格修订或新的代表性计量 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-studio-recording | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025-06-30，PDF 第 521–522 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 96111 棚内录制服务定义、排除项、直播广播及原始录音区分 |
| six-fingers-recording-service | literature | Sidney & Berne Davis Art Center 的 Six Fingers Studios，Recording、Use of Studio Space、Recording Packages。https://www.sbdac.com/services-six-fingers-studios/ | 商业服务实例涵盖棚方提供的录音师和声音采集设备，另行提供后期制作和单纯租用 |
| academy-delivery-2025 | handbook | 美国录音学院制作人与工程师部门《Delivery Recommendations for Recorded Music Projects》（2025），印刷第 4–8 页、PDF 第 6–10 页。https://media.grammy.net/uploads/2026/05/PE_Guidebook_241016.pdf | 录制阶段交付、约定范围、文件保管和数字传输路线；格式建议不构成订单规格 |
| doe-metering-2010 | official_guidance | 美国能源部 FEMP《Operations & Maintenance Best Practices Guide》3.0 版（2010），第 8 章 §§8.3–8.4、8.8。https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf | 表计系统边界、电力终端分表、用量计量及计量规划原则 |
| ec-pef-allocation-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279 附件 I，§§3.2.1、4.4.4 和 4.5（更正文本）。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 参考描述、资本品相关性和细分优先与物理因果分配；订单及寿命计算为本规则的实现 |
| nist-si-energy | standard | NIST 国际单位制指南，特别出版物 811，B.9 的 Energy (includes Work)。https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | kWh 至 MJ 的精确换算 |
