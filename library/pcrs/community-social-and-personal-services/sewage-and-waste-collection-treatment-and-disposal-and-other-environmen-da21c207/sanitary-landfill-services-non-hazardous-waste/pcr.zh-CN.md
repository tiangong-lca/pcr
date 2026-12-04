---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sanitary-landfill-services-non-hazardous-waste
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 采用火炬燃烧且不回收能源的非危险市政剩余垃圾卫生填埋处置服务

## 1. 范围与适用性

本规则适用于已获接收并在一个有记录的工程化卫生填埋单元内最终处置的普通混合非危险市政剩余垃圾。该路线对渗滤液收集及向已识别的场外接收方的交接进行计量，并监测填埋气收集和场内火炬燃烧，无对外或自用的燃气、热或电产出。采用该场址和管辖区实际记录的卫生填埋类别、允许接收的废物类别及接收条件。

联合国统计司释义将 CPC 3.0 94331 界定为在符合适用卫生填埋条件的填埋场上或场内处置非危险废物。本规则限定入场废物流、填埋单元以及渗滤液和填埋气处理路线，范围较窄。其他非危险废物填埋属于 94332。一般废物收集属于 942 组的单独服务，非危险废物转运或归集属于 94319，非危险废物焚烧属于 94333。范围排除危险废物处置、医疗废物和生物危害废物、专用废物填埋单元、独立转运或后续运输、单独提供的渗滤液处理、进场废物回收或生物处理，以及燃气、热或电有外销或自用产出的填埋路线。英国环境署资料用于说明接收和监测证据的类型，适用性依据场址实际记录的要求（`unsd-cpc3-notes-2025`、`ea-landfill-waste-acceptance`、`ea-landfill-performance-monitoring`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sanitary-landfill-services-non-hazardous-waste |
| classification_refs | CPC 3.0 94331，较窄范围 |
| covered_products | 符合资格的非危险市政剩余垃圾实际进入一个有记录的卫生填埋单元的处置服务，包含有计量的渗滤液交接和无有用能源产出的火炬燃烧 |
| excluded_products | 其他填埋路线、危险或医疗废物、独立收集或转运、废物焚烧、进场废物回收或生物处理，以及作为单独服务的第三方渗滤液处理 |
| representative_product | 一个有明确记录的填埋单元与填埋批次所对应的已完成卫生填埋处置服务 |
| production_route | 场内资格核验与进场、核实填埋、可归属的运营和封场后维护、计量渗滤液交接以及有监测记录的火炬燃烧 |
| market_state | 已接收并实际填埋部分的完成状态，以关联进场和单元填埋记录的实际处置凭证为依据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在声明的单元内对符合资格的普通混合市政剩余垃圾提供已完成的卫生填埋处置服务 |
| How much | 1 kg 已接收并实际填埋的废物，以接收原状净重计 |
| How well | 确认场址接收，按处置凭证核对实际填埋，并按声明的覆盖范围将可归属的渗滤液和填埋气管理及其排放纳入清单 |
| How long or cycle | 声明填埋时间窗口，并另行声明从填埋至清单时间范围终点内的可归属后续活动，包括所覆盖的封场和封场后维护 |
| reference_flow_link | `sanitary_disposal_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 采用火炬燃烧且不回收能源的非危险市政剩余垃圾卫生填埋处置服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址及填埋单元标识; 当地卫生填埋及废物接收证据; 合格废物类别及组分基准; 填埋时间窗口及凭证关联; 接收原状净质量基准; 保管责任和所有权条款; 渗滤液交接和接收路线; 仅火炬燃烧路线及停运期; 实际观测期和填埋后的清单时间范围; 封场后维护和排放覆盖及其不确定性 |

正向产品输出表示已完成的处置服务。实物废物另列为废物输入，其经核实的接收原状净质量用于计量服务量。记录运营方在何时接管以及依据实际协议由何方保留或取得法律上的所有权。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | 参考流和进场废物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用同一车辆配置下的毛重和卸车后重量配对记录，或使用可追溯的等效方法。部分接收时单独确定实收部分。保留接收时的水分及随废物一同处置的材料。计算时剔除车辆、可重复使用容器及随车出场的留存废物。保留原始单位，原始记录为公吨时按 1 t = 1,000 kg 换算。 |
| `gas_mass_basis` | 甲烷和二氧化碳核算 | 质量 | kg | 在将甲烷或二氧化碳换算为质量之前，使气体体积和组分采用相容的参比条件以及干基或湿基。保留压力、温度、水分口径、计量覆盖范围及换算依据。 |
| `water_load_basis` | 渗滤液和实际水体排放 | 质量 | kg | 分别保留渗滤液体积、储量变化、转移量和浓度。需要换算时，以有证据的密度将计量或称重结果换算至接收方的计量基准。水体排放应采用相容时段的排放水量和浓度，并保留实验室测报的物质及计量口径。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 符合资格的普通混合剩余垃圾携带可追溯的载荷和废物描述抵达声明的处置场址。 |
| starting_condition_role | 承运方至处置场址的运输位于上游。纳入可归属的场内核验、称重、搬运及填埋，并将已完成服务与处置凭证和实际单元填埋记录关联。 |
| product_classification_scope | 在一个工程化卫生填埋单元内处置已接收的普通市政剩余垃圾，渗滤液实行计量交接，填埋气进行有监测且无有用能源产出的火炬燃烧。 |
| recursive_input_rule | 将暂扣、拆分或退回的部分追溯到原始载荷并关联每次处理。场内再次放置和废物移动属于内部活动。每个合格、已接收且实际填埋的部分只计一次。 |
| upstream_dataset_requirement | 采用相容的电力、燃料、覆盖材料及其他有证据的投入数据集。连接可归属的基础设施、最终覆盖及封场后维护负荷并记录覆盖范围。研究边界要求时，单独连接转移渗滤液的场外运输与处理。 |
| disclosure | 声明单元和服务边界、保管责任、资产和封场后维护覆盖、接收方、排放、研究截断以及清单时间范围终点。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `disposal_gate` | 将预接收、入场判定与载荷、称重部分、实际单元填埋和实际处置凭证匹配。纳入场内检查、搬运及拒收或返工作业可归属的负荷，其废物质量不计入服务输出。保留来自实际场址及管辖区的卫生填埋资格和接收资格证据。 | `unsd-cpc3-notes-2025`、`ea-landfill-waste-acceptance` |
| `placement_to_aftercare` | 纳入可归属的填埋、覆盖材料、运营和监测，以及清单时间范围内的封场和封场后维护活动。识别另行采购的填埋单元建设及封场作业，将可归属的负荷作为外部投入连接且避免重复计入。分期记录实测覆盖及未来估计负荷。 | `ipcc-2019-solid-waste-disposal`、`ea-landfill-performance-monitoring` |
| `leachate_transfer_boundary` | 纳入场内渗滤液收集、储存及向真实接收方的计量交接。转移列为技术系统的废物交换。将场外运输和处理与场址经核实的直接排放分开追踪，并在研究边界内将相应下游负荷仅计入一次。 | `ea-landfill-leachate-monitoring`、`ea-landfill-performance-monitoring` |
| `air_release_boundary` | 按途径和时段跟踪内部捕集、送达火炬的甲烷、销毁的甲烷、火炬未燃排放、旁路或放空以及逸散排放。仅将经核实的排放记为基本流。捕集和燃烧记录作为内部支撑数据保留。 | `ipcc-2019-solid-waste-disposal`、`ea-landfill-performance-monitoring`、`ea-landfill-surface-gas-monitoring` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| sanitary_cell_disposal | 卫生填埋单元处置及可归属的后续活动 | required | 一批合格市政剩余垃圾，具有可追溯的填埋记录和凭证、计量的渗滤液交接和有监测的单一火炬燃烧路线 | foreground | sanitary_disposal_service |

### 过程：卫生填埋单元处置及可归属的后续活动（`sanitary_cell_disposal`）

#### 输入

##### 产品流

###### 计量的电网电力（`cell_grid_electricity`）

记录可归属的填埋单元运营、监测、渗滤液管理和填埋气系统净用电量。共用用电分配前，将分表用电与场址总表核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属耗电量除以批次接收并填埋的质量，以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-performance-monitoring`

###### 单元机械消耗的柴油（`offroad_diesel`）

根据实际库存、领用及设备活动记录确定单元内消耗的燃料，并识别供应牌号和混配成分。

- 选定流：非道路机械用柴油
- 流属性/单位：体积 / L
- 数量规则：可归属燃料消耗升数除以批次接收并填埋的质量，以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-2006-mobile-combustion`

###### 运营覆盖用土（`operational_cover_soil`）

使用外来矿质土作为运营覆盖时，记录实际运入并铺放的数量。统一考虑来源水分，在作业台账中分别记录单独管理的封场工程和场内移动。

- 选定流：运营覆盖用矿质土
- 流属性/单位：质量 / kg
- 数量规则：有采购和铺放证据的可归属实铺土壤质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-performance-monitoring`

##### 废物流

###### 运营方接管的进场剩余垃圾（`admitted_residual_waste`）

记录运营方为本服务实际接管的普通混合剩余垃圾。暂扣或退回部分与最终接收并填埋质量分别追溯。

- 选定流：普通混合市政剩余垃圾
- 流属性/单位：质量 / kg
- 数量规则：经核对归属于该批次且由运营方接管的接收原状净质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-waste-acceptance`

#### 输出

##### 产品流

###### 已完成的卫生填埋处置服务（`sanitary_disposal_service`）

以实际接收并填埋部分的可追溯处置凭证记录一项产品输出。保留接收并填埋的千克数作为服务量计量基础。

- 选定流：采用火炬燃烧且不回收能源的非危险市政剩余垃圾卫生填埋处置服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-notes-2025`; `ea-landfill-waste-acceptance`

##### 废物流

###### 交付场外处理的原渗滤液（`transferred_raw_leachate`）

将交接计量或称重、接收方凭证与填埋单元、储存时段及载荷匹配。已收集、暂存或场内回流的液体保留为内部量，直至交接或出现经核实的排放。

- 选定流：未经处理的市政垃圾填埋渗滤液
- 流属性/单位：体积 / m3
- 数量规则：接收方接收的可归属渗滤液体积，以立方米计，除以批次接收并填埋的质量，以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring`

###### 接管后退回的剩余垃圾（`returned_residual_waste`）

只在运营方接管后退回普通混合剩余垃圾时记录此交换，并保留经称重或对账确定的数量及接收方和去向证据。

- 选定流：退回的混合市政剩余垃圾
- 流属性/单位：质量 / kg
- 数量规则：可归属退回净质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-waste-acceptance`

##### 基本流

###### 排入空气的填埋来源甲烷（`landfill_methane_to_air`）

将有证据的逸散、放空和火炬未燃甲烷记为一个空气排放交换，并保留分项可审计台账。数据集要求且有证据时，按来源或环境隔室拆为独立交换。

- 选定流：排入空气的填埋来源甲烷
- 流属性/单位：质量 / kg
- 数量规则：互不重叠的甲烷排放总质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring`

###### 排入空气的填埋生物源二氧化碳（`landfill_biogenic_carbon_dioxide`）

在清单范围内，记录有证据的填埋气以及甲烷氧化或火炬燃烧所产生并排放的生物源二氧化碳。识别碳源、排放组成和核算方法，并将证据不足的碳源列为质量缺口。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属生物源二氧化碳排放质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-2019-solid-waste-disposal`

###### 场内柴油使用产生的化石源二氧化碳（`diesel_fossil_carbon_dioxide`）

依据范围内机械实际使用的燃料及其化石组分量化直接燃烧产生的二氧化碳。核对上游或包含设备运行的数据是否重复计入。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属直接化石源二氧化碳排放质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-2006-mobile-combustion`

###### 填埋气火炬排入空气的氮氧化物，以 NO2 计（`landfill_flare_nox_as_no2`）

适用于界内运行火炬出口有据的 NOx 排放质量，按 NO2 计。追踪实际运行时段、测量基准、治理状态及有日期的废物批组。避免对同一 NOx 汇总量再建模其中已包括的组分。

- 选定流：填埋气火炬排入空气的氮氧化物，以 NO2 计
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_flare_pollutants`
- 来源：ea-lftgn05-flare

###### 填埋气火炬排入空气的一氧化碳（`landfill_flare_co`）

适用于界内火炬实际出口有据的一氧化碳释放。将释放关联至实际燃烧及相关时段。填埋气收集、放空及输送至发电或有用热量系统属于不同路径。

- 选定流：填埋气火炬排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_flare_pollutants`
- 来源：ea-lftgn05-flare

###### 有证据的直接地表水排放中的铵离子（`ammonium_to_surface_water`）

仅在实际实验室方法或独立支持的形态鉴定识别出铵离子 NH4+，且有证据证明直接排入地表水时，采用此交换。保留原始质量基准。采用记录的 NH4+ 物种质量，或将已确认专属于 NH4+ 的以氮计负荷换算为 NH4+ 质量。外送处理移交与环境监测分别记录。

- 选定流：排入地表水的铵离子
- 流属性/单位：质量 / kg
- 数量规则：匹配的直接排放中归属的 NH4+ 质量 kg 除以批组验收质量 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_leachate_species`
- 来源：ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring

###### 排入地表水的总氨氮，以 N 计（`total_ammoniacal_n_to_surface_water`）

仅在实际可归属直接排放口测得分析定义明确的总氨氮负荷时采用，并按 N 质量报告。核对汇总分析定义与所选清单身份一致。同一排放时段内同一部分氮仅保留一项模型覆盖。汇总身份或排放量不明时，保留证据并标记缺口。

- 选定流：排入地表水的总氨氮，以 N 计
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_leachate_species`
- 来源：ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring

###### 有证据的直接地表水排放中的氯化物（`chloride_to_surface_water`）

仅对某个已经观测、可归属且水量和氯化物浓度数据已匹配的地表水排放使用本交换。单凭渗滤液样本或监测井浓度无法确定排放质量。

- 选定流：排入地表水的氯化物
- 流属性/单位：质量 / kg
- 数量规则：按流量加权求得的可归属氯化物质量除以批次接收并填埋的质量，均以千克计
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `no_useful_gas_output` | 将服务的可归属负荷计入卫生填埋处置。此路线中的捕集气体、火炬燃烧气体、留存废物及待处理渗滤液均不产生共产品或替代抵扣。存在有用燃气、热、电或回收材料产出时采用其他模型。 | `unsd-cpc3-notes-2025`; `ea-landfill-performance-monitoring` |
| `direct_then_physical_allocation` | 优先使用直接对应填埋单元或批次的证据。对确属共用的计量表、机械和材料，按有因果关系的物理活动分摊，例如计量的运行时间、机械作业或实际铺放的覆盖材料。共用的填埋气或渗滤液按来源单元和批次在时间和空间上相符的贡献分摊。不同批次的废物组分、年限或暴露条件存在差异时，单凭填埋质量无法分摊延迟排放。保留共享总量、分配权重、证据及重要不确定性。 | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `long_lived_assets` | 计入声明的单元专属封场、封场后维护及基础设施投入份额，避免将整个场址归入一个入场时间窗口。采用直接归属，或按有依据的全寿命处理量或其他物理驱动因素在受益单元间分摊，并披露资产边界、剩余寿命、排除的负荷及敏感性。 | `ea-landfill-performance-monitoring` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

即使原生交换流身份仍待直接核实，也应使用以下场址证据台账。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_disposal_register` | sanitary_cell_disposal | 进场、填埋和异常情况 | 门岗、地磅、填埋单元及处置记录 | 载荷和部分标识、进场时间、废物类别和来源、资格和保管状态、衡器标识、毛重和皮重、凭证标识、实收质量、填埋时间和单元、暂扣或退回及去向 | 将经过校准的衡器证据与实际处置凭证和填埋日志核对。保留终态以及跨时间窗口的异常情况。 | kg | 每个载荷或单独称重部分 | 自入场至填埋或异常处置终结 | 声明的进场点、单元及相应出场点 | 对已接收并填埋的部分去重后汇总千克数 | 衡器核验、凭证与填埋关联、拒收或退回记录 |
| `cp_site_resources` | sanitary_cell_disposal | 可归属的运营、共享资源和封场后维护 | 表计、领用、库存、作业和资产记录 | 表计和设备标识、日期和任务、电力、燃料牌号和用量、覆盖材料用量、活动驱动因素、维护或封场作业及资产覆盖 | 将表计读数、燃料领用和材料与相应的物理活动及范围核对。区分直接使用量、共享量和估算量。 | kWh, L, kg | 每个计量时段、库存周期或作业事件 | 填埋作业以及清单时间范围内的可归属后续活动 | 声明的单元和已识别的共用设施 | 分别归属直接量和有依据的共享量，再按参考流归一化 | 校准、库存平衡、承包商记录和共享量对账 |
| `cp_leachate_register` | sanitary_cell_disposal | 收集的渗滤液及水体排放 | 计量、运输、实验室、储存及接收记录 | 单元及表计标识、分流路径、储存和交接的日期与数量、接收方签收、排放途径、排放量、组分浓度、采样时段、检出限和单位 | 核对储量变化和有计量的接收方交接。匹配排放水量、采样覆盖、分析口径及受纳环境隔室。 | m3, kg, mg/L | 每次交接及相关计量时段或采样事件 | 实测期和单独建模的剩余清单时间范围 | 单元渗滤液、有记录的储存和交接点，以及已识别的受纳环境隔室 | 对账储存和交接，按参考流加总经核实且不重叠的排放负荷 | 表计核验、接收方记录、排放证据和实验室质控 |
| `cp_gas_register` | sanitary_cell_disposal | 甲烷途径和火炬排放 | 捕集计量、火炬记录、排放数据和批次模型输入 | 时段及单元或表计覆盖、使用统一口径的气体体积和甲烷比例、捕集、火炬进气、出口证据、停运和放空时段、表面监测、填埋历史、组分及缺失时段 | 核验时间和空间范围的匹配。按实际时段的证据记录销毁或未燃排放。分别保留实测和建模来源并记录重叠。 | m3, kg, fraction | 每个可用计量时段、测试、监测或停运事件 | 带日期的观测期和单独建模至时间范围终点的时段 | 声明的单元、有对应关系的共用填埋气系统及相应排放区域 | 按时段和批次以甲烷质量对账各途径，再按参考流归一化 | 表计与组分质控、代表性、停运记录及模型敏感性 |
| cp_leachate_species | sanitary_cell_disposal | 直接水排放及氮的分析形态 | 排放流量计及匹配的实验室记录 | 实际排放点和地表水区室、时段或事件、体积、实验室方法及范围、物种或分析定义的汇总量、以物种计或以元素计的单位、质量保证及检出限 | 将实际排放口体积与有代表性的采样匹配。记录实测分析物能否识别 NH4+ 或仅报告总氨氮。换算前确认有据的身份和原始基准。液体外送或留存与环境监测分别记录。 | m3、mg/L、kg 以物种计或以 N 计 | 每次实际释放事件或有代表性的匹配时段 | 归属于申报有日期批组的实际排放时段 | 实际对外水环境交界、计量及取样点 | 每 1 kg 参考流 | 可追溯的排放口及接收介质依据、体积和采样匹配、实验室分析范围及不确定性 |
| cp_flare_pollutants | sanitary_cell_disposal | 实际火炬出口分析物与排放质量 | 火炬工况、排气监测及填埋气系统台账 | 火炬及排放点编号、批组及气源份额、测试及时段、实际燃烧和启停状态、实际附加燃料、治理条件、分析物及报告基准、浓度与同步体积或流量及时长、温度、压力、湿度和 O2、检出限及不确定性 | 核实实际火炬燃烧、真实排口和代表性运行状态。将各污染物浓度与实测气量匹配，或采用可归属的实测质量。统一读数计量基准后，将共用作业归入同一有日期的批组。 | kg、mg/m3、m3、h | 各火炬受测或有代表性的运行时段 | 与申报放置批组及其时间范围匹配的火炬运行 | 真实火炬出口及源点和治理点，排除收集系统放空点及能源利用设备 | 每 1 kg 参考流 | 经校准的气量及浓度依据、相容的参比条件、工况日志、批组归属依据和检出限 |
| `cp_aftercare_register` | sanitary_cell_disposal | 封场、封场后维护和资本覆盖 | 作业文件、资产台账和模型记录 | 服务期间、已填埋废物的年龄与组分、覆盖的作业、实测或估算量、时间范围、数据覆盖、退化或变化假设及归属权重 | 将有日期的场址记录与填埋批次匹配，并说明未观测时段预测及其不确定性的依据。 | years, kg, kWh, m3 | 每次变更、报告期或实际作业 | 至声明的填埋后清单时间范围终点 | 声明的单元及可识别的共用资产 | 分别保留实测和预测贡献，再按参考流汇总 | 可追溯的情景、覆盖声明、活动确认及敏感性 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_cohort_denominator` | 处置服务和废物平衡 | A 为每份具有接收、实际填埋和处置凭证匹配记录的合格去重部分的接收原状净质量之和，单位 kg，须为正值。对进场普通废物，将期初暂存与实收净质量之和，同已接收并填埋量、有记录的外运或退回量、有证据的损失及期末暂存量对账。分离跨填埋时间窗口的部分，并保留原始标识和可归属作业。按衡器及对账不确定性审查未解释差额；A 为零或接收质量未经核实时不计算强度。 | 进场、填埋和异常台账，经校准的称重结果及处置凭证 | 接收并填埋的批次质量及对账差额，单位 kg | `ea-landfill-waste-acceptance` |
| `normalize_cell_exchanges` | 所有清单行 | 对每个适用的交换，在声明的核算时段内加总同一合格填埋批次的可归属数量并除以 A。纳入可归属的零接收处理和时间范围内建模的后续活动。服务参考量为 1 kg。区分实际观测时间和填埋时间，并对相同的接收质量预测至声明终点的封场后维护。 | 接收并填埋的批次质量、可归属作业、排放记录及后续活动情景 | 每参考流的交换强度 | `ea-landfill-waste-acceptance`; `ipcc-2019-solid-waste-disposal`; `ea-landfill-performance-monitoring` |
| `reconcile_leachate` | 收集的渗滤液和直接水体排放 | 使用相容单位，将期初储量和计量净流入同结束储量、有计量的场外交接及其他有证据的去向对账。内部回流使用净值。对每个经确认的直接排放时段，逐项以相容的排放体积乘以有证据组分的代表性浓度，按记录的物质计量口径换算为 kg，汇总互不重叠的时段。采用有记录的方法及敏感性分析处理缺失数据和未检出值。地表水和地下水监测浓度本身不能确定可归属的排放负荷。 | 收集表计、储存、接收方记录、排放水量、实验室及监测证据 | 归一化前的转移废物体积和按环境隔室记录的排放组分质量 | `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `reconcile_methane` | 填埋甲烷和火炬未燃甲烷 | 按带日期的填埋批次、废物组分和已声明的参数来源采用 IPCC 一阶衰减方法，并使用具有代表性的单元或场址实测证据。对各相容时段，将生成甲烷与捕集量及未捕集量对账，同时考虑有证据的存量变化或其他去向。将捕集甲烷与火炬进气、捕集系统的泄漏或放空以及有记录的存量变化对账。对未捕集途径，仅对相应甲烷采用经论证的覆盖层氧化处理。在不重复的前提下，将到达空气的逸散甲烷、捕集系统排放及火炬进气甲烷减去经证实的已销毁甲烷后的量求和。仅在有证据覆盖的区域与时段，以实测排放估计替代相应模型分项。调查不相容或负的平衡值，并剔除重复途径。 | 记录日期的批次质量和组分、模型参数、气体体积及甲烷比例、实际火炬记录、销毁量或出口证据、旁路和逸散证据 | 归一化前各途径和时段的甲烷质量，单位 kg | `ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring` |
| reconcile_flare_pollutants | 火炬以 NO2 计的 NOx、CO 及有据实测分析物 | 采用实测物种质量，或将各匹配时段以 mg/m3 表示的浓度乘以以 m3 表示的排气体积求和，再乘以 10^-6 得 kg。统一湿度、温度、压力和氧基准。将按参比氧修正的浓度还原为实测体积对应的氧基准，或采用经证明等效的匹配气量。采用有代表性的工况，保留受测及未测覆盖，并按有据气源贡献将共用火炬负荷只归入有关有日期批组一次。收集泄漏与放空、发电或有用热量设备排气以及独立的甲烷和二氧化碳路径台账分别保留。达标限值不能用于计算排放质量。 | cp_flare_pollutants, cp_gas_register, accepted_cohort_denominator | 归一化前按火炬、分析物和匹配时段记录 kg | ea-lftgn05-flare, ipcc-2019-solid-waste-disposal |
| reconcile_ammonium_basis | ammonium_to_surface_water, total_ammoniacal_n_to_surface_water | 对同一实际排口时段，将以 mg/L 表示的代表性浓度乘以相容的实测体积 m3，再乘 10^-3 得按原分析基准表示的 kg。已确认的物种采用 kg NH4+。仅当方法识别 NH4+ 而数值以 N 质量表示时，将 kg N 乘摩尔质量比 M(NH4+)/M(N)，约为 18.039/14.007。相容的总氨氮保留为 kg N，不换算为 NH4+。两种分析均存在时保留原始数据，每一部分氮仅建模一次。将可归属数量除以正数 A。 | cp_leachate_species, cp_leachate_register, accepted_cohort_denominator | 每参考流的 kg NH4+ 或相容汇总量的 kg N | ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring |
| `estimate_combustion_co2` | 柴油产生的化石源二氧化碳 | 使用可归属的实际燃料量和相容的化石碳基准或有记录的非道路排放因子，使单位与实际燃料相符。直接尾气只连接一次。具有独立证据的填埋和火炬或其他生物源燃烧产生的二氧化碳与化石排放分开记录，并披露未知的碳来源或覆盖范围。 | 柴油用量、燃料性质、适用因子或直接清单证据 | 归一化前的直接化石源二氧化碳质量，单位 kg | `ipcc-2006-mobile-combustion`; `ipcc-2019-solid-waste-disposal` |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| `receipt_and_cohort_coverage` | 接收净质量和资格 | 在取平均前确定填埋单元和批次定义。核验所有计入的部分具有资格、接收和填埋证据。保留所有拒收、暂扣、退回和再次送交的载荷，并说明跨期分配及不确定性。 | 场址授权和标准、衡器核验、关联的载荷、填埋及处置证据，以及经对账的质量台账 |
| `delay_and_uncertainty` | 填埋气、水体排放和封场后维护 | 区分填埋期间、观测期及外推长度。记录实测及估算部分、缺口、组分适用性、单元间及期间差异、假定的捕集和氧化及火炬销毁覆盖，以及模型未来剩余部分的不确定性。清单时间范围与适用的影响评价时间范围分别披露。 | 情景和因子来源、时间匹配的填埋气和水量实测、封场后维护记录及重要假设的敏感性 |
| `exchange_coverage` | 资源与排放清单 | 识别流卡未列示的实际场址流。将有证据的重要燃料、试剂、维护材料、空气污染物、水体组分和废物流分别记录为原子交换，可取得时核实流身份。记录所有遗漏或未解决的重要交换。区分有证据的无交换、缺少观测、归属不明和未检出。 | 表计和分析覆盖、各项排放证据、排放途径、适用的表征覆盖和质量说明 |

采用场址实测量，对剩余时段采用有依据且有记录的估计。所引资料未给出上述场址特定用量的可迁移数值范围，也未确立通用的火炬销毁率、水体排放负荷、产气量或清单时间范围。

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `verify_service_and_basis` | 要求一项 1 kg 服务输出，并另列普通剩余垃圾交换。核验场址卫生填埋类别、接收资格、衡器称重方法及所有计入质量对应的唯一凭证与填埋关联。检查时间窗口、单元与分母一致性，标记闭合缺口和保管异常。 | `unsd-cpc3-notes-2025`; `ea-landfill-waste-acceptance` |
| `verify_route_and_release_fates` | 核验接收方和转移、实际的直接排放及其环境隔室，以及仅采用火炬燃烧的填埋气路线。标记声称的能源或其他共产品产出、以设备能力为依据的抵扣、仅凭转移或监测浓度推断的水体排放，以及对同一时段和途径同时使用模型及直接观测所造成的甲烷双计。 | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `verify_gas_and_horizon` | 要求生成、捕集、氧化、销毁、旁路和排放采用一致的甲烷质量基准。标记超出观测的物理范围或声明的模型边界的流、无证据的零值、不相容的覆盖范围，以及缺少观测期、清单时间范围或不确定性披露的数据集。 | `ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring` |
| verify_flare_and_nitrogen_basis | 核查有据的火炬运行、排口计量基准、归属质量和互不重叠的路径。核查实际直接水排放、实测分析物和兼容的原生质量基准。总氨氮结果不能单独确立 NH4+ 排放，空气或水监测浓度也不能单独给出排放质量。适用排放证据缺失或路径重叠标记为不完整。 | ea-lftgn05-flare, ea-landfill-leachate-monitoring |
| `verify_study_use_and_coverage` | 核实归属、资产和封场后维护覆盖、转移连接以及各组分的单独身份，并披露校验限制。未解决的重要排放、缺失路线、资产或封场后维护负荷会实质影响预定比较时，暂缓比较。 | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 用于以相同卫生填埋、计量渗滤液并仅采用火炬燃烧路线处置的等效普通非危险市政剩余垃圾，且地理、组分、技术、清单时间范围和覆盖具有适用性。 |
| excluded_use | 废物产生或收集清单、危险或医疗废物、其他填埋路线、废物能源回收声明、法规合规评估，以及依赖未解决的重要覆盖问题或清单时间范围不同的比较。 |
| required_metadata | 参考限定要求、场址和单元、接收净质量和填埋期间、凭证、材料组分、路线和保管责任、观测期和预测时段、清单时间范围、封场后维护、分配、排放及资产覆盖。 |
| required_quality_disclosure | 时间和空间代表性、表计及分析不确定性、计算和外推假设、未检出值处理、实际或估计的交换、有证据的无交换、未解决的缺口及敏感性。 |
| update_trigger | 接收废物、填埋单元或法律标准、填埋气回收或火炬燃烧路线、渗滤液接收方或排放、可用的场址证据、重要分配，或模型时间范围和关键参数值发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | 联合国统计司，[《产品总分类 3.0 版释义》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，2025 年 6 月 30 日，第 513–516 页 | 卫生填埋处置及相邻服务分类。 |
| ea-landfill-waste-acceptance | official_guidance | 英国环境署，[《接收符合要求的废物》](https://www.gov.uk/guidance/landfill-operators-environmental-permits/accept-the-right-waste) | 当地接收资格、已接收载荷及异常处理的证据实例。 |
| ipcc-2019-solid-waste-disposal | method_factor | 政府间气候变化专门委员会，[《2019 年修订版》第 5 卷第 3 章《固体废物处置》](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_3_Ch03_SWDS.pdf)，第 3.2.1 至 3.2.3 节及第 3.7 节 | 一阶衰减、废物组分、延迟产生甲烷、捕集与氧化以及不确定性。本前景研究将国家清单方法用于有日期的场址批次。 |
| ea-landfill-performance-monitoring | official_guidance | 英国环境署，[《监测并报告填埋场环境绩效》](https://www.gov.uk/guidance/landfill-operators-environmental-permits/monitor-and-report-your-performance) | 场址渗滤液、火炬与填埋气监测证据，以及环境监测、运营和封场后维护的区分。 |
| ea-lftgn05-flare | official_guidance | [英国环境署，LFTGN 05 封闭式填埋气火炬监测指南，表 2.1、第 5.1–5.4 节和附录 1](https://assets.publishing.service.gov.uk/media/5a7e4e21e5274a2e8ab47286/LFTGN05.pdf) | 列明火炬 CO 和以 NO2 计的 NOx，说明排放质量计算中浓度和体积基准的相容要求。采用实际场址适用数据。 |
| ea-landfill-leachate-monitoring | official_guidance | [英国环境署，LFTGN 02 填埋场渗滤液、地下水和地表水监测，表 7.4 和附录 13](https://assets.publishing.service.gov.uk/media/5a7ece0840f0b62305b8349c/LFTGN02.pdf) | 区分直接排放口和环境监测点，记录以 N 计的氨氮。可采用的物种或汇总量取决于有据的分析范围。 |
| ea-landfill-surface-gas-monitoring | official_guidance | 英国环境署，[LFTGN 07《填埋气表面排放监测》](https://www.gov.uk/government/publications/monitoring-landfill-gas-surface-emissions-lftgn-07) | 填埋场表面甲烷实测的面积和时间覆盖证据。 |
| ipcc-2006-mobile-combustion | method_factor | 政府间气候变化专门委员会，[《2006 年指南》第 2 卷第 3 章《移动源燃烧》](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf)，第 3.3 节 | 非道路机械耗油和二氧化碳核算以及因子的适用性核验。 |
