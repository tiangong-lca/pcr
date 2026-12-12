---
pcr_id: pcr.business-and-production-services.support-services.landscape-care-and-maintenance-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 已建成游憩绿地草坪的电池式常规修剪服务

## 1. 范围与适用性

本规则适用于按合同对公园、公共绿地及类似场地的既有地面非运动草坪进行的常规修剪。操作人员使用带碎草覆盖配置的步行操控式电池旋转割草机，将草屑均匀留在原草坪上。承包方按指定范围完成一个验收合格的修剪轮次。联合国统计司说明将市政公园和绿地的养护列入本子类。科克斯霍教区议会的招标文件说明合同可明确留茬高度、切割均匀性、漏割条带及草屑分布等要求，文件中的数值限值和访问频率为当地实例。斯蒂尔的资料记录了专业电池式割草机的碎草覆盖配置，密西沙加市则记录了市政公园运维中使用电池式割草设备的情况。这些资料分别支持服务要求和设备实践。（`unsd-cpc3`、`coxhoe-tender`、`stihl-rma765`、`mississauga-pilot`）

合同允许时，可将散落草屑归回本轮次验收的草坪。独立的打边和修边、草坪新建或翻修、灌溉、施肥或施用农药、独立清洁或垃圾捡拾、运动草坪修剪、以生态保护为目的的修剪、树木养护及其他景观服务须另定边界。需要将草屑运出场外、产出单独销售的草屑产品或使用内燃机割草机的轮次不适用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.landscape-care-and-maintenance-services |
| classification_refs | CPC 3.0 85950，较窄关系 |
| covered_products | 使用电池旋转割草机按合同常规修剪已建成的非运动游憩草坪，并将草屑原地归还 |
| excluded_products | 新建草坪和新栽植；草坪翻修；独立打边和修边；运动草坪和生态保护修剪；一般物业清洁和垃圾捡拾；独立草屑运输和处理；其他景观养护工作 |
| representative_product | 在指定合同轮次内完成修剪并验收的 1 m2 草坪，草屑归回该草坪 |
| production_route | 按需调度，使用步行操控式电池旋转割草机割草和碎草覆盖，检查并纠正，完成服务验收 |
| market_state | 已完成并向客户交付的验收合格的场地养护服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对已建成的非运动游憩草坪进行常规修剪，并将草屑在原地归还 |
| How much | 水平投影面积为 1 m2 的验收合格草坪 |
| How well | 在声明的检查时点满足合同留茬高度和允差，完成均匀修剪，无条带漏割或削露土面，草屑均匀分布于原草坪且相邻硬质表面无残留 |
| How long or cycle | 一个计划轮次，包括最终验收前实际发生的纠正工作 |
| reference_flow_link | `accepted_mowing` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已建成游憩绿地草坪的电池式常规修剪服务 |
| 参考流属性 | 面积 `93a60a56-a3c8-19da-a746-0800200c9a66` |
| 参考单位组 | 面积单位 `93a60a57-a3c8-18da-a746-0800200c9a66` |
| 参考单位 | m2 |
| 必需限定信息 | 场地和测绘草坪边界；游憩用途和草坪初始状态；轮次编号、实际日期以及距上次修剪的时间；留茬高度和允差、检查时点及完工标准；割草机、电池、充电器和碎草覆盖配置；草屑去向；验收责任方、日期、验收合格多边形和纠正记录；实际电力供应地点和报告期；适用时的调度方式和共用行程归属 |

在前景数据包中声明这些限定信息。比较结果时，应明确高度、修剪质量和轮次间隔。后续计划轮次对同一平方米草坪的验收属于另一次服务。同一轮次内的反复割草、重叠行走和纠正到访只增加负荷。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_area_basis` | 参考产品 | 面积 | m2 | A 为 `cp_accept` 中本轮次验收合格多边形并集的正值水平投影面积。排除障碍物、未修剪区域、验收不合格区域和重复覆盖范围。记录并纳入同一验收轮次内的纠正作业。 |
| `wall_energy_basis` | `charger_electricity` | 能量 | kWh | 在充电器电源侧记录交流用电量，包括充电器损耗和可归属的待机用电。将实测 Wh 除以 1000 换算成 kWh。直流放电量是共用充电时的归属依据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可进入作业、已纳入常规修剪计划的既有地面非运动游憩草坪 |
| starting_condition_role | 客户的既有场地条件，记录边界、植被状态和距上次修剪的时间 |
| product_classification_scope | 常规修剪和草屑原地归还是一项有明确边界的景观养护服务 |
| recursive_input_rule | 单独核实的、符合本规则的分包割草服务以关联产品投入记录，明确其范围和相符的服务基准。其内含负荷仅计入一次。 |
| upstream_dataset_requirement | 匹配电力供应地域、供电来源和时期，实际调度车辆及能源路径，以及割草机、电池和充电器的技术和生命周期数据。识别各供应方数据涵盖的阶段。 |
| disclosure | 披露服务记录期、面积口径、作业路线、共用负荷归属依据、草屑去向、修剪前草坪状态和证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_round` | mobilize; mow; accept | 纳入可归属的驻地和现场准备、调度、充电器供电、割草及重复作业、草屑重新分布和最终检查。纳入验收轮次所有实际纠正调度和作业，包括在不同日期发生的活动。单独记录无关作业。既有草坪的建植、先前轮次和独立的未来养护在本服务边界之外。 | `unsd-cpc3`; `coxhoe-tender`; `ghgp-product` |
| `boundary_assets` | mow | 纳入割草机、电池和充电器制造、实际部件更换及适用报废处置中可归属本服务的份额。生命周期或租赁数据已涵盖的资产、更换、充电或处置环节仅计入一次。实际发生的部件更换、废物和直接排放应分别列为有证据支持的单项交换。 | `stihl-rma765`; `ghgp-product` |
| `boundary_clippings` | mow; accept | 确认符合条件轮次的草屑全部归回原草坪。将归还作为边界内物料去向。对实际运出场地的草屑报告数量、计量基准和接收方，并在本画像之外评估该轮次。按声明的土壤、天气和时间边界评估可能具有显著影响的现场分解排放。将可归属排放与草坪基线以及相互重叠的轮次分开。 | `coxhoe-tender`; `novello-mulch` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| mobilize | 调度作业人员与设备 | conditional | 经核实与本服务有关的出行，包括纠正作业和检查的行程 | 区分专用行程与共用行程的可归属份额 | 每参考流的实际可归属车公里 |
| mow | 修剪草坪并将草屑原地归还 | required | 每个符合范围的轮次 | 为设备充电，在指定草坪割草、碎草归还并纠正 | 每参考流的交换量 |
| accept | 检查并验收已完成的轮次 | required | 每项声明的参考输出 | 确认完工质量、草屑去向和验收范围 | 1 m2 参考流 |

按实际交换使用对应清单卡。如有其他出行方式、更换部件或排放，补充具体交换及证据。用于构建车辆运行数据的燃料和排放应记入对应上游节点，该出行在前景中只计入一次。经核实未发生的交换可记为零。设备、出行和土壤影响数据缺失或未解决时，作为缺口披露。

### 过程：调度作业人员与设备（`mobilize`）

#### 输入

##### 产品流

###### 柴油轻型作业车辆运行（`diesel_van_travel`）

柴油轻型作业厢式车用于运送本轮次的承包方人员或设备时纳入。车辆类型、燃料类型、载荷、地域和已纳入阶段须与实际车辆运行清单相符。

- 选定流：柴油轻型作业厢式车运行
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：按第 8 节将本轮次可归属的柴油车辆车公里数除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghgp-product`

###### 纯电动轻型作业车辆运行（`battery_van_travel`）

纯电动轻型作业厢式车用于运送本轮次的承包方人员或设备时纳入。车辆类型、充电电力来源、载荷、地域和已纳入阶段须与实际车辆运行清单相符。

- 选定流：纯电动轻型作业厢式车运行
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：按第 8 节将本轮次可归属的纯电车辆车公里数除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghgp-product`

### 过程：修剪草坪并将草屑原地归还（`mow`）

#### 输入

##### 产品流

###### 充电器的市电输入（`charger_electricity`）

纳入为本修剪轮次供电的每台充电器实测低压市电。使用实际充电地点的电力来源。电池侧放电量用于归属电源侧交流用电。

- 选定流：低压市电
- 流属性/单位：能量 / kWh
- 数量规则：按第 8 节将本轮次可归属的实测充电器交流用电量除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_charge`
- 来源：`stihl-rma765`；`ghgp-product`

###### 割草机机体（`mower_body`）

纳入实际配置为旋转割草和碎草覆盖的割草机机体可归属本服务的份额。单独建模的电池组和充电器不在机体内重复计入。

- 选定流：步行操控式无绳旋转割草机机体
- 流属性/单位：件数 / item
- 数量规则：按第 8 节将本轮次可归属的割草机机体当量除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_mower`
- 来源：`stihl-rma765`；`ghgp-product`

###### 割草机电池组（`mower_battery`）

按本服务实际用电比例纳入各个单独建模的可充电锂离子割草机电池组。按电池组标识记录更换。

- 选定流：可充电锂离子割草机电池组
- 流属性/单位：件数 / item
- 数量规则：按第 8 节将本轮次可归属的电池组当量除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`stihl-rma765`；`ghgp-product`

###### 市电供电的电池充电器（`mower_charger`）

纳入单独建模的各台充电器的适用上游设备份额。其运行的交流电输入在 `charger_electricity` 中记录。

- 选定流：割草机锂离子电池市电充电器
- 流属性/单位：件数 / item
- 数量规则：按第 8 节将本轮次可归属的充电器当量除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_charger`
- 来源：`stihl-rma765`；`ghgp-product`

#### 输出

##### 基本流

###### 可归属的土壤氧化亚氮排放（`clipping_nitrous_oxide`）

草屑归还引起可归属排放时，按明确的 N2O 质量基准纳入排入空气的氧化亚氮。用独立证据，针对相匹配的草坪基线和有依据的观察期评估额外的净排放。当地农学试验可说明调查草屑去向的必要性，其中并无可直接使用的默认排放因子。

- 选定流：排入空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：按第 8 节将可归属的氧化亚氮排放质量证据值除以 A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_clipping_fate`
- 来源：`novello-mulch`；`ghgp-product`

### 过程：检查并验收已完成的轮次（`accept`）

#### 输出

##### 产品流

###### 验收合格的修剪服务（`accepted_mowing`）

客户或指定验收方核实面积、修剪质量及草屑去向后，记录一项已完成服务。

- 选定流：已建成游憩绿地草坪的电池式常规修剪服务
- 流属性/单位：面积 / m2
- 数量规则：1 m2
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_accept`
- 来源：`coxhoe-tender`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_travel` | mobilize | 将专用行程实测车公里直接归属本轮次。对共用巡回行程，保留包含空驶和返程的实际距离，以及所有受益方。仅在对比能够解释调度原因时，以逐一去掉受益停靠点可减少的路线距离为物理权重。固定驻地端点、其余停靠顺序、车辆约束和路径计算方法。无法拆分的同一停靠点合并处理；仅当作业相近且有证据支持相关性时，以记录的人员与设备部署分钟数细分停靠点份额。缺失或解释力不足的分配依据需要采用可追溯的替代拆分，否则披露缺口。 | `ghgp-product` |
| `allocate_charging` | charger_electricity | 电池组及其作业独占充电计量窗口时直接归属。多个任务或工具共用电池组时，将交流充电窗口核对至可比较的起止荷电状态，并以对应设备和事件实测直流放电 Wh 分配实测交流总 kWh。应覆盖所有电池组用户、充电损耗和可归属的待机用电，且总量只记录一次。未解决的充电窗口、未归属的用电和缺乏支持的份额均作为数据缺口报告。 | `stihl-rma765`; `ghgp-product` |
| `allocate_assets` | mower_body; mower_battery; mower_charger | 按设备编号拆分。以实际割草机运行小时、电池放电吞吐量和充电器有效工作时间为依据，分别除以有证据支持的同类资产全寿命总运行小时、电池全寿命放电吞吐量和充电器全寿命有效充电小时。全寿命总量应采用设备群历史记录或技术相符的供应商数据。共用充电器的工作时段以已匹配电池用电量中有证据的份额分配。更换与报废阶段各计入一次。边界等效的供应商租赁或综合供应数据可作为替代清单。 | `stihl-rma765`; `ghgp-product` |
| `allocate_clippings` | mow; accept | 验收合格的修剪服务是唯一预期产出。原地归还的草屑是交付服务的一部分，不作为可销售共产品，不计避免化肥生产或避免处理的抵扣。将另行声明的养护范围内实际测得的施肥或土壤过程区分记录。 | `coxhoe-tender`; `novello-mulch`; `ghgp-product` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_accept` | accept | 验收合格的修剪 | 合同及验收记录 | 轮次编号；多边形编号；面积；检查时点；留茬高度及完工质量；草屑去向；验收结论；纠正事件 | 将签署的服务记录或等效验收记录与实测或 GIS 水平投影多边形核对，并合并同轮次验收合格的重叠范围 | m2 | 每轮次 | 覆盖至验收及所需纠正 | 合同草坪多边形 | 每参考流 | 签署的验收记录、测量记录和范围图 |
| `cp_travel` | mobilize | 服务调度 | 车辆及调度日志 | 车辆编号和动力类型；停靠顺序；到访受益方；各段距离；驻地及返程；部署人员和设备；路线模型输入及停靠分配 | 以调度和到访日志核对 GPS 或里程表数据，保留实际路线、去除停靠点的对比路线和共用距离的分配依据 | vehicle-km | 每行程 | 轮次全期，包括纠正 | 驻地和所有相关停靠点 | 每参考流 | 匹配的车辆、行程和任务编号，已核对的实际距离 |
| `cp_charge` | mow | 充电器交流输入 | 校准电表及设备记录 | 充电地点和时间；电表和充电器编号；交流 Wh；电池组编号；起止荷电状态；直流 Wh 和设备、任务及轮次编号；待机窗口 | 读取充电器交流输入，并在纳入全部用户的闭合或已对账窗口匹配电池组遥测数据 | kWh | 每次充电和设备使用 | 与本轮次匹配的充放电窗口 | 实际充电和修剪地点 | 每参考流 | 校准电表日志、相关电池和工具记录及供电证据 |
| `cp_mower` | mow | 割草机机体份额 | 资产及运行日志 | 割草机型号和编号；配置；轮次运行小时；全寿命运行小时；已纳入部件和生命周期阶段 | 使用经核实的设备遥测或时间日志获得运行小时并核查资产寿命分母 | item | 每轮次和资产资料更新时 | 轮次作业及有证据的资产寿命 | 用于本作业的割草机设备群 | 每参考流 | 资产清单、设备使用记录和寿命证据 |
| `cp_battery` | mow | 电池组份额 | 资产及吞吐量日志 | 电池组型号和编号；轮次直流 Wh；全寿命放电 Wh；更换及生命周期阶段记录 | 将电池组遥测关联到轮次并核查各电池组技术相符的全寿命吞吐量 | item | 每次电池组使用及更换 | 轮次用电及有证据的电池组寿命 | 用于本作业的电池组 | 每参考流 | 电池组专用吞吐及寿命证据 |
| `cp_charger` | mow | 充电器份额 | 资产及充电时段日志 | 充电器型号和编号；有效工作小时；电池组编号；对应设备的放电量；全寿命有效工作小时；生命周期范围 | 将充电器工作时段关联至电池组和设备记录并确认充电器寿命分母 | item | 每次充电时段和资产资料更新时 | 匹配的充电时段及有证据的充电器寿命 | 为本轮次使用设备提供充电的充电器 | 每参考流 | 充电器日志和资产寿命证据 |
| `cp_clipping_fate` | mow | 草屑归还及土壤排放 | 现场检查和排放证据 | 草屑去向；适用时的草屑样品数量和含水基准；草坪及土壤条件；气候及时窗；现场测量或相符的场地模型；匹配的草坪基线；可归属的 N2O 质量 | 确认实际去向。采用可追溯的匹配实地观测或有文件支撑的适用场地模型评估潜在土壤排放，记录不确定性和与相邻轮次重叠的情形 | kg N2O | 每轮次及相应测量系列 | 草屑归还和有依据的分解时期 | 验收草坪及匹配的基线 | 每参考流 | 草屑检查、归属证据、观察期及重叠核查 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_area` | accepted_mowing | A 为同一轮次验收草坪多边形并集面积，单位 m2。A 必须有限且为正。将验收面积 A 除以 A 得到单位输出。 | cp_accept | 1 m2 验收合格的修剪服务 | `coxhoe-tender` |
| `calc_travel_share` | diesel_van_travel; battery_van_travel | 将直接归属的专用车辆车公里与各共用巡回行程的实测距离 D 乘以本轮次物理权重份额所得的车公里相加。停靠点 j 的份额为其权重 w_j 除以该巡回行程各合资格权重之和。w_j 是有依据的省略停靠点可减少的非负距离，单位 km。权重必须能够解释调度、总和为正，且应与巡回行程全长核对，直接归属路段不得重复计算。按 allocate_travel 拆分共用停靠点份额。分别按车辆路径将本轮次归属量除以 A。 | cp_travel; cp_accept | 各车辆路径每参考流的车公里 | `ghgp-product` |
| `calc_charge_share` | charger_electricity | 汇总直接归属的交流 kWh 和各独立共用交流计量窗口的可归属份额。共用窗口份额为其中纳入事件的实测直流放电 Wh 除以该窗口所有相关事件匹配的直流放电 Wh。分母须为正，核对储能量并划分不重叠的窗口。将归属的交流用电总量除以 A。 | cp_charge; cp_accept | 每参考流的 kWh | `ghgp-product` |
| `calc_asset_share` | mower_body; mower_battery; mower_charger | 对每项资产，将本轮次运行小时、直流放电吞吐量或归属的充电器有效工作小时除以相同单位的相应全寿命正值总量。各项资产贡献单独计算，各流汇总后除以 A。 | cp_mower; cp_battery; cp_charger; cp_accept | 每参考流的资产当量 | `stihl-rma765`; `ghgp-product` |
| `calc_soil_release` | clipping_nitrous_oxide | 采用已扣除匹配基线并按 kg N2O 表示的、有依据的可归属排放质量，除以 A。记录不确定性，不计负负荷或避免排放抵扣。 | cp_clipping_fate; cp_accept | 每参考流的 kg N2O | `novello-mulch`; `ghgp-product` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_round` | accept | 使用合同特定的验收阈值、实际测绘的范围和到访日期。保留检查不合格活动和纠正活动。 | 合同范围、注明日期的质量检查及验收合格面积记录 |
| `quality_ledger` | mobilize; mow | 各分子须有完整且不重叠的行程、电表、设备和任务记录。各共用分配应具备物理依据，并使用有限正值分母。 | 注明日期的 GPS、电表和设备日志及对账记录；生命周期文件 |
| `quality_clippings` | mow | 确认草屑原地归还，并披露土壤影响评估、时间归属、背景条件和任何数据缺口。 | 检查记录、匹配的土壤证据和不确定性记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_acceptance` | accepted_mowing | 确认草坪初始条件、电池旋转割草机的碎草覆盖方式、合同质量标准、实际验收及草屑分布。确认 A 为有限正值且未因重复作业而增大。保留纠正作业的负荷。 | `unsd-cpc3`; `coxhoe-tender`; `stihl-rma765` |
| `validate_charging_and_assets` | mow | 按工具和电池组使用情况核对共用充电窗口和电表。核查供电日期和地点、分母相容性、资产标识和供应商数据覆盖范围。实测交流用电及适用资产阶段的负荷各计入一次。 | `stihl-rma765`; `ghgp-product` |
| `validate_mobilization` | mobilize | 确认行程实际发生、方式、距离及各停靠点和任务之间的完整分配。核查返程和纠正行程。拒绝任意设定的单位面积行驶因子及无证据的路线权重。 | `ghgp-product` |
| `validate_clipping_fate` | mow; accept | 确认草屑原地归还。有草屑收集后运出场外的轮次不适用此服务画像。相关土壤影响缺少与场地相符的证据或时间分配依据时，披露缺口并暂停认定清单完整。 | `coxhoe-tender`; `novello-mulch` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 声明轮次内验收合格的每 1 m2 合同修剪服务的单位过程 |
| downstream_use | 在场地养护研究中关联实际下单的服务轮次和验收面积 |
| allowed_use | 场地、技术、质量、时间安排和草屑去向符合声明画像的服务 |
| excluded_use | 未按轮次记录的全年草坪管理、新栽植、运动草坪、物业清洁、草屑收运和场外处理以及通用电力或行驶因子 |
| required_metadata | 参考流限定信息、前景记录及归属规则、场地和充电地域、设备和出行数据集边界以及验收证据 |
| required_quality_disclosure | 共用充电和出行覆盖情况、寿命分母、草屑评估、遗漏及其他不确定性 |
| update_trigger | 修剪规格、轮次模式、设备或电力供应、出行模式、草屑去向或质量证据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3 | official_guidance | [联合国统计司，《产品总分类第 3.0 版说明》，2025 年 6 月 30 日，第 460 页子类 85950](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 对公园和市政绿地的景观养护和维护服务进行分类。 |
| coxhoe-tender | official_guidance | [科克斯霍教区议会，《2026–2029 年场地养护合同一般工程规范》，2026 年 1 月，第 3.4 至 3.10 节](https://coxhoeparishcouncil.gov.uk/wp-content/uploads/2026/01/2.-Coxhoe-Parish-Council-Grounds-Maintenance-Tender-Part-2-Gen-Spec-of-Works.pdf) | 留茬高度、完工质量、检查和不同草屑去向的合同实例。 |
| stihl-rma765 | handbook | [斯蒂尔，RMA 765 V 无绳割草机](https://www.stihl.co.uk/en/p/lawn-mowers-rma-765-allpro-system-107817) | 专业步行操控式电池割草机及可选碎草覆盖配置。 |
| mississauga-pilot | official_guidance | [密西沙加市，电动割草工具试点，2021 年 6 月 18 日](https://www.mississauga.ca/city-of-mississauga-news/news/mississauga-introduces-electric-grass-cutting-tools-pilot-to-trim-carbon-emissions/) | 市政公园使用电池割草设备的实例，包括手推割草机。 |
| ghgp-product | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 6 至 9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 服务功能基准、生命周期边界、数据质量和按物理关系分配。具体调度权重属于本 PCR 的方法。 |
| novello-mulch | literature | [Novello 等，《不同氮肥水平下多年生黑麦草与草地早熟禾混合草坪对碎草覆盖型割草机的响应》，2025 年](https://doi.org/10.1111/gfs.70002) | 草屑原地归还及农学效果依赖场地条件的第一手田间证据。不提供本 PCR 可直接采用的土壤排放因子。 |
