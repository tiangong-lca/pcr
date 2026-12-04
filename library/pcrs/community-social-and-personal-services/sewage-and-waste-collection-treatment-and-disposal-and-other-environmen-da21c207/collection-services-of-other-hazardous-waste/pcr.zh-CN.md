---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 市政委托的居民含溶剂危险废漆收集服务

## 1. 范围与适用性

本 PCR 适用于可单独识别的市政委托预约上门收集服务。收集对象为单一声明类别的含溶剂危险废漆，须事先依法完成分类，由居民家庭产生，并有记录表明装在项目认可的闭合容器内。服务完成以获准接收该类废漆的首个设施核实接管并实测净质量为准。依据委托或服务清单、预约和居民来源、既有适用分类、上门收集及接收记录判定资格。市政机构委托服务，居民交出废物，收集方收取时接管，接收方验收时接管。适用时依据实际协议和记录确定所有权或法律责任。服务可向居民收费或免费。仅凭住宅地址无法确认废物来自居民家庭。

CPC 3.0 子类 94219 涵盖专门收集非工业地点产生且受监管的危险废物的服务。本 PCR 的范围更窄，仅涉及居民来源、市政委托预约上门收集、单一已分类废漆和有证据的首个验收点。伦敦金融城提供居民化学品预约收集服务，涵盖溶剂型废漆。布罗姆利区明确由伦敦金融城代为提供服务。格林尼治区公开登记表记录了与伦敦金融城签订的 2020 至 2025 年危险废物收集和处置合同，其中包括废漆。美国尤尼弗瑟尔市合同第 4.10 节独立佐证，可在较广的市政项目中单独识别受委托的居民危险废物上门收集服务。这些资料支持服务路径和机构角色，实际清单以场址记录为准（`unsd-cpc3-notes-2025`、`city-london-hhw`、`city-london-chemical-sheet`、`bromley-hhw`、`greenwich-hhw-contract`、`universal-city-hhw-contract`）。

排除工作场所和工业来源（工业危险废物收集为 94212）、医疗与生物危险废物收集（94211）、普通居民混合垃圾（94231）、已列为非危险的废漆（含非危险水性废漆）、其他废物类别和单独自行投放。废物预处理、归集、贮存和独立转运站（94311），以及后续运输、处理、回收和处置，应在本收集单元之外建模。本 PCR 用于对已依据适用规则分类的废物开展追溯性环境核算（`unsd-cpc3-notes-2025`、`ea-wm3`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste |
| classification_refs | CPC 3.0 94219，较窄范围（narrower） |
| covered_products | 市政委托上门收集单一已依法分类的居民含溶剂危险废漆，直至首个获授权接收点验收 |
| excluded_products | 工作场所、工业和临床废物、其他类别、普通垃圾、单独投放和转运服务，以及后续处理、回收和处置 |
| representative_product | 市政委托的居民含溶剂危险废漆收集服务 |
| production_route | 记录预约上门收集和收集方接管、可归因收集活动、首个获授权接收点称重验收及收集方收尾 |
| market_state | 以验收废漆净质量计量的已完成收集服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 受委托从住宅上门收集单一声明类别的含溶剂危险废漆，直至首个获授权接收点验收 |
| How much | 验收的接收态废漆净质量 1 kg，扣除容器和承运设备 |
| How well | 获授权接收方凭带日期的记录，核实接管及类别对应的称重记录，并唯一关联居民来源的收集事件 |
| How long or cycle | 声明纳入预约尝试的期间，并跟踪至接管去向明确和可归因收集活动结束 |
| reference_flow_link | completed_collection |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 市政委托的居民含溶剂危险废漆收集服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 市政机构及委托范围；居民来源及预约核算批次；适用的既有危险废物分类及单一废漆类别；认可的闭合容器类别及皮重基准；获授权首个接收方及接收判据；车队和场址活动；线路归属及异常闭合；称重不确定性 |

以 kg 量化已交付的收集服务。使用同一验收证据，将废漆实际接管作为实物废物流记录。分别报告服务及实物废物的数量，勿将两者相加。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `received_net_mass` | 参考产品和验收废漆 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用接收方核验的实测废漆净质量，或用实测毛重扣除经核验的匹配皮重。保留衡器核验、分辨率及不确定性。部分验收时仅计入有独立称重及身份记录的验收部分。 |
| `tare_and_conversion` | 接管和验收质量记录 | 质量 | kg | 在扣减和汇总前换算为 kg。保留原单位及声明的皮重基准，依据同配置的实际称重或与实际称量容器及设备相匹配的可追溯皮重记录。排除无关类别。容积、密度、预约估计或混合批次总重均无法确立合格净质量。 |
| `energy_and_factors` | 车队及场址资源记录 | 体积或能量 | L 或 kWh | 保留实际燃料牌号及原始单位，电量以 kWh 记录。如提供方数据或因子要求使用质量基准，采用有记录的换算和实际适用的燃料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 单一已分类的居民含溶剂危险废漆，容器已闭合且有项目认可记录 |
| starting_condition_role | 实物废物在收集方有记录地接管时进入。可归因活动从预约尝试开始，可能没有实物输入。油漆生产、居民使用及废物产生在本收集前景上游。 |
| product_classification_scope | 市政委托居民上门收集及相关收集方活动，直至首个有证据的获授权接收方接管 |
| recursive_input_rule | 重试、改派和冲销继续使用原收集和批次编号。先核对，再对每份实物计数一次。 |
| upstream_dataset_requirement | 按实际牌号或区域、时期及原生单位匹配能源供应方。分开核算能源供应与直接排放。声明收集设备和其他投入的覆盖范围。 |
| disclosure | 报告市政机构或服务区域、核算批次、车队、资源和接收覆盖、接管和有记录的所有权、分配驱动因素、异常和缺项。发布汇总活动及已匿名化或汇总的标识。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `collector_boundary` | 纳入可归因的派工、车场活动、收集前和各服务点之间的车程和能源、首段交付及收集方交接活动，以及可归因空程或收尾。纳入漏收、拒绝及重试所耗活动。接收方只提供交接证据，其预处理、归集、贮存、处理和后续运输均在本单元外。 | `unsd-cpc3-notes-2025`；`city-london-hhw`；`eu-ilcd-general-lca-2010` |
| `first_custody_gate` | 仅当实际获授权接收方核实同一批次或独立称重验收部分的接管和正值类别净质量时，才计入首笔有日期的验收。根据适用要求使用相应记录，特定法定单据不适用时可用等效服务及验收记录。多功能设施须区分首个验收边界和后续作业。 | `unsd-cpc3-notes-2025`；`ea-duty-of-care`；`ea-consignee-return` |
| `exceptions_and_outlets` | 保留漏收、上门拒收、全部及部分拒收、验收作废、重试、退回、结转和损失记录。追溯每份实物的实际来源、责任和结果并计入实际活动。未有证据的去向保持待核实，并区分验收、独立最终交接、继续接管和有记录损失。 | `ea-duty-of-care`；`ea-consignee-return`；`eu-ilcd-general-lca-2010` |
| `vehicle_and_container_accounting` | 仅纳入有记录且可归属的车辆工况和供方资源，覆盖预约服务首次尝试至既有首次有权验收与归属收尾。实际外购运力或匹配前景燃料、充电及直接排放仅核算一次。追踪已有同批移交或独立验收的实际包装并保留既有关闭接管证据。独立接收方或包装记录不会将后续准备、处理或外运引入收集边界。 | `eu-ilcd-general-lca-2010`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`；`city-london-chemical-sheet`; `ea-packaging-waste`; `ea-consignee-return` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| collection | 市政委托居民上门收集及首个接收点交接 | required | 对合格废漆类别提供居民预约上门服务，且实际验收有记录 | foreground | completed_collection |

### 过程：市政委托居民上门收集及首个接收点交接（`collection`）

#### 输入

##### 产品流

###### 车用柴油（`collection_diesel`）

采用供给可归属真实燃烧与独立证实非燃烧损失的上游柴油，各计一次。分开未用库存、退回燃料、其他工况及供应方已含的匹配数量。其他实际燃料品级单列。

- 选定流：车用柴油
- 流属性/单位：体积 / L
- 数量规则：可归因的仅上游供应车用柴油升数 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`eu-ilcd-general-lca-2010`；`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 外购电网电力（`grid_electricity`）

有计量记录时纳入车辆充电或收集方车场的用电。重叠表计记录核对为单一供应量。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归因外购电网电力量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca-2010`

###### 合格柴油车辆尾气后处理用尿素水溶液（`diesel_aftertreatment_urea_solution`）

仅在经核实的车辆实际为声明的收集活动使用后处理试剂时采用。核实品级及浓度，并核对供应、实际用量、留存、退回及有记录未转化试剂。将实际试剂供应与用于确定直接二氧化碳的实际消耗质量分开。单列供应或排放前核对外购车辆服务覆盖。

- 选定流：尾气后处理用已核实品级尿素水溶液
- 流属性/单位：质量 / kg
- 数量规则：归属的独立供应尿素溶液千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`ipcc-mobile-urea-2006`；`uk-naei-road-emissions-2024`

##### 废物流

###### 收集方接管的废漆（`paint_picked_up`）

使用对应的上门净质量，或由有独立证据的接管结果重建并留存依据。容器质量单独记录。

- 选定流：上门收取的所声明类别居民含溶剂危险废漆
- 流属性/单位：质量 / kg
- 数量规则：收集方首次接管的废漆净质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`city-london-hhw`；`ea-duty-of-care`

#### 输出

##### 产品流

###### 完成的收集服务（`completed_collection`）

逐份核实接收验收、接管和验收净质量。

- 选定流：市政委托的居民含溶剂危险废漆收集服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`greenwich-hhw-contract`；`ea-consignee-return`

##### 废物流

###### 首次验收实际交接的废漆（`paint_received`）

记录实际废漆交接。容器质量保留在单独台账中，适用时按识别的实际容器类型和去向分别记录物质交换。

- 选定流：首个接收方验收的所声明类别居民含溶剂危险废漆
- 流属性/单位：质量 / kg
- 数量规则：验收废漆净质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-duty-of-care`；`ea-consignee-return`

###### 经独立出口交接的拒收废漆（`paint_reject_outlet`）

仅用于收集方已接管、且后来经过有独立记录的出口转交的废漆。仍在接管中的废漆为结转。上门拒收属于活动事件，无实物输入或输出。

- 选定流：经独立拒收出口交接的所声明类别居民含溶剂危险废漆
- 流属性/单位：质量 / kg
- 数量规则：有独立拒收出口记录的废漆净质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-duty-of-care`；`ea-consignee-return`

###### 单独移交的废漆污染金属包装（`separately_managed_contaminated_metal_containers`）

仅用于已经记录且可归属本服务的独立废漆污染金属包装废物流转。要求既有记录核实实际材质、状态、接收分类、独立实测数量及实际验收。不得将封闭废漆批次扣除的皮重当作单列包装移交。随关闭容器共同移交时，在台账保留计量基准及共同交接证据。混合实物批次仅能统计一次。核算不要求开启、准备或拆分容器。

- 选定流：单独移交的废漆污染危险金属包装
- 流属性/单位：质量 / kg
- 数量规则：归属的独立验收净包装千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_net`
- 来源：`city-london-chemical-sheet`；`ea-packaging-waste`；`ea-consignee-return`

##### 基本流

###### 化石源二氧化碳排入空气（`fossil_co2`）

采用实际源项专用道路尾气测量，或在实际活动量上采用相容车辆与工况因子。燃料型二氧化碳估算仅用实际净燃烧量和有记录的燃料碳来源。单列试剂贡献并核对供应方覆盖。

- 选定流：化石源二氧化碳排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归因的化石源二氧化碳直接排放量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-ghg-conversion-method`；`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 燃烧产生的甲烷排入空气（`combustion_ch4`）

实际存在燃烧时，采用对应成分直接测量或适用于实际车辆及工况的排放因子。

- 选定流：燃烧产生的甲烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归因的燃烧产生的甲烷直接排放量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-ghg-conversion-method`；`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 氧化亚氮排入空气（`combustion_n2o`）

实际存在燃烧时，采用对应成分直接测量或适用于实际车辆及工况的排放因子。

- 选定流：氧化亚氮排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归因的氧化亚氮直接排放量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-ghg-conversion-method`；`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

适用时，在数据集中逐项纳入实际观察到的其他物质投入、容器交换、辅助废物流和释放。对异常事件保留有证据的实际量、成分、环境介质和去向。有记录的实物残余物交接属于废物流。分别披露未知的流或数量和经证据证实未发生的流。缺少有代表性的场址范围，不能默认燃料强度、废漆损失、线路收率或直接排放。

###### 收集车辆尾气排放的生物源二氧化碳（`road_diesel_biogenic_co2`）

仅用于有证据的生物源尾气部分。核实实际燃料混合比例及生物源碳基准。采用互不重叠的碳量，将化石源与生物源部分同一总二氧化碳量核对。 仅纳入链接服务方尚未覆盖的实际合格道路工况。

- 选定流：收集车辆尾气排向空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气生物源二氧化碳千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 收集车辆尾气排放的一氧化碳（`road_diesel_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。 仅纳入链接服务方尚未覆盖的实际合格道路工况。

- 选定流：收集车辆尾气排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-light-road-2026`

###### 收集车辆尾气排放的以二氧化氮计的氮氧化物（`road_diesel_nox`）

仅用于采用有记录的二氧化氮当量质量、已核实相容原生身份且涵盖物种明确的合计结果。合计量不得代替二氧化氮或一氧化氮分子。对同一源项区间若采用有独立证据的单列物种，覆盖重叠部分仅采用一个表征。 仅纳入链接服务方尚未覆盖的实际合格道路工况。

- 选定流：收集车辆尾气排向空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气以二氧化氮计的氮氧化物千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-light-road-2026`；`epa-road-nox-basis`

###### 收集车辆尾气排放的二氧化硫（`road_diesel_so2`）

采用匹配的气态二氧化硫实测，或使用实际油品硫含量、实际燃烧量及进入排放二氧化硫份额的相容方法。区分颗粒硫酸盐及其他硫去向。燃料硫限值或实测总硫本身不足以确定二氧化硫质量。 仅纳入链接服务方尚未覆盖的实际合格道路工况。

- 选定流：收集车辆尾气排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-light-road-2026`；`epa-road-fuel-sulfur`

###### 收集车辆尾气排放的粒径不大于 2.5 微米的尾气颗粒物（`road_diesel_pm25`）

仅采用相容的源项专项尾气空气动力学 PM2.5 结果，并记录可过滤或可凝结覆盖。适用时分开制动磨损、轮胎磨损、其他道路扬尘及粒径范围。重叠粒级或组分不得相加。 仅纳入链接服务方尚未覆盖的实际合格道路工况。

- 选定流：收集车辆尾气排向空气的粒径不大于 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气粒径不大于 2.5 微米的尾气颗粒物千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-light-road-2026`；`defra-eft-v15`

###### 收集道路车辆尾气排放的氨（`road_diesel_nh3`）

用于实际道路发动机和尾气控制使氨排出的实测或相匹配的经核实排放量，相关时包括有记录的选择性催化还原装置氨逃逸。单凭尿素溶液采购或用量不能确定氨排放量。废物保管及下游释放与此尾气交换分开。

- 选定流：收集车辆尾气排向空气的氨
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氨千克数除以Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 尾气后处理中消耗尿素溶液产生的二氧化碳（`urea_reagent_co2_air`）

仅用于实际运行的尿素尾气后处理产生的试剂来源二氧化碳。记录该装置消耗的溶液质量和有凭据的尿素质量分数，或使用独立证实的试剂专项排放。与燃料碳燃烧及上游溶液制造分开。尾气合计实测值不得与其自身的估算试剂组分叠加。原生绑定需记录已核实的试剂碳来源；未知时保留未定流身份。

- 选定流：尿素尾气后处理排向空气的二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的试剂来源二氧化碳千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_exhaust`
- 来源：`ipcc-mobile-urea-2006`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `recorded_route_share` | 专属活动直接归属，包括失败尝试。先按实际表计、班次或服务活动细分共享资源，再分配不能细分的余量。以同一资源池和时段内的合格实测活动除以总实测活动。驱动因素须与资源消耗有因果关联，例如可比移动活动的汇总里程、共享怠速的车辆工况时间或车场用电的设备运行时间。共享活动分母保留其他类别的活动，废漆净质量另行核实。核对份额之和为一，保留失败尝试投入，在存在多个合理驱动因素时检查敏感性。缺少可靠驱动证据时记录为清单缺口。 | `eu-ilcd-general-lca-2010`；`uk-ghg-conversion-method` |
| `single_service_output` | 所有可归因活动归入唯一服务输出。适用时将废漆和容器作为实物接管记录及交换。后续处理、物料回收和产出在服务之外，不计避免处理、替代或回收收益。 | `unsd-cpc3-notes-2025`；`eu-ilcd-general-lca-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下场址证据台账可独立于交换流身份使用。住宅具体位置和详细线路记录仅由获授权的证据保管人留存。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | collection | 委托、资格与接管 | 预约和接管台账 | 委托记录、市政机构、纳入日期、首次预约尝试、匿名批次及居民来源、既有分类及类别、容器类别和状态、实际接管角色及结果 | 使用受限事件和批次编号关联市政委托、预约、派工及接管记录。 | 事件计数及记录编号 | 每次首次尝试及接管变更 | 首次纳入期间至关联尝试闭合 | 委托地区、收集方及首个获授权接收方 | 为每个纳入事件保留唯一首次尝试编号，保持各后续结果与原批次关联。 | 服务清单、分类记录、居民来源、接管和授权证据 |
| cp_net | collection | 实际验收质量 | 接收、称重及容器台账 | 批次、磅单、接收方、接收日期和资格、验收部分、毛重、皮重及净质量、称重单位、衡器核验及分辨率、皮重配置、容器类别和数量、更正及不确定性 | 将接收方接管及验收与称量及皮重证据匹配。部分验收和独立包装交接均须有独立质量依据。同批接收的原关闭包装在整体交接台账中保留。 | 验收废漆净质量 kg、原称重单位及容器计数 | 每笔首次验收及其更正 | 原核算批次至验收或另有记录的结果 | 首个获授权接收方及其称重记录 | 每 1 kg 参考流 | 原始称量和验收证据、皮重配置匹配和更正单据 |
| cp_activity | collection | 能源及共享活动 | 车辆和场址计量台账 | 班次、计量区间、实际燃料及牌号、适用库存变化、充电和车场用电、车型和工况、汇总里程及时间、合格和其他活动、驱动因素、份额和设备覆盖 | 按班次和时段关联派工、车队、燃料和表计记录。先细分直接使用量，再分配共享余量。 | L、kWh、汇总里程或时间单位、份额 | 每个班次或表计区间 | 原批次至可归因活动收尾 | 收集方车队及车场，包括可归因返程活动 | 汇总互不重叠的直接和分配量，核对资源池总量及分配份额。 | 表计、车队记录和归属核对，适用时含敏感性 |
| cp_exceptions | collection | 拒收、重试和损失 | 批次闭合及异常台账 | 原批次及尝试关联、上门拒收、验收失败或作废、重试、结转、独立交接或退回证据、净质量、容器去向、已知损失量及成分、介质和去向 | 以实际结果核对预约、称重、接管和异常事件记录。 | 按实物类别分列 kg 及事件计数 | 每次失败、更正或异常事件 | 至原批次结果闭合或披露未决状态 | 声明服务区域、收集方接管及有记录的接收方、退回方或出口 | 各份实物及异常活动归入原核算批次并保留冲销证据。 | 作废收据、经签收或验证的接管及交叉核实的称量与异常记录 |
| cp_exhaust | collection | 车辆直接排放 | 成分、因子或实测台账 | 实际品级与混配、已核实的燃烧量、燃料硫含量及品级基准、车型及型号年份或排放等级、实际控制及工况、汇总道路行驶、启动或怠速期间、实际试剂供应、消耗及浓度、物种及空气介质、方法或模型范围及期间、按工况和物种划分的供应方证据 | 以去标识化工况及源项匹配实测质量或相容因子与活动量。分开道路行驶、启动、怠速、车辆技术、油品及外购服务覆盖。分别核对试剂与燃料碳排放，保留方法与证据缺口。 | 原活动单位及折算的各成分 kg | 每台匹配车辆及活动区间 | 相同批次及归属活动期间 | 可归因的收集车辆工况 | 每 1 kg 参考流 | 因子适用、单位匹配及活动证据 |


### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted` | completed_collection, paint_received | 换算为 kg，采用核验的实测净质量，或净质量 Net = 实测毛重 − 匹配的已核验皮重。要求 Net > 0 且每份纳入废漆具有唯一获授权验收。部分验收须独立核实验收净质量。仅汇总合格且未作废的份额得到 Q。失败或作废交接的验收质量计零，并保留关联活动。依原预约尝试纳入，跟踪交接至闭合。 | cp_service、cp_net、cp_exceptions | 验收废漆净质量 Q，单位 kg | `ea-duty-of-care`；`ea-consignee-return` |
| `calc_balance` | paint_picked_up, paint_received, paint_reject_outlet | 期初接管废漆净质量 + 新收废漆净质量 = 验收废漆净质量 + 单独出口交接或退回质量 + 期末接管废漆净质量 + 有记录损失。按照有证据的不确定性比较独立读数。记录重建的收集量，避免将重建平衡视为独立证据。单独核对容器质量和去向。重试继续关联原记录。 | cp_service、cp_net、cp_exceptions、独立的上门称重或接管证据 | 废漆净质量平衡及单独的皮重和去向台账 | `ea-duty-of-care`；`ea-consignee-return` |
| `calc_pool` | 对应的专属及共用车辆或车场供应及活动量 | 可归因用量 = 直接归属量 + 各剩余共享资源量与合格活动份额乘积的和。合格活动份额 = 相应合格驱动活动量 / 同一驱动因素和资源池的总活动量。活动分母须为正，资源池不能重叠。 | cp_activity，包含余量、驱动因素和份额证据 | 相容单位下的可归因用量或活动量 | `eu-ilcd-general-lca-2010`；`uk-ghg-conversion-method` |
| `calc_road_fuel_and_provider` | 车辆燃料供应、净燃烧与外购服务 | 按相容源项及品级将期初可用量、收货与转入同期末库存、未用退回和转出、记录燃烧量与有据实际非燃烧损失核对。将合格实际工况，包括失败收集、获授权改送及返程归到同一批次。归属的仅上游供应为实际燃烧量加独立证实的归属未燃烧损失，各计一次。单独保留未燃烧部分的真实围护、废物流转及环境去向。只有在扣除未用退回、排液、旁通及回流与其他非燃烧用途，且与因子基准相符时，领用量才能作为燃烧量。区分独立计量的电力或电动工况，排除无依据库存差额及其他活动。按实际资源池、工况、物种及供应条款区分外购服务。相同范围内已由供应方涵盖的燃料、电力或尾气不重复。总服务发票或合计二氧化碳当量不能确定各物种覆盖。 | 记录的实际品级及车辆工况和共用池库存对账、已知损失与退回及其去向、实际计量及承运服务已含范围 | 未归一化归属供应量、净燃烧量或相容工况量、独立损失台账及缺口 | `eu-ilcd-general-lca-2010`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024` |
| `calc_vehicle_reagent_co2` | 柴油尾气后处理试剂供应及直接二氧化碳 | 核对匹配柴油后处理的实际已核实供应及消耗质量，单记录未用退回、库存、泄漏、废物及已知未反应部分。采用试剂专项排放二氧化碳实测，或按 IPCC 化学计量基础用合格后处理实际消耗溶液千克数乘已核实尿素质量分数及每千克纯尿素对应的 44/60 千克二氧化碳。如记录以升计，采用真实品级的已核实密度换算。排除有据未转化部分，转化不确定列为方法缺口。不以通用柴油耗用推定试剂消耗或浓度。实测尾气合计已含尿素来源碳时，先核实非重叠份额方可分开报告。单列上游试剂制造，并排除相容供应方已覆盖范围。原生流绑定前核实试剂碳来源。 | 实际燃料及发动机、供方服务覆盖、已核实品级与浓度、密度和来源、溶液库存及有依据的实际消耗或试剂专项排放实测 | 未归一化试剂供应量及归属试剂二氧化碳千克数与不重叠覆盖 | `ipcc-mobile-urea-2006`; `uk-naei-road-emissions-2024` |
| `calc_documented_container_fate` | 容器实际交接证据及废漆净质量 | 保留匹配的容器种类、状态、数量或相容质量及签收批次编号，记录实际首个获授权接管及去向。只在计算废漆净质量时核对匹配皮重。Q 继续采用原匹配废漆净质量。对接收方同时签收的封闭废漆及容器，在交接台账保留已证实的整批实物交付，不把名义皮重作为独立废物交接。范围内有独立证据的包装废物验收仅将单独核实的实测净量、实际分类与接收方计一次；可单独识别的内容物按实际测量的物质基准核算，避免重复。不得以毛重与净重差推定处置、回收或退还。按真实库存或交接状态跟踪留存及实际退还的容器。 | 匹配的既有签收凭证、衡器和皮重、包装种类与分类、交接及独立实测包装移交记录 | 不重叠的容器实际去向及单独有证据的未归一化包装废物净量，Q 不变 | `city-london-chemical-sheet`; `ea-packaging-waste`; `ea-consignee-return` |
| `calc_exhaust` | 道路尾气物种 | 采用真实源项实测质量，或用已核实的活动量乘以相容因子。车辆、牌号、型号年份或排放等级、控制、地理、时期和实际行驶、启动及怠速、载货或空载工况均需匹配并换算为 kg。燃料型因子采用实际燃烧量。二氧化硫采用气态实测或以实际燃烧量匹配燃料硫含量及适用气态硫转化和颗粒硫分配。尾气颗粒证据与非尾气颗粒证据分开。氮氧化物覆盖重叠时采用有证据的二氧化氮当量合计或相容的互不重叠物种之一，不推定组分划分。氨仅在实际源控制及相容证据支持时计入。化石与生物源碳按同一燃料碳基准核对，并与实际试剂释放分开。核实供应方清单实际物种覆盖，实物源项仅计一次。不得从柴油用量或二氧化碳当量推定封闭容器内容物的溶剂排放。实际异常事件独立评价，保留未解决的接管或分析量值。归一化之前传递原始排放量。 | cp_activity、cp_exhaust、已记录供应方覆盖 | 按实际道路源项与物种列示的未归一化归属千克数 | `uk-ghg-conversion-method`; `uk-naei-road-emissions-2024`; `defra-eft-v15`; `epa-heavy-road-2026`; `epa-light-road-2026`; `epa-road-fuel-sulfur`; `epa-road-nox-basis`; `epa-mobile-ghg` |
| `calc_normalize` | 所有清单行 | 在同一核算批次及收尾期间汇总各可归因数量，保留未产生验收量的活动。确认 Q > 0 后，各总量仅除以 Q 一次。参考输出为 1 kg 已完成收集服务。 | 正值 Q，以及核对后的资源、接管与异常记录 | 每 1 kg 参考流的交换量 | `eu-ilcd-general-lca-2010`；`ea-consignee-return` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | collection | 核实市政委托、居民来源、已分类的合格类别、实际收集和首个获授权交接。依据实际记录核实接管和责任。 | 委托记录、匿名化居民来源、既有分类、收集记录、接收授权与验收 |
| `dq_mass` | completed_collection, paint_received | 要求最终接管证据与正值实测净质量匹配，同时核验皮重、衡器分辨率和类别特定的部分验收。依据实际测量不确定性判断差额。 | 原始重量、衡器和皮重核验、验收及异常台账 |
| `dq_coverage` | collection | 核实核算批次覆盖、共享活动守恒及异常闭合。披露设备、容器、能源和释放的证据、代表性、不确定性及覆盖范围。 | 派工、表计和接收总量，分配计算和缺项及不确定性台账 |
| `dq_identity` | 所有清单行 | 在互操作使用前核实具体流身份、参考单位和提供方链接。分别记录待核实的行和证实不适用的交换。 | 原生流和提供方记录及完整性台账 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 缺少委托、居民来源、既有适用危险废物分类、预约实际收集或首个获授权验收证据时，适用性校验不通过。拒绝以预约、自行投放、后续处理单据或未核实的混合批次推断质量。 | `unsd-cpc3-notes-2025`；`city-london-hhw`；`greenwich-hhw-contract`；`ea-duty-of-care` |
| `validate_mass` | 要求唯一的 1 kg 参考输出及来自唯一验收净质量的正值 Q。核查皮重、原单位、类别特定的部分验收及物质平衡。拒收、重复、作废和未核实的质量不计入 Q。实质性的接管、称重或闭合缺口应判为无法得出结论。 | `ea-consignee-return`；`eu-ilcd-general-lca-2010` |
| `validate_cohort` | 将车辆、场址资源、排放、损失和异常投入匹配至同一核算批次及收尾范围。核对共享活动守恒、分别核算直接排放和上游供应。披露缺失或不适用的投入及缺口对完整性的影响。 | `eu-ilcd-general-lca-2010`；`uk-ghg-conversion-method` |
| `validate_reporting` | 报告覆盖、发现和重大不确定性。原生身份与数值完整性分别核实。比较使用须确保类别、验收边界、线路覆盖、基准及分配相容。 | `eu-ilcd-general-lca-2010`；`unsd-cpc3-notes-2025` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单一场址收集单元过程，以验收废漆净质量量化已完成的收集服务 |
| downstream_use | 在有记录的首个获授权交接点进行链接，后续活动使用独立过程。 |
| allowed_use | 声明核算批次的追溯核算。比较要求类别、称重基准、地理、边界、线路覆盖、分配和不确定性一致。 |
| excluded_use | 居民处置指引、危险属性分类决定、操作规程、下游处理性能和回收抵扣 |
| required_metadata | 市政机构、核算批次、委托、声明类别、验收净质量和皮重基准、授权接收角色、接管闭合、线路和能源活动汇总及分配 |
| required_quality_disclosure | 验收覆盖、衡器及皮重不确定性、表计和因子覆盖、未核实的流及去向、缺项设备及活动、分配敏感性和保护隐私的汇总 |
| update_trigger | 委托、类别、皮重基准、接收边界、车队、场址活动、分配驱动或异常核算的实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，PDF 第 513–515 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | 非工业危险废物收集边界及工业、临床、普通垃圾、转运和处理服务的区分 |
| city-london-hhw | official_guidance | [伦敦金融城危险废物收集，居民化学品收集含废漆](https://www.cityoflondon.gov.uk/services/waste-and-recycling/hazardous-waste-collection) | 实际市政居民废漆预约收集 |
| city-london-chemical-sheet | official_guidance | [伦敦金融城危险废物收集与处置服务化学品资料](https://www.cityoflondon.gov.uk/assets/Services-Environment/chemical-information-sheet.pdf) | 现有服务涵盖溶剂型废漆 |
| bromley-hhw | official_guidance | [布罗姆利区居民危险废物处置服务](https://www.bromley.gov.uk/household-waste-recycling/household-hazardous-waste-disposal) | 伦敦金融城受该区委托提供服务 |
| greenwich-hhw-contract | official_guidance | [格林尼治皇家自治市 2022 年 1 月合同变更登记表，附录 11](https://greenwich.moderngov.co.uk/Data/Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel/202201191800/Agenda/Agenda%20Document%20Pack%20-%20Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel%20-%2019_01_2022.pdf) | 实际跨市政机构收集及处置历史合同，含危险废漆 |
| universal-city-hhw-contract | official_guidance | [美国尤尼弗瑟尔市第 525-Z 号条例及 Frontier Waste Solutions 合同，第 4.10 节](https://www.universalcitytexas.gov/DocumentCenter/View/8871/Ordinance-525-Z-2026-Frontier-Waste-Solutions-Contract?bidId=) | 市政综合合同中单独列明的居民危险废物收集服务 |
| ea-wm3 | official_guidance | [英国环境机构废物分类技术指南 WM3](https://www.gov.uk/government/publications/waste-classification-technical-guidance) | 区分危险废漆与其他废漆的既有分类证据 |
| ea-duty-of-care | official_guidance | [英国环境署和环境、食品与乡村事务部废物照管责任守则](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | 废物转交角色和适用记录类型的区分 |
| ea-consignee-return | official_guidance | [英国环境署危险废物接收方申报指南](https://www.gov.uk/guidance/hazardous-waste-returns-supplementary-guidance) | 适用时接收方的验收、类别、数量和拒收字段 |
| eu-ilcd-general-lca-2010 | official_guidance | [欧盟委员会联合研究中心 ILCD 生命周期评价手册详细指南](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 前景边界、细分、因果分配和数据质量 |
| uk-ghg-conversion-method | official_guidance | [英国能源安全和净零部企业报告换算因子及年度方法](https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting) | 各直接温室气体成分的活动及因子基准，与燃料供应负荷分开 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| uk-naei-road-emissions-2024 | official_guidance | [英国国家大气排放清单《2024 年清单道路交通排放因子》，过程方法](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | 说明车类专项活动匹配、热态及冷启动尾气与磨损的区分，以及有条件的柴油催化与硫影响。全国车队加权因子不确定实际收集线路的排放率。 |
| defra-eft-v15 | method_factor | [英国环境食品和乡村事务部及地方政府《排放因子工具包》第 15.0 版，附录 B](https://laqm.defra.gov.uk/wp-content/uploads/2026/10/EFTv15.0-user-guide-v1.0.pdf) | 支持按实际车型、道路和欧排放等级核查源项条件，区分尾气与非尾气颗粒物证据。以真实车队输入采用适用时期的模型。 |
| epa-heavy-road-2026 | method_factor | [美国环保署《MOVES6 重型道路车辆尾气排放率》，表 1-1、第 2–5 节](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | 说明重型道路车辆发动机、控制和工况证据的适用区分。不默认将美国数据集或平均因子移用至英格兰线路。 |
| epa-light-road-2026 | method_factor | [美国环保署《MOVES6 轻型道路车辆尾气排放率》，表 1-1、第 3–5 节](https://www.epa.gov/system/files/documents/2026-09/420r26008.pdf) | 区分用于匹配场址的轻型车辆及运行工况证据，包括启动与运行排放。不确定实际服务的当地车辆类别或适用因子。 |
| epa-road-fuel-sulfur | method_factor | [美国环保署《MOVES3 道路车辆燃料对尾气排放的影响》，第 9.7 节](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | 说明气态二氧化硫核算的活动量基准及单独硫分配处理。使用前核实实际品级及道路工况。 |
| epa-road-nox-basis | official_guidance | [美国环保署《MOVES 中氮氧化物包含的污染物》](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | 说明氮氧化物合计覆盖与单列含氮组分的关系。核实所用模型的实际换算基准及覆盖。 |
| ipcc-mobile-urea-2006 | method_factor | [IPCC《2006 年指南》第 2 卷第 3 章第 3.2.1.1、3.3.1.1 节，式 3.2.2、3.3.4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按记录的质量分数单独核算尿素添加剂实际使用产生的非燃烧二氧化碳。不移用添加剂耗用或配比的缺省值。 |
| ea-packaging-waste | official_guidance | [英国环境署及环境食品和乡村事务部《包装废物及可回收物分类》，包装废物表](https://www.gov.uk/guidance/packaging-waste-and-recyclables-how-to-classify) | 说明包括漆罐在内且实际已分类的受危险物质污染包装。核实真实材质、适用身份及交接记录；装有废漆的容器不能单独证明包装废物交换。 |
