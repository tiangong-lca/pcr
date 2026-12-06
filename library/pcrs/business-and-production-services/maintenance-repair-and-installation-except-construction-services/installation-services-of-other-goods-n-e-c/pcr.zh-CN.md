---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-other-goods-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 住宅用非联网条形音箱附加安装服务

## 1. 范围与适用性

本 PCR 适用于安装服务商在准备就绪的住宅履行、可单独识别收费的附加安装。安装人员将一台身份明确、客户此前取得并拥有的有源条形音箱装到已准备的兼容支撑件上，利用已有的本地音源和供电条件进行获准的本地播放检查，并取得客户或其授权代表首次有记录的验收。设备为单箱体家用播放设备，安装无需网络设置或联网音响系统支持。即使与另一项主作业共用订单或上门行程，工单也须明确实物安装、已有支撑条件与独立收费。音箱的所有权始终归客户。

联合国统计司将家庭影院和消费电子产品纳入其他货物安装。广播发射设备、电话机及录像或录音设备有独立的通信与视听设备安装类别。本方法的产品用途限于住宅内播放。办公机械安装、电机或其他电气机械安装、家电或设备维修、专业录音和广播设备及联网设置均应另按其适用范围建模。建筑施工、墙体加固、增设线路或插座、墙内作业、主电视安装、其他扬声器、零售、设备配送和日常使用均在本安装清单边界之外。

Best Buy 记录了独立的附加服务项目，同时提供范围较广的条形音箱组合服务。独立服务商 Just Push Play 单列使用客户自备支架的条形音箱安装，TVRight 说明在现有电视处安装并进行测试。这些报价和说明提供独立服务及所含活动的证据。具体项目是否合格，以及如何从较宽的组合服务拆分负荷，应按实际订单及作业记录判定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-other-goods-n-e-c |
| classification_refs | 此处较窄的家用电子设备安装范围见清单元数据中的分类引用和正式映射。 |
| covered_products | 在已准备就绪的住宅为客户自有的一台有源非联网条形音箱进行可单独识别收费的附加实物安装，实施本地检查并在首次验收时交还 |
| excluded_products | 零售商品及配送、电视主安装、多设备系统、通信或广播及录音设备、办公或电气机械、维修、网络或建筑作业、日常使用 |
| representative_product | 利用已准备的支撑件、现有供电及本地音源，上门安装一台客户已有的家用播放条形音箱 |
| production_route | 工单与范围确认、授权接触设备、常规固定、有限的本地播放验证、验收、交还和残余物核对 |
| market_state | 客户始终拥有同一台有标识的条形音箱，服务达到首次验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一台家用播放条形音箱交付一次收费的附加实物安装。 |
| How much | 在一处住宅完成并验收一台身份明确的音箱的附加安装。 |
| How well | 在约定且已准备好的位置完成固定并留有记录，获准的本地声音输出检查通过，同一设备有首次验收记录。 |
| How long or cycle | 从可归属的工单准备或出车至首次验收，计入关联的验收前尝试和残余物结案。 |
| reference_flow_link | `accepted_soundbar_installation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的住宅条形音箱附加安装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 实际服务商及分包商; 声明的住宅类型、地区和时段; 稳定的工单与设备标识; 客户原有所有权及附加服务独立收费凭证; 已准备的支撑及音箱兼容性; 现有供电及本地音源; 伴随作业及资源拆分; 本地检查结果、日期与首次验收; 关联尝试和物料处置 |

清单中的 `item` 表示一个已验收的安装服务。发生保管权移交时，保留客户设备接收与交还的配对实物记录。服务商仅获授权接触设备且保管责任未移交时，只在台账记录同一设备标识与现场交还。设备本身和主作业均不计入本服务产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_count` | 已验收的附加服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核对后续工单及重复记录后，按已验收的工单、住宅和设备的唯一组合计一次。只计有通过检查凭据的首次有效验收。 |
| `energy_window` | 验证用电及工具用电分配 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 保留表计原始读数、单位及归属时段的起止时间。保留表计分辨率和任何基线扣除记录。只有需要时才按每 kWh 等于 3.6 MJ 换算。无法确定的量保留为缺口。 |
| `dispatch_basis` | 安装人员出车 | 车辆里程及各能源载体用量 | km 及各载体原始单位 | 按车辆、路段保留距离，并记录实测燃料或交付的充电电量。仅在车辆和运行时段匹配时按距离分摊有记录的载体总量。缺失的运输活动不得以直线距离或人工工时代替。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有日期且单独列项的附加安装，安装一台客户已拥有的合格条形音箱，住宅具有兼容的已准备支撑件、现有本地音源和供电 |
| starting_condition_role | 客户资产由安装方暂时保管或供其经授权在现场接触，记录所有权和状态 |
| product_classification_scope | 收费的住宅播放设备附加实物安装及首次通过本地检查，直至在住宅交还 |
| recursive_input_rule | 实际分包装配或运输若按外购服务建模，仅关联一次。显式建模供应活动时，采用其实际交换并去掉等价的外购服务负荷。其他作业使用独立设备或服务记录。 |
| upstream_dataset_requirement | 将为本工单新消耗或安装的服务商及客户物料、实际用电、运输供应和实际残余物处理各关联一次。先前购置与既有支撑件的制造归入设备本体系统。 |
| disclosure | 用非敏感标识记录实际服务商、住宅和时段，以及保管、实际路线、分列收费与主作业、直接和共享供应、重试结案、残余物去向、服务商数据覆盖及排除项。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualify` | 准入与交还 | 须有单独收费的实物安装项，或可明确识别附加安装的关联收费与已执行作业记录。确认客户原有所有权、已准备支撑、同一设备及首次验收时本地声音输出通过。收费项包含较宽范围时要求有独立活动记录。 | `unsd-cpc3-2025`, `best-buy-soundbar-addon`, `best-buy-addon-booking`, `just-push-play-install-sheet`, `tvright-soundbar-install` |
| `boundary_include` | 实际交付活动 | 纳入可归属的工单准备、服务商和分包商出车、现场固定、实际新增安装耗材、可归属于工具和检查的用电、验收前返工及本服务产生的残余物处理。记录兼容的既有安装位置和每项客户或服务商物料的角色。仅计入有证据支持的可计量出车或备料共享份额。其他可归属的行政用电或设备负荷若按研究范围属显著，应予记录并保留所用建模方法的证据。 | `best-buy-soundbar-bundle`, `just-push-play-install-sheet`, `tvright-soundbar-install`, `ghg-product-standard-2011` |
| `boundary_separate` | 主作业、客户资产与范围外作业 | 从附加安装范围排除电视作业、设备制造配送、客户已有资产、日常播放、后续修理、网络或软件设置、其他音响设备、墙体加固、建筑施工及新增或隐藏式建筑线路。无法证实作业范围可分离且材料用量可归属时，整张订单不适用。 | `unsd-cpc3-2025`, `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |
| `boundary_fates` | 交接和残余物 | 分别记录暂时保管的设备、新装物料、可重复使用工具或未使用退库物及每种作业废物。记录实际废物权属方、承运方、接收设施与处理。住宅住户接管时，保留交接和有证据的下游去向，披露未核实去向。直接排放只归属纳入清单且实际产生该排放的活动。 | `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `installation_handoff` | 确认范围、安装、核查及交还 | `required` | 工单在范围内，现场准备就绪，合格安装且首次播放检查通过并获验收。计入可归属的验收前尝试和残余物。 | 建模交付的安装及现场交换。 | 每 1 item 参考流 |
| `installer_dispatch` | 可归属的安装人员出车 | `conditional` | 安装人员或分包商使用机动车交通，含可归属共享出车及返程。适用时以证据记录机动车活动为零。 | 建模同一工单群中的上门、失败出车和返程负荷。 | 每 1 item 参考流 |

下列各行用于记录相应的实测交换。实际材料、能源载体、废物或直接排放与所列内容不同时，逐项另建原子交换。第三方安装或运输若以适用的外购服务数据集表示，须注明其实物单位和所覆盖活动。逐项记录有证据的未发生情况或尚未确定的数量。服务商公开说明未提供适用于这一狭窄边界的环境清单数量区间。数量以可追溯的作业记录或实测结果为准。

### 过程：确认范围、安装、核查及交还（`installation_handoff`）

#### 输入

##### 产品流

###### 暂时接收保管的条形音箱（`owner_soundbar_receipt`）

安装方在住宅接收保管时，登记同一台身份明确的客户自有非联网条形音箱。客户继续保管时，仅登记授权接触记录。

- 选定流：客户自有有源非联网条形音箱
- 流属性/单位：物品数量 / item
- 数量规则：按工单及设备去重后，统计实际发生的设备接收保管。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`best-buy-soundbar-bundle`, `tvright-soundbar-install`

###### 新增安装螺钉（`new_mounting_screw`）

仅在有记录证实螺钉材质及该工单实际用量时，纳入新增消耗的镀锌钢螺钉。纳入双方任何一方供应的新消耗库存，并登记所有方及领用情况。已安装而仅被重复利用的原有硬件留在资产台账。计算净领用前记录未使用退回量。

- 选定流：镀锌钢安装螺钉
- 流属性/单位：质量 / kg
- 数量规则：实测领用质量减去未使用退回质量，采用实际皮重或经确认的对应批次件数质量换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`just-push-play-install-sheet`, `ghg-product-standard-2011`

###### 本地检查用电（`verification_electricity`）

记录获准且限时的本地播放检查实际消耗的住宅低压电力，含可归属的既有音源耗电。隔离住户无关用电和检查后的用电。

- 选定流：低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总有表计分辨率及可归属基线记录的实测检查时段用电，含同一工单群的失败检查。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`tvright-soundbar-install`, `ghg-product-standard-2011`

###### 安装工具用电（`tool_electricity`）

跟踪安装工具单独占用的低压供电。集中充电时，将投入实测电量与有记录的工具、作业负荷及所有受益作业核对。

- 选定流：低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总安装工具实测用电或有依据的工具充电实测电量归属份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

#### 输出

##### 产品流

###### 已验收的安装（`accepted_soundbar_installation`）

确认同一台身份明确的条形音箱、完成固定、本地检查通过并交还后，只计工单首次验收。

- 选定流：已验收的住宅条形音箱附加安装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-2025`, `best-buy-soundbar-addon`, `tvright-soundbar-install`

###### 交还已安装的客户条形音箱（`owner_soundbar_handback`）

用同一设备匹配接收和交还，办结保管移交。最终未验收的设备按实际状态在保管台账登记退出，不进入服务分母。

- 选定流：客户自有的已安装有源非联网条形音箱
- 流属性/单位：物品数量 / item
- 数量规则：服务商暂时保管设备时，统计有记录且与接收匹配的已安装设备现场交还数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`tvright-soundbar-install`, `ghg-product-standard-2011`

##### 废物流

###### 废弃服务包装（`discarded_paperboard`）

记录为本作业供应物料产生且离开安装前景的纸板废物。追踪实际目的地，纸板与其他实际包装材料分别记录。

- 选定流：废弃纸板包装
- 流属性/单位：质量 / kg
- 数量规则：实测附加服务可归属的废纸板净质量，与保管和去向记录关联。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`best-buy-soundbar-bundle`, `ghg-product-standard-2011`

###### 废弃安装螺钉（`discarded_mounting_screw`）

登记本工单尝试过程中损坏并废弃的镀锌钢螺钉。未使用退回与其他残余物分别记录。

- 选定流：废弃镀锌钢安装螺钉
- 流属性/单位：质量 / kg
- 数量规则：汇总有证据的范围内尝试产生的废弃螺钉实际净质量，并关联其实际接收路线。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

### 过程：可归属的安装人员出车（`installer_dispatch`）

#### 输入

##### 产品流

###### 服务商车辆汽油（`dispatch_gasoline`）

对已记录路段的可归属服务方行程单独建模时，采用实际车用汽油。核实品级、掺混、库存变动、实际燃烧量及有单独凭据的未燃损失和去向。经核实的完整运输按覆盖范围只计一次。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：可归属实际燃烧的升数及有据的可归属未燃损失之和除以 N。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### 服务商车辆充电用电（`dispatch_charging`）

适用于清单中所建模的有低压电网电源记录的电动出车车辆。实际供电不同时另列适用的交换行。

- 选定流：低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：采用实测交付的充电电量，与车辆运行时段及可归属路段匹配，并核对共享充电的份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

#### 输出

##### 基本流

###### 汽油车辆出车直接排放的化石二氧化碳（`dispatch_fossil_co2`）

采用相容的区分来源实测量，或将实际已燃燃料及经核实的化石碳份额与相容因子匹配。有据生物源贡献另计。披露未核实分源差额及独立支持的总量。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：用已归属的实际燃料用量和有文件支持且基准相容的化石二氧化碳排放因子计算。按实际燃料特性换算至因子的原始基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`, `ghg-product-standard-2011`

###### 道路车辆尾气排入空气的甲烷（`dispatch_methane`）

采用相容的 CH4 尾气实测或计算质量。蒸发释放在可识别且有据时另计。

- 选定流：道路车辆尾气排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化二氮（`dispatch_nitrous_oxide`）

采用相容的 N2O 尾气实测或计算质量。与 NOx 分开记录。

- 选定流：道路车辆尾气排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的生物源二氧化碳（`dispatch_biogenic_co2`）

采用实际燃烧调和燃料中有据的生物源碳含量，例如经核实汽油调和燃料中的生物乙醇，或采用区分来源的相容实测数据。另计化石源份额。

- 选定流：道路车辆尾气排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化碳（`dispatch_carbon_monoxide`）

采用与可归属车辆及运行阶段匹配的 CO 实测或计算质量。

- 选定流：道路车辆尾气排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的氮氧化物（`dispatch_nox`）

将有据质量口径（例如以 NO2 当量计的质量）与实际因子、结果及选定流匹配。总量与已有相同覆盖范围的明确组分仅计一次。

- 选定流：道路车辆尾气排入空气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气（`dispatch_exhaust_pm25`）

采用相容的一次尾气 PM2.5 质量及粒径切割口径。另行区分制动器和轮胎磨损及再悬浮粉尘。避免叠加重叠的颗粒物粒级或总量。

- 选定流：道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的二氧化硫（`dispatch_sulfur_dioxide`）

采用 SO2 实测质量或与实际排放源相容的估算。采用燃料硫平衡时核实已燃燃料硫含量、气态排放份额和 S 至 SO2 的换算基准。排除已计为颗粒态硫酸盐的硫。

- 选定流：道路车辆尾气排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-road-fuel-sulfur`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | 专门作业或专用路段 | 将有记录的附加安装工具用量、实际用料、专用检查及独享或新增路段直接归属。用独立作业时段、表计及物料记录细分合并上门的多项服务，并记录实测的完整资源总量。费用用于证明商业服务范围。 | `best-buy-soundbar-addon`, `best-buy-addon-booking`, `just-push-play-install-sheet`, `ghg-product-standard-2011` |
| `allocation_shared` | 共享路线或工具负荷 | 道路出车优先使用有记录且保留其他作业的可行路线，确定有证据的新增路段。确有不可拆分的共同路段时，可采用有证据的物理驱动量，例如各受益作业的实测接人、进入作业点及停靠相关的里程贡献。确属共享的工具采用实测能量负荷和有效运行时间。各受益作业份额与实测资源总量核对。均摊和按收费比例分摊缺乏依据。实质性负荷无法拆分且缺少可辩护的物理驱动量时，标为未解决。 | `ghg-product-standard-2011` |
| `allocation_attempts` | 重试及失败结案 | 每次验收前尝试、失败出车和消耗投入均追溯至原工单标识。保留已验收工单和同一声明的入单期间、可比调度组中合格但未获验收的已结案工单的可归属负荷。按相容的作业需求与路线证据在组内分配已结案失败负荷。附加收费依据已记录且尝试得到授权时，即使最终费用取消也保留失败负荷。未结工单与其负荷另列待结。同一设备后续另行提供的独立服务另开工单。仅计首次验收。 | `ghg-product-standard-2011` |
| `allocation_handoff` | 客户资产和废物 | 将同一底层资产以保管交还的形式返回客户产品系统，不参与联产品分配。将实际废物处置归于承担方，核对新投入、已安装数量、未使用退回和损失，回收收益声明排除在核心安装清单外。各项独立收费的交付物归入各自的过程产出。 | `unsd-cpc3-2025`, `ghg-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_handoff | installation_handoff | 服务身份、接收和交还 | 收费及工单台账、保管和签收记录 | 工单及设备标识、原有所有权、收费行、伴随作业、住宅类型、支撑与供电供音条件、保管节点、检查及验收日期、检查结果、开单人与结案人、尝试状态 | 将已执行工单和费用确认与前后证据、范围、同一设备、本地检查及客户或代表确认关联。保留重开及转派工单标识。 | item | 每张订单、每次发生及结案 | 按入单窗口并跟踪至实证最终状态 | 各合格住宅及实际服务商 | 每个声明的工单群汇总唯一有效的首次验收。未验收退出按状态及已记录的保管情况保留。 | 发票行或已执行服务单、现场作业和检测日志、设备匹配及确认 |
| cp_electricity_windows | installation_handoff | 检查与工具用电 | 分表或相容的工具充电记录 | 工单、尝试、来源与电压、表计标识与分辨率、起止、实测总量、基线凭据、同时负荷、充电受益作业标识 | 计量完整可归属时段。分开计量检查及工具使用，或分别计量其时段。将所有扣减量或实测工具份额与原始记录核对。 | kWh | 每次检查及可归属的工具运行或充电区间 | 自出车至结案，包括先前尝试及终止日期 | 住宅及服务商或分包商已计量的备料地点 | 各电源归属用电分别汇总至每参考流。 | 表计记录、时间同步、对基线的敏感性及工具分配记录 |
| cp_install_materials | installation_handoff | 新增物料与残余物 | 物料与处置台账 | 物品及材料规格、服务商或客户责任、领用和退回量、已安装及损耗量、新增或原有状态、废物种类、保管、去向及处理 | 逐件核对实际领用和退回记录。称量或采用经过确认的单件质量。追踪各项残余物至接收方及实际目的地。 | kg | 每次领用、安装、退回或残余物转移 | 入单窗口及后续处置期间 | 住宅、服务商库存及实际废物接收方 | 每种材料独立平衡，核实数量归一至每参考流。 | 领用记录、规格、质量凭证、所有权资料、转移和接收记录 |
| cp_dispatch_routes | installer_dispatch | 专用和共享上门资源 | 调度及能源载体记录 | 全部工单与路段标识、车辆及运营者、行程目的、出车和返程及怠速时标、里程表或车联网、燃料或充电总量及原单位、可行的基准路线证据、受益权重、供应商数据覆盖情况 | 以原始调度和实测车辆活动将路段及返程关联工单。有证据时，依据不承接该附加安装的可行调度记录重构可实测的新增路段。核对外购服务或载体边界。 核对对应燃料的期初库存、交付、调拨和期末余额，分别核实实际燃烧量及有据的可归属未燃损失与去向。排除未用退回量和结转量。披露未解释差额。 实测值或因子应与实际车辆类别及车型年份、动力系统和配备的排放控制、燃料品级及掺混、活动阶段和当地条件匹配。仅按适用因子要求使用时长、里程、启动次数、已燃燃料量或其他单位。需要时依据核实的燃料属性换算体积或能量基准。 | 适用时以 km、L 或 kWh 记录 | 每路段、车辆资源区间和账单 | 工单群自出车至最终结案 | 实际服务商、分包商及服务区域 | 拆分直接路段，分摊有依据的共同份额，并与完整实测总量核对后归一至每参考流。 | 调度记录、里程、充电或燃料记录及所有实际受益作业的代表性证据 |
| cp_closure_coverage | installation_handoff | 重试与一手数据覆盖 | 服务商及尝试对账 | 尝试及所属工单标识、成功或最终失败或未结状态、原因、实际服务商、日期、残余物或出车记录标识、有数据和缺失的资源及数据源 | 核对确认的作业范围、服务商日志及首次验收结案。分别追踪最终失败及延期未结工单、交还和份额。逐项标出一手证据缺口。 | item 及各项交换的原始单位 | 每次尝试及工单群结案 | 固定入单时段，跟踪至结案及有日期的截点 | 所有实际执行方、住宅及调度组 | 区分未结和已结资源，并用与验收计数相同的受益工单台账关联。 | 按服务商、交换项和日期核对的工单群统计与数据源覆盖 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference_normalization | 已验收服务及可归属清单 | N = 合格工单首次验收的唯一计数。各项交换以匹配的已结案工单群内直接计量量与物理归属量之和除以 N。要求 N 大于零。追踪已结案的失败负荷。未结负荷和未结工单在结案前不进入归一结果与验收计数。 | cp_order_handoff; cp_closure_coverage; cp_electricity_windows; cp_install_materials; cp_dispatch_routes | 每 item 已验收服务的交换数量 | ghg-product-standard-2011 |
| calc_material_balance | 领用、安装和废弃 | 对每种实际物料，核对领用量减未使用退回量等于已安装量、废弃量和其他有凭证的去向之和。按设备另行核对客户资产保管。 | cp_install_materials; cp_order_handoff | 物料净清单及独立的保管平衡 | ghg-product-standard-2011 |
| calc_shared_resource | 确属共同使用的活动 | 各资源池先扣除可独立归属的实测量，再按各受益作业的非负因果权重除以正的权重总和，分配有证据的共同剩余部分。各归属量与未解决余量之和应等于原始总量。 | cp_dispatch_routes; cp_electricity_windows | 按资源和受益作业分配并守恒的结果 | ghg-product-standard-2011 |
| reconcile_dispatch_gasoline | dispatch_gasoline | 将实际汽油供给池与观测燃烧量、期初期末库存、领用量、未用退回量及有据可归属未燃损失和去向相匹配。仅在独立供应入清单时计入实际燃烧及有据损失。核对所有受益方的专用及共享路段。归属共用出行时采用可单列的回音壁附加作业证据。缺少支持的份额、损失或数量保留为待核。 | cp_dispatch_routes; cp_order_handoff | 匹配供应和实际燃烧及损失，单位 L | epa-mobile-combustion-2023 |
| calc_other_dispatch_emissions | dispatch_methane, dispatch_nitrous_oxide, dispatch_biogenic_co2, dispatch_carbon_monoxide, dispatch_nox, dispatch_exhaust_pm25, dispatch_sulfur_dioxide | 按实际燃烧路段采用相容实测排放质量，或分别汇总各互不重叠且有据的活动量乘以物质专属因子所得结果。燃料基准因子仅使用实际已燃燃料量。区分启动、行驶及适用怠速的覆盖范围，避免重叠。按物质和接收环境介质记录。纯电动路段无燃料尾气，混合动力按实际动力模式记录。同一已覆盖路段使用一次含燃料和使用的完整车辆运营数据集，或结合仅供应数据与可归属的前景使用。将未能确认的重要物料量及排放作为缺口，零量须有据。 | cp_dispatch_routes；有据排放源及活动量、相容实测质量或因子 | 归一化前按物质划分的可归属 kg | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur |
| calc_dispatch_co2 | 服务商汽油车辆 | 对可归属且单独入清单的各汽油路段，采用区分来源的实际质量量值，或将实际燃烧量乘以匹配的化石源二氧化碳因子及适用的经核实化石份额。各覆盖排放及作业仅记录一次。燃料净供应损失不能用作燃烧量。 | cp_dispatch_routes; 有记录的燃料及相容因子 | 归一化前的可归属化石源 CO2 kg | ipcc-mobile-combustion-2006, ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | 适用性及参考量 | 将附加收费和实物作业绑定至客户原有的同一设备和首次验收的测试记录。用实际作业数据分离伴随作业。 | 已执行工单及发票明细、支撑准备、设备标识匹配与验收 |
| dq_meter | 电力与出车 | 使用有日期、表计覆盖、原始单位和分辨率的现场和车辆记录。若检查耗电低于定量限，披露检出限和不确定性。零值须有证据。 | 时间匹配的计量时段、车辆运行时段及适用的差异或不确定性 |
| dq_provider | 实际服务商 | 逐个实际安装商、分包商及运输商说明有一手证据的时段、工单和交换项。报告成功和失败作业的覆盖，逐项指出二手数据及未知部分。 | 服务商及工单清册，与调度、结案和交换凭证或相符的供应商文件核对 |
| dq_custody | 物料及废物 | 按物料及去向区分原有客户资产、暂时保管、新消耗物料及服务废物。缺失接收或后续处理去向时记录为未知。 | 工单库存、设备交还记录、废物权属方、转移与接收凭证 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 收费与实物交付 | 核实已执行附加收费行、设备身份及客户原有且持续的所有权、准备好的兼容支撑、完成实物固定、已有本地音源和供电，以及对应的首次声音输出验收。纯设置、联网作业、主服务或拆分未经核实的组合服务及需要采用排除路线的作业判定为不合格。 | `unsd-cpc3-2025`, `best-buy-soundbar-addon`, `just-push-play-install-sheet`, `tvright-soundbar-install` |
| `validate_reference` | 正的分母及匹配工单群 | 要求有一项 1 item 服务参考流，且工单群中至少有一个合格的已验收安装。核对数量、实测资源、唯一标识和日期，核实重试、已结案失败和未结案资源按记录的工单群归属处理。 | `ghg-product-standard-2011` |
| `validate_allocation` | 共享活动及现场用电 | 核实作业与路线记录、仪表时段、因果权重及实测资源池平衡。核实专用和共享归属未超过实测总量，同一供应来源的燃料、电力或分包服务只计一次。 | `ghg-product-standard-2011`, `ipcc-mobile-combustion-2006` |
| `validate_custody` | 物料与实际去向 | 按设备标识核对接收至交还或实际处置，核对新增物料及各类废弃物料。适用但尚未核实的去向、计量覆盖或交换身份标为未解决。 | `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |
| `validate_dispatch_and_gate_measurements` | 附加安装的实际出行、燃料和直接释放 | 将覆盖的排放源及时段与实际行程、适用车辆类别和因子条件核对。核实燃料供应、实际燃烧与有据损失、碳来源、相容质量口径及供应方覆盖重叠情况。披露可能发生但缺量的排放。 用实际回音壁工单及同趟其他受益作业记录核对新增或共享行程份额。实测核验电量仅归属于有时间记录的原设备核验。把实见安装件、工具工况及交接包装决策纳入匹配工单。综合收费或设备标称值不能推定排放和物料损失。 | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur; just-push-play-install-sheet |
| `validate_disclosure` | 局限性 | 按实际有覆盖的服务商、工单群和交换披露完整性。说明未确认的身份或数量、代理服务商数据和共享路线不确定性。作为可比的窄范围安装清单使用前，须通过所列核查和研究专项审查。 | `ghg-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 经资格核证后可作为可比附加安装路线的二手数据集（secondary_dataset） |
| downstream_use | 在住宅条形音箱生命周期或相容的服务研究中关联一次。此前设备制造、主作业及后续使用分属各自适用的清单。 |
| allowed_use | 服务范围、合格设备和准备就绪的地点匹配，地区和时段相符，边界相当，且具作业、保管和覆盖证据 |
| excluded_use | 用作所有其他货物安装、广义家庭影院、联网安装、设备制造、使用用电、维修、建筑施工或安全及声学认证的代理 |
| required_metadata | 参考量及全部限定信息、实际执行方及供应商覆盖、范围与签收结案、分配方法、设备保管、实测验证和出车证据、物料和废物去向 |
| required_quality_disclosure | 原始单位及计量分辨率、工单群结案状态、共享路线不确定性、未知交换身份或数量、覆盖与来源适用范围 |
| update_trigger | 收费范围、设备及所有权准入、支撑准备或检查边界、服务及供应商路线、车辆供能、分配基准或物料废物去向改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司 CPC 第 3.0 版解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 472–473 页 | 非建筑安装、通信和录制设备的独立实例及家庭影院和家用电子设备归入其他货物安装子类的依据 |
| best-buy-soundbar-addon | extension_guidance | [Best Buy Geek Squad 条形音箱附加设置与安装，SKU 1277646](https://www.bestbuy.com/product/add-on-soundbar-setup-mounting/JCQ6SGTTLQ) | 保留的服务目录条目标识独立的实物条形音箱安装附加服务。 |
| best-buy-addon-booking | extension_guidance | [Best Buy 电视和家庭影院服务价格](https://www.bestbuy.com/site/tv-home-theater-services/tv-home-theater-service-pricing/pcmcat1757013463338.c?id=pcmcat1757013463338)，附加服务说明 | 附加收费适用的伴随服务预订条件及与其他音频和电视服务的区分 |
| best-buy-soundbar-bundle | extension_guidance | [Best Buy Geek Squad 条形音箱设置与安装，SKU 6433395](https://www.bestbuy.com/product/soundbar-setup-mounting/JCQ6HRTYLJ/sku/6433395)，服务内容 | 范围较广的上门服务包含实物固定、接入现有设备、演示及移走包装，以及需要拆分的活动。 |
| just-push-play-install-sheet | extension_guidance | [Just Push Play 电视安装尺寸与费用表](https://www.justpushplay.us/wp-content/uploads/Just-Push-Play-TV-Installation-Cost-Sheet-2024-Final.pdf)，第 4 页附加服务 | 独立服务商单列客户自备支架的条形音箱安装，与增设电源插座分开收费 |
| tvright-soundbar-install | extension_guidance | [TVRight 条形音箱安装](https://www.tvrightusa.com/soundbar-installation)，服务范围与已有电视的实例 | 独立服务商提供带测试的住宅条形音箱安装，包括在已安装电视的位置施工 |
| ghg-product-standard-2011 | standard | [温室气体核算体系《产品生命周期核算与报告标准》](https://ghgprotocol.org/product-standard)，2011 年版，第 7–9 章 | 边界及一手数据依据、完整性和不确定性记录、过程细分及物理分配原则 |
| ipcc-mobile-combustion-2006 | method_factor | [《2006 年 IPCC 国家温室气体清单指南》，第 2 卷第 3 章](https://www.ipcc-nggip.iges.or.jp/public/2006gl/vol2.html)，移动源燃烧 | 实际燃料使用量及移动源直接燃烧排放的基准选择 |
| epa-mobile-combustion-2023 | method_factor | [美国 EPA，移动燃烧源直接排放，2023 年 12 月，第 1–4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 燃料核对，区分化石源与生物源 CO2，并按实际车辆分别估算 CH4 和 N2O。 |
| epa-moves6-road | method_factor | [美国 EPA，MOVES6 概述，第 1.1 节及第 3.1–3.4 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 将道路排放与实际车辆及工况匹配，区分行驶、启动、怠速和非尾气磨损。 |
| epa-road-fuel-sulfur | method_factor | [美国 EPA，MOVES3 道路车辆燃油对尾气的影响，第 9 节（MOVES6 沿用）](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | 适用道路车辆的燃油含硫量、气态二氧化硫和颗粒态硫酸盐平衡。 |
