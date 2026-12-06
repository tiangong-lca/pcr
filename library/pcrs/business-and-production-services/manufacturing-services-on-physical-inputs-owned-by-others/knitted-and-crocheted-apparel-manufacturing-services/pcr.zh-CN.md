---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-apparel-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 美利奴羊毛 V 领套衫全成形针织来料加工服务

## 1. 范围与适用性

本 PCR 适用于一座工厂的收费加工订单。工厂使用客户所有的 100% 美利奴羊毛纱线，加工一种声明款式的非防护型长袖 V 领套衫。工厂将前身、后身和袖片直接织成所需形状，经缝盘拼接、蒸汽整烫及状态调节后，按照客户批准的实物样衣和尺码规格检验。声明的整烫路线采用厂内电蒸汽发生器。纱线和成衣始终归客户所有。合格成衣首次经工厂授权放行并拟归还同一所有者时，服务结束。参考产品为收费的加工服务，纱线和成衣跨厂门的实物交接另行记录。

Glenmuir 的 g.WILKIE V 领套衫是有公开资料的服装形制和羊毛成分实例。Woolmark 记录了全成形针织与缝盘线迹。Linknit 记录了客户供纱、单收加工费的业务，China Knits 记录了成形衣片针织和缝盘，Lin Sweater 记录了美利奴羊毛服装订单的蒸汽整烫。这些来源分别支持工艺要素。每项研究均以订单和现场记录确认这些要素的实际组合、持续所有权、实际尺码范围和验收条件。

CPC 3.0 第 88 部的所有权及收费规定，以及 88223 子类的针织服装类别，支持将本服务映射为其中较窄的范围。针织或钩编卷装面料制造（88214）、以现有机织布料裁剪并加工成衣（88221）及单独委托的纺织整理（88213）分别归类。排除纺纱和染纱、成匹布、其他款式、无缝整件编织、钩编、成衣水洗和化学整理、自营销售套衫、出厂运输、使用及护理。整烫作为委托加工中的一道工序纳入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-apparel-manufacturing-services |
| classification_refs | CPC 3.0 88223，针织和钩编服装制造服务，较窄的服务范围 |
| covered_products | 使用客户所有的 100% 美利奴羊毛纱线，对一种声明款式的非防护型长袖 V 领套衫进行收费的全成形衣片针织、缝盘拼接及蒸汽整烫 |
| excluded_products | 自营销售套衫、钩编与无缝服装、卷装布料、以机织布裁缝成衣、独立整理和其他服装款式 |
| representative_product | 对一种声明款式和尺码、具有缝盘拼接线迹且通过验收的长袖美利奴羊毛 V 领套衫提供的加工服务 |
| production_route | 接收已识别的纱线、按程序横机织成衣片、缝盘拼接及剪线、使用厂内电制蒸汽整烫、调节状态、检验及工厂放行 |
| market_state | 在工厂关口验收的加工服务。套衫仍属客户资产，等待或正在办理实物保管交接。 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 根据单独收费的订单，将客户所有的 100% 美利奴纱线加工成全成形针织、缝盘拼接并经蒸汽整烫的长袖 V 领套衫。 |
| How much | 1 项已完成的加工服务，以一件合格套衫首次获授权验收放行为计量依据。 |
| How well | 满足已批准的实物样衣和订单最新尺码规格，以及规定的测量和状态调节方法、尺寸公差、缝盘完整性、外观及疵点验收要求。以成衣实际获授权的处置结果为准。 |
| How long or cycle | 每件符合条件的套衫完成一个工厂加工及验收周期，包括首次验收放行前可归属的工作。 |
| reference_flow_link | `pullover_service` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 美利奴羊毛长袖 V 领套衫全成形针织来料加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 客户与加工费单列的凭证、纱线和套衫所有权、工厂和批组期间、声明款式和配色、获批准的样衣编号及修订版、验收尺码或尺码构成及尺码表修订版、纱线批次及成分、实际针距和衣片及缝盘组织、蒸汽整烫和状态调节路线、检验方法及公差、首次验收与保管交接凭证 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 统计去重后的首次获授权合格放行。核对订单、实物标识或互不重叠的受控批次数量、尺码及状态。抽样检验批准更大范围放行时，以实际获验收和放行的数量为准。未放行、暂缓、报废和仅供样品使用的物品分别记入对应处置。 |
| `fixed_cohort_basis` | 所有清单行 | 物品数量 | item | 先确定已核对的生产批组，再将可归属总量除以正数的首次合格放行件数 N。所有分子采用相同场址、款式、配色、尺码总体及匹配期间，并纳入归属不合格品的工作。 |
| `net_wool_basis` | 纱线、衣片、成衣及羊毛残余物 | 质量 | kg | 按有记录的共同含湿基准称净质量，扣除纱筒和交接包装，或用有实测依据的含湿修正。含辅料制品的成衣总质量与其中羊毛的质量分别记录。采用实际组分数据，披露换算和平衡的不确定性。 |
| `meter_basis` | 电力和整烫补水 | 能量与体积 | kWh 与 m3 | 将仪表时段与生产批组核对，披露校准及有依据的换算。需要时按 1 kWh = 3.6 MJ 换算。分别记录整烫补水、内部回流冷凝水及排水。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 接收可识别的客户自有生产用纱，关联单列价格的订单、所有者批准的实物样衣及订购尺码规格。 |
| starting_condition_role | 纱线在声明工厂进入保管。客户物料的背景生产负荷归入综合成衣模型。 |
| product_classification_scope | 使用客户自有实物对一种款式提供收费针织服装制造，客户持续拥有产出的服装。 |
| recursive_input_rule | 纱筒领用、已编织衣片、成衣扎包、返工及整烫用蒸汽均留在服务内部。保留批次追溯关系，避免把服务自身产出反接为前景投入。 |
| upstream_dataset_requirement | 综合成衣研究在声明的物料节点链接一次客户供给的羊毛纱线和客户辅料，采用已核对的耗用及损耗。服务清单包含可归属的加工方供应品、公用工程及受管控处理。 |
| disclosure | 报告合同及所有权、批准的成衣形制和尺码构成、厂区及仪表边界、技术和期间、首次放行及交接、残余物去向及缺口与不确定性。 |

### 边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_service_gate` | 加工费、所有权及工厂关口 | 要求加工费可单独识别，并证明收货的纱线和放行的成衣均持续归客户所有。从识别纱线收货开始，追溯到工厂授权归还同一所有者。之后的提货或交接与放行分开核对。 | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `langfield-merino-order` |
| `boundary_factory_steps` | 生产、辅助及整理 | 纳入来料检验和暂存、订单针织程序、试织样片及准备、按形针织、衣片识别、缝盘及剪线、厂内电制蒸汽整烫及状态调节、质量检查及放行，以及可归属的待机、清洁和首次放行前获得授权的返工。根据实际作业记录核实仅采用蒸汽整烫的路线。记录湿整理或独立供应环节超出范围的位置。 | `china-knits-faq`, `woolmark-worsted-finishing`, `lin-merino-pressing`, `domus-electric-steam-press` |
| `boundary_custody_once` | 物料及残余物流向 | 解决批次、所有者或场所记录不一致后再判断适用。披露采购投入、库存、返还客户的物料、废物责任和实测直接排放。保留保管记录与背景链接，综合模型中纱线、能源及下游处理分别只计一次。 | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `merino_pullover_service` | 客户供纱至全成形针织套衫放行 | required | 符合条件的收费加工、单一声明款式、场址、整烫路线及匹配放行批组 | 建模为一个前景服务，并保留收货、针织、缝盘、整烫、检验与去向的工段台账 | 首次合格放行对应的 1 项完成服务 |

### 过程：客户供纱至全成形针织套衫放行（`merino_pullover_service`）

采用实际有记录的公用工程和物料来源。其他纳入范围的辅助物料，例如实测用量的特定针织机润滑剂配方或指定洗水唛，逐项增加单一交换流，并记录其实际覆盖范围和去向。实物库存和在制品在跨越工厂关口前留在相应台账。第 8 节的独立证据台账支持数据编制，各本地交换流身份及单位链仍须逐项核验。

#### 输入

##### 产品流

###### 客户所有的 100% 美利奴羊毛针织纱（`customer_yarn`）

按批次测量收货纱线净质量，扣除纱筒和包装皮重。核对收货、上线领料、库存和可用退料，包括确认用于同一订单的缝盘用纱。

- 选定流：客户所有的 100% 美利奴羊毛针织纱
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`linknit-customer-yarn-2026`

###### 供应到厂的电网电力（`grid_electricity`）

合计针织、缝盘、制汽和整烫、检验及共用辅助环节可归属的实测电量。实际有其他供电来源时分别记录，披露技术、电压和地理范围。

- 选定流：供应到厂的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

###### 作为电蒸汽发生器补水的市政供水（`press_makeup_water`）

使用供水入口可归属的实测补水量。实际有其他进水时分别核算，内部循环水与新水分开记录。

- 选定流：作为电蒸汽发生器补水的市政供水
- 流属性/单位：体积 / m3
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`domus-electric-steam-press`

###### Stolltex T46 针床润滑油（`stolltex_t46_needle_bed_oil`）

仅在采购与领用记录确认 Stolltex T46 实际供应给相容的已装横机时计入。核对库存及退回后按供货质量归属。其他确认油品等级单独识别；机内循环或复用油不增加新供应。

- 选定流：Stolltex T46 针床润滑油
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属 kg 除以匹配的正值首次验收套衫件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`stoll-machine-lubricating`, `stoll-lubricant-product-list`

#### 输出

##### 产品流

###### 美利奴羊毛长袖 V 领套衫全成形针织来料加工服务（`pullover_service`）

仅计入首次经授权验收放行并拟归还同一所有者的成衣。

- 选定流：美利奴羊毛长袖 V 领套衫全成形针织来料加工服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-2025`

###### 归还所有者的合格全成形美利奴羊毛 V 领套衫（`accepted_pullover_transfer`）

按件计量实物交接，另记净质量用于羊毛平衡。核对授权放行与实际交接的时间差。

- 选定流：归还所有者的合格全成形美利奴羊毛 V 领套衫
- 流属性/单位：物品数量 / 件
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`glenmuir-wilkie`

###### 归还所有者的可用剩余 100% 美利奴羊毛针织纱（`unused_yarn_return`）

按原始批次称量可用退纱净质量，沿用收货测量基准。区分退还客户与退回厂内仓库。

- 选定流：归还所有者的可用剩余 100% 美利奴羊毛针织纱
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`linknit-customer-yarn-2026`

###### 退还所有者鉴定的不合格全成形美利奴羊毛 V 领套衫（`rejected_pullover_return`）

仅在有记录证明按成衣实物退回时使用。计量退回件数，另保留羊毛质量证据。这些交接排除在验收服务量之外。

- 选定流：退还所有者鉴定的不合格全成形美利奴羊毛 V 领套衫
- 流属性/单位：物品数量 / 件
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`langfield-merino-order`

##### 废物流

###### 针织或缝盘产生的弃置美利奴羊毛纱头（`yarn_tail_waste`）

分别称量废纱头、收集绒屑和针织废料。使用已记录的去向和实际交接质量。

- 选定流：针织或缝盘产生的弃置美利奴羊毛纱头
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`linknit-customer-yarn-2026`

###### 弃置的有缺陷美利奴羊毛成形衣片（`defective_panel_waste`）

称量弃置的短织或其他不合格未组装衣片。补织领纱和厂内返工仍计入原订单。可复用的拆解纱线如跨厂门交接，另行追踪。

- 选定流：弃置的有缺陷美利奴羊毛成形衣片
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`china-knits-faq`

###### 弃置的已组装美利奴羊毛 V 领套衫（`finished_reject_waste`）

成衣作为废物出厂处理时使用净质量。核实实际组成及其附带辅料，并保留件数用于去向核对。

- 选定流：弃置的已组装美利奴羊毛 V 领套衫
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`langfield-merino-order`

###### 衣片针织过程中收集的美利奴羊毛绒屑（`captured_merino_lint`）

仅用于有独立收集称量或可靠现场记录支持的绒屑。记录废物流向，避免与直接入空气量或纱头重复计量。

- 选定流：衣片针织过程中收集的美利奴羊毛绒屑
- 流属性/单位：质量 / kg
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

###### 电蒸汽发生器排污废水（`press_blowdown`）

核算实际存在的独立排污水量。记录实测量及处理去向，厂内回流冷凝水另记。

- 选定流：电蒸汽发生器排污废水
- 流属性/单位：体积 / m3
- 数量规则：归属该生产群组的实物量除以首次验收放行件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`domus-electric-steam-press`

###### 单独收集的废 Stolltex T46 针床润滑油（`used_stolltex_t46_oil`）

仅当已核实设备的废油单独收集，且有接收方记录、实际移交质量和相容废物身份时采用。与其他油品或清洁残余物合并收集时，计入一次经表征的合并废物移交。

- 选定流：单独收集的废 Stolltex T46 针床润滑油
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属 kg 除以匹配的正值首次验收套衫件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`stoll-machine-lubricating`, `stoll-lubricant-product-list`

##### 基本流

###### 电蒸汽熨烫排入空气的水蒸气（`press_water_vapour_air`）

仅在相关清单约定允许表示，且独立证据确认水蒸气到达范围内实际室外空气界面时采用。区分调湿针织品中携带的水分、内部冷凝水、捕集或移交处理的排水，以及无关环境湿度。发生器水量衡算未核平不能单独确认空气排放质量。

- 选定流：电蒸汽熨烫排入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属 kg 除以匹配的正值首次验收套衫件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`domus-electric-steam-press`, `us-doe-steam-sourcebook`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_stage_utilities` | 共用产线、电制蒸汽和场址负荷 | 拆分直接计量的作业负荷，归属订单专用准备、试织样片、运行、待机及返工。共用异质设备负荷按实测功率状态和观测到的作业持续时间归属，说明校准、核对和不确定性。仅在实测负荷可比或固定负荷有来源记录时，单以经过时间分摊。下级仪表量与上级仪表扣除下级后的余量相加，避免重叠。 | `ilcd-lca-guide-2010`, `domus-electric-steam-press` |
| `allocate_release_and_rework` | 匹配的服务作业 | 首次验收前有记录且符合条件的补织、拆接重缝、复烫及随后复检，均归入原批组。计入向该批组归属的不合格件和样品的实测负荷。每一去重的合格放行计一项服务。首次放行后另行委托的修正作为单独作业建模。 | `langfield-merino-order`, `ilcd-lca-guide-2010` |
| `allocate_owner_material` | 保管交接、共产品及去向 | 将合格成衣和可用退料作为保管交接，跨越关口本身不产生共产品分配。按记录的回收或废弃路线处理，按声明的责任只链接一次处理。观察到实际独立供给的共产品时，先按研究方法记录并论证必要的分配或边界扩展，再应用结果。 | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `knit_order_acceptance` | `merino_pullover_service` | 加工费、所有权和合格验收 | 签署订单及放行台账 | 订单、加工费及发票索引、收货和放行时的所有者、批准样衣编号及修订版、款式和配色、单独的尺码表修订版及订购尺码、实际测点和阈值、样品或单件标识、签署处置、放行和交接日期 | 核验实际批准的实物样衣及尺码表。按约定调节状态测量成衣胸宽、衣长、袖长和领口尺寸，检查接缝和外观。记录实际抽样方案或逐件检验，将决定关联到去重的合格单件或互不重叠的批次数量。 | 件及规定的成衣尺寸单位 | 每次订单批准、检验、状态变更或放行 | 从关联的来料接收及订单批准到首次放行，并核对随后交接 | 声明工厂及其检验和保管交接点 | 按实际尺码和件数核对首次合格放行，首次放行和交接分别记录。 | 订单及费用凭证、样衣批准、带日期的测量记录、放行授权和保管交接回执 |
| `merino_stock_and_panels` | `merino_pullover_service` | 纱线、部件、在制品及羊毛平衡 | 库存、纱线领用和衣片追溯台账 | 所有者、纤维成分及纱线批次、净收货量及皮重、颜色、纱支、程序针距、各衣片部位、合格成套数量、期初与期末存量、领退料质量、称量状态、样品、辅料品种和供应商 | 校准称重获取净质量，领退料标记订单，按前身、后身、袖片和其他另行缝盘接合的部件记录扎包数。将针织、缝盘和整烫进度与批准版本和尺码核对。装配辅料后，称量或取得有依据的该批次羊毛组分质量。 | kg、件、衣片及扎包数量 | 每次收货、批次或工段变化、领退料、交班或结单 | 匹配的期初和期末库存及所有可归属的放行前流转 | 厂内仓库、存放点、横机及缝盘工位和成品暂存区 | 按批次核对库存及处置，净领用与厂门实物收发分开。 | 纱线规格、原料批次标签、校准、皮重和状态调节凭证、扎包记录及磅单 |
| `knit_stage_resources` | `merino_pullover_service` | 各工段电力及整烫投入 | 仪表、设备和后整作业时长台账 | 场址及供应识别、上级及下级计量线路编号、读数和时间戳、负荷状态和运行时间、准备、缝盘方式、待机、实际蒸汽整烫和状态调节作业、供水入口和内回流冷凝水、返工和辅助记录 记录电蒸汽发生器与熨烫设备编号、新水供应、供回水期初及期末存量、实测冷凝水回收与使用、排污接收方及实测量、具备证据的衣物水分影响及匹配时段的实际室外空气核算。 | 在可计量处按生产及辅助工段计量归属电量，并计量整烫用水。根据实测负荷及观测作业时段验证共用负荷。核验实际厂内电制蒸汽以及适用的抽吸和整烫配置。对齐各级仪表时间并记录未覆盖负荷。 | kWh、m3 和运行小时 | 每个计量区间、准备、生产工段、整烫批次和状态变化 | 同一放行批组涉及的全部期间，从最早准备和样片试织至验收 | 厂内设备线路、整烫机及蒸汽发生器、进水口和可归属的共用设备 | 按供应来源和实测工段合计互不重叠的贡献，与上级仪表总量核对，并单列待确认的覆盖范围。 | 仪表记录导出、校准、供应凭证、线路图、实际设备标识和带时间的作业记录 |
| `knit_lubrication` | `merino_pullover_service` | 横机润滑油及维护去向 | 设备、库存、领用和处置记录 | 设备及受益工单编号、油品等级或料号、领退记录、两端点油箱与库存量、集中或手工供油证据、实际使用及回收、维护时点、废物数量和去向 | 将等级和机器实际相容性与场址记录相匹配。将归属的净领用与设备维护及互不重叠的实测残余、库存和退回核对。 | 供货状态 kg 及移交状态 kg，保留原始单位 | 每次领用、维护或移交及库存结算 | 实际工单归集批次和匹配的设备维护时段 | 声明的针织设备及经核实的废油接收方 | 优先采用专用证据。共用消耗按已核实工况归属；实测废物接收量不可在库存和使用中重复计量。 | 供应商等级和机器文件、已核实计量及废物接收凭证 |
| `knit_defects_and_fate` | `merino_pullover_service` | 疵点、返工和残余物处置 | 处置、返工及交接台账 | 原所有者、批次、单件或扎包标识、疵点及工段、暂缓或修复授权、替换用毛纱及能源、复检、放行状态、残余物净质量、调节状态、排水收集点及转移记录 | 按实际发生情况追踪每项疵点的补织、再次缝盘、复烫、退回、留样或丢弃。分类记录不合格衣片、纱头、收集绒屑及已组装不合格品。核验实际废水排放、处理或其他观测到的排放并保留接收方记录。 | 按去向记录件、kg 和 m3 | 每次疵点、修正、转移、排放或后续处置 | 同一生产批组及有记录的暂缓品与处置结案 | 工厂生产及整烫边界、所有者交接及有记录的废物接收点 | 分别核对件数和羊毛质量，每项实物量只归入一种处置，已计放行避免重复计数。 | 工单、首次及再次检验记录、经校准的称量、退回授权以及废物或处理回执 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `first_accepted_release` | 服务完成量 | 对实际首次获授权合格放行的不重叠数量求和得 N。核对拆分至多个事件的批次、放行撤销及返工。抽检判定准许接收的合格件仅在实际放行时计数，与独立的实物保管交接数量核对。 | 款式及尺码、批准准则、去重单件或受控批次数量、授权、交接及修订历史 | N，合格且首次放行的服务项数 | `unsd-cpc-3-2025`, `langfield-merino-order` |
| `wool_balance` | 客户所有的羊毛质量 | 将期初原料羊毛库存及在制品含毛量加净收货量，与期末库存和在制品含毛量加可用退料、各种出场成衣去向所含羊毛及已称残余物核对。样品实际处置前列作库存，内部衣片流转不得重复计入。按相同状态调节或有据的含湿修正基准记录带符号的质量差。 | 可比的期初及期末质量、批次收退料、实际或有依据的羊毛组分、残余物、皮重及状态调节证据 | 批组分配至各实物去向的净羊毛质量及未解释的平衡差 | `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |
| `stage_utility_reconciliation` | 电力与整烫补水 | 优先归属专用仪表的各实测时段。共用变负荷采用相应实测运行或待机功率乘实际归属时长，将各份额与上级表核对。每个实际供应来源保留一个总量，记录补水、任何排放及内部水回路。 | 工段读数或校准后的功率观察、作业时段、上级仪表、实际厂内蒸汽和用水记录 | 经核对的分工段及供应来源的电力和补水实测值或估计值，及覆盖缺口 | `domus-electric-steam-press`, `ilcd-lca-guide-2010` |
| `reconcile_knitting_lubricant` | 针床补充新油及有证据的废物交接 | 采用经核实的独立油品等级及实测到货或已核对实际领用。核对采购供应时扣除未用供应商退回和可用库存净增加；内部充注和转移保留在对账台账。将新增量和期初机器充注量与期末充注、已观察留存、回收和实际收集废物核对。共用量按相关受益工单的有据工况归属。废油单独收集时采用独立移交净量，并明确记录其他有据去向和尚未解决的损失。匹配后对原始量归一化一次。 | knit_lubrication、knit_stage_resources 和 knit_defects_and_fate | 归一化前可归属的新产品 kg 及独立核实的单独废油移交 kg | `stoll-machine-lubricating`, `stoll-lubricant-product-list` |
| `reconcile_electric_press_water` | 电蒸汽熨烫用水和独立空气释放 | 将实测补给新水及发生器与回水回路的期初、期末存量按一致质量单位核对，必要时采用有记录的密度。蒸汽和回收冷凝水作为内部流，货品吸收或含水变化按有据数量单列，实际排污按其接收方记录。纳入室外水蒸气时，须使用相容的出口实测或源点模型，例如将同期进出口含水浓度与各自相容实测气体体积相乘积分，并溯源到实际熨烫作业增量。归属结果排除无关湿度和整个源重复计量部分。披露尚未解释的差额，然后按原规则归一化一次。 | knit_stage_resources、knit_defects_and_fate、已记录用水和排口证据 | 按声明单位分别给出可归属补给新水、实际移交水和独立证实的大气水量 | `domus-electric-steam-press`, `us-doe-steam-sourcebook` |
| `normalize_to_service` | 所有清单行 | 各项适用的批组总量除以正数 N，保留原始分子计量单位及声明边界。纳入有场址记录支持的准备、疵点及放行前返工。报告不确定性，不能用不同的尺码构成或不完整时段代替匹配批组。 | N、实测或有据的交换总量、现场覆盖、分配与处置记录 | 每参考流的交换量 | `unsd-cpc-3-2025`, `ilcd-lca-guide-2010` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_release_geometry` | 验收及可比性 | 核实已批准的样衣、尺码表及状态调节后的形制是工厂所用记录，批组采用同一路线、款式和配色。报告实际分尺码件数及观测到的尺码构成。说明实测样品如何支持放行数量的处置。 | 受控样衣、订单版本、尺码观察及检查、实际放行和保管交接记录 |
| `quality_complete_coverage` | 物料、单位检查、公用工程及去向 | 要求羊毛质量和件数实物平衡，以及按供应来源核对仪表。调查超出有记录测量不确定性的未解释差值。区分有证据表明不存在的交换与尚未测量或解决的交换。说明实际方法、未覆盖范围和时间及技术代表性。 | 校准、称量或估计不确定性、匹配仪表数据、放行计数、核对记录及去向证据 |
| `quality_no_transfer_defaults` | 证据转用 | 要求场址实测或有充分依据的投入估计及双方约定的验收准则。本 PCR 未制定可迁移的针距、成品率、尺码重量系数、功率、水量、不合格率或验收公差。 | 批准的技术资料、场址读数、称量及抽样或测试证据、来源范围及限制 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_and_style` | 适用性 | 要求加工费单列文件、纱线和成衣持续所有权、纱线成分、指定组织及现场路线和核验过的厂内仅用蒸汽整烫作业记录。在工厂放行处核对声明款式、验收尺码及实际订单质量证据。 | `unsd-cpc-3-2025`, `glenmuir-wilkie`, `china-knits-faq`, `lin-merino-pressing` |
| `validate_release_count` | 参考流与处置 | 要求唯一服务参考及首次合格放行记录支持的正数 N。将拆分数量、复检、返工合格品、留样、暂缓品及最终不合格品与各自实物处置核对，防止重复转移增加 N。 | `unsd-cpc-3-2025`, `langfield-merino-order` |
| `validate_matched_balances` | 工段与批组完整性 | 核查实际纱线收货、领用和退回、衣片追溯、匹配运行时段、工段计量边界、库存变化以及残余物或水的去向。要求实际观测排放和披露的辅助负荷分配均有证据。将超出有记录不确定性的未解释差值、缺漏或不匹配作业提交审查。 | `linknit-customer-yarn-2026`, `domus-electric-steam-press`, `ilcd-lca-guide-2010` |
| `validate_press_water_and_lubricant` | 电蒸汽用水和可归属横机润滑油 | 核实实际电加热熨烫配置及用水去向。区分回流、废物处理及独立证实的实际空气释放。核实各润滑油等级、相容设备、净领用及经核实的单独或合并废物去向。未核平的差额记录为尚未解决。 | `stoll-machine-lubricating`, `stoll-lubricant-product-list`, `domus-electric-steam-press`, `us-doe-steam-sourcebook` |
| `validate_native_and_use` | 本地证据及下游链接 | 独立于实物成衣验证支持件数的专用服务流，并核实各交换流身份和单位。说明未完成核查和有记录的排除项，包括客户物料和处理负荷进入综合成衣模型的位置。声明限于该服务配置和已核实的证据。 | `unsd-cpc-3-2025`, `unsd-cpc-pullover-goods-2025`, `ilcd-lca-guide-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 在完成适用审查和资格核验后，作为声明工厂加工服务的 `secondary_dataset` 或 `background_dataset`。 |
| downstream_use | 在匹配成衣产品研究中作为加工活动链接一次，并在单独声明的节点核算经核实的客户物料负荷，保留库存和损耗平衡。 |
| allowed_use | 有记录且可比的合同、工厂、全成形构造、实际尺码构成、蒸汽整烫、计量覆盖及验收关口。 |
| excluded_use | 自营货物供应、其他针织服装路线、把单独服务当作完整产品足迹、使用及护理，以及防护性能或耐用性声明。 |
| required_metadata | 加工费及两项所有权、款式、批准样衣及尺码修订版、场址期间及匹配批次、制造工段及电力来源、首次验收及交接、库存和去向。 |
| required_quality_disclosure | 验收完整性及分母、尺码分层、平衡、覆盖范围、代表性、实际共用负荷分配和不确定性、本地交换及单位相容性和场址特定缺口。 |
| update_trigger | 所有者或收费方式、场址、款式、纱线或尺码构成、衣片或缝盘工艺、整理及蒸汽供应、质量准则、数据时段或去向发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [联合国统计司《CPC 3.0 版解释说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF 第 473 和 476 页规定收费及所有权条件，区分针织和钩编服装制造、面料制造、其他服装制造和纺织整理。 |
| unsd-cpc-pullover-goods-2025 | official_guidance | [联合国统计司 CPC 3.0 版 2822 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/2822) | 28226 子类将套衫归入货物，支持服装实物与收费服务分别核算。 |
| linknit-customer-yarn-2026 | literature | [Linknit 客供纱线针织加工指南](https://linknit.com/blog/customer-supplied-yarn-processing-guide.html) | 供应商说明客户供纱、加工费单列、纱线领用以及质量和损耗记录。 |
| china-knits-faq | literature | [China Knits 生产及工艺常见问题](https://www.chinaknits.com/faqs/) | 记录客户供纱、商业全成形衣片和逐针缝盘，以及这些工序与无缝成衣制造的区别。 |
| langfield-merino-order | literature | [Langfield 美利奴羊毛针织加工条款](https://langfieldknit.com/en/merino-knitwear-manufacturer) | 客供美利奴羊毛纱线、生产代表性样衣、检验及发运前返工的商业实例。 |
| glenmuir-wilkie | literature | [Glenmuir g.WILKIE 美利奴羊毛 V 领套衫](https://www.glenmuir.com/catalogue/glenmuir-wilkie-lightweight-merino-wool-v-neck-golf-sweater) | 有缝盘拼缝和可选尺码的常规长袖 V 领 100% 美利奴羊毛套衫一手实例。 |
| woolmark-glenmuir-2022 | literature | [Woolmark《Beyond the Bale》，2022 年 3 月，第 11 页](https://www.woolmark.com/globalassets/_06-new-woolmark/_about/06-our-story/media/beyond-the-bale-pdfs/beyond-the-bale-march-2022.pdf) | Woolmark 说明 Glenmuir 美利奴羊毛套衫的全成形针织和手工缝盘构造。 |
| woolmark-worsted-finishing | handbook | [Woolmark 精纺产品整理方法](https://www.woolmark.com/gb/industry/product-development/wool-processing/worsted-finishing/) | 技术区分针织成衣蒸汽整理与另行进行的水洗、使用助剂和烘干。 |
| lin-merino-pressing | literature | [Lin Sweater 美利奴羊毛套衫制造说明](https://en.linsweater.com/pages/merino-wool-sweater.html) | 制造商记录美利奴羊毛针织服装订单包装前的最终蒸汽整烫。 |
| domus-electric-steam-press | literature | [Domus 带锅炉的抽吸熨烫台](https://www.domuslaundry.com/en/machinery/vacuum-ironing-board-with-boiler/) | 具有现场电蒸汽发生器、进水、蒸汽熨斗和抽吸台面的设备实例。 |
| ilcd-lca-guide-2010 | official_guidance | [欧盟委员会联合研究中心《ILCD 生命周期评价通用指南》](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 第 7.9.2 至 7.9.3 节支持拆分及共用负荷的物理归属。 |
| stoll-machine-lubricating | literature | [STOLL M1plus《导入或导出机器设置》，维护、润滑](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/10099743883.html) | 区分实际手工或集中润滑模式及按使用记录。 |
| stoll-lubricant-product-list | literature | [STOLL《补充说明：针织机清洁与润滑》，第 1.3 节第 8 页](https://nfc.stoll.com/faq/rwp-supplements_en.pdf#page=8) | 记录 Stolltex T46 及其取决于设备的适用性。供应商规格不提供代表性用量。 |
| us-doe-steam-sourcebook | official_guidance | [美国能源部《改善蒸汽系统性能》第二版，附录 B 术语表](https://www.energy.gov/sites/prod/files/2014/05/f15/steamsourcebook.pdf#page=59) | 按回水、排污和蒸发定义补水。电熨烫设备的实际用水去向采用场址证据。 |
