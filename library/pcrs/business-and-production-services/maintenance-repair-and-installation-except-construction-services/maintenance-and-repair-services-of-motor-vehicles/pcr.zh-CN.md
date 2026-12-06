---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motor-vehicles
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 汽油乘用车车间机油及机油滤清器更换服务

## 1. 范围与适用性

本 PCR 涵盖在维修车间为一辆已明确配置的非混合动力汽油乘用车完成的一次发动机机油及机油滤清器更换。适用路线为从油底壳放油，从散装库存加注制造商认可的 SAE 0W-20 机油，更换旋装式机油滤清器，且每次更换放油螺栓密封垫圈。以美国版 2022 款 Honda Civic 四门轿车的 2.0 L 汽油发动机版作为路线解释的示例。其他配置须由制造商明确规定相同的保养路线，并提供适用零件、机油规格和验收证据。

CPC 3.0 小类 87141 涵盖机动车定期预防性保养和日常维护，也涵盖发动机大修、车身维修等其他服务。更换机油和滤清器属于维护服务，本 PCR 的路线只覆盖该小类的一部分。联合国统计司说明另外排除翻新轮胎（36120）、轮胎零售服务（62281）及机动车技术检验服务（83444）。[来源：`unsd-cpc3-87141`]

综合保养可包含适用工项。该工项应单独识别并核算。仅补加机油、仅换油、冲洗或仅抽吸换油、独立检验、维修、道路救援、车身作业、部件大修以及混合动力、电动或柴油车辆的作业均超出本路线。更换后的油位和渗漏检查属于更换服务本身。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motor-vehicles |
| classification_refs | CPC 3.0 87141（narrower） |
| covered_products | 按所声明的放油和加注路线，为一辆已识别的非混合动力汽油乘用车完成的车间机油及旋装式机油滤清器更换 |
| excluded_products | 仅换油或补加、冲洗或仅抽吸换油、独立检验或维修、其他动力系统及综合保养中的其他工项 |
| representative_product | 为一辆搭载 2.0 L 汽油发动机的美国版 2022 款 Honda Civic 四门轿车完成并验收的一次机油及机油滤清器更换 |
| production_route | 进场接收 → 从油底壳放油并拆下旧滤清器 → 更换密封垫圈和滤清器并加注散装机油 → 功能检查和车辆交付，同时分类收集拆下的物料 |
| market_state | 具有车辆配置和验收准则记录的已验收车间保养服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 更换指定车辆的机油、机油滤清器和放油螺栓密封垫圈，使发动机恢复规定的润滑工作状态 |
| How much | 对一辆已识别车辆完成并验收一次更换 |
| How well | 按适用的制造商规程核对机油和零件的适配性，确认最终油位以及滤清器和放油螺栓处均无渗漏。记录规程要求的保养提示更新和完工签认。 |
| How long or cycle | 从车间接收车辆至验收和交付的一个工单周期，包括归属废物至首次有据交接的车间管理。记录保养触发条件及里程表读数。 |
| reference_flow_link | `accepted_change` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的车间发动机机油及机油滤清器更换服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 车型、年款、销售市场和发动机代码；工单标识和场址；制造商规程及机油指定黏度等级和认可规格；机油与更换件标识；保养触发条件和里程表读数；散装加注和放油路线；开工以及验收或交付；最终油位和渗漏检查结果；适用的提示复位状态；组合工项及车间共用资源核算基准；废物收集去向和观测期 |

参考流按服务次数计量。客户车辆质量、工时、机油升数和行驶距离均为活动描述。导出为 `Item(s)` 时保持同一数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_completed` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 最终检查通过后，每个唯一且已验收的机油及滤清器更换事件计一次。同一车辆同一保养事件的重复单据或重新开启的工单仍归入原事件。使用 cp_order 的验收数量作为归属交换量的分母。 |
| `oil_mass` | fresh_oil, used_oil | 质量 | kg | 各油流分别按净质量报告。采用校准后的净称重，也可将实测体积乘以同一油流在相同温度下的密度。新机油产品规格表中的密度不能用于换算实测废机油体积。 |
| `electricity_basis` | workshop_electricity | 能量 | kWh | 使用电表计量值或同一车间计量期内有证据支持的分摊用电量。设备运转时间应作为活动数据保留。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在役车辆进入车间进行计划内机油及滤清器更换，车上仍有原机油和滤清器 |
| starting_condition_role | foreground_start |
| product_classification_scope | 适用的非混合动力汽油乘用车从油底壳放油，加注散装 SAE 0W-20 机油，并更换旋装式滤清器和放油螺栓密封垫圈 |
| recursive_input_rule | 将适用工项与综合保养中其他工项分开。外包阶段作为已明确范围的服务投入，同一阶段不重复计入自营车间清单。 |
| upstream_dataset_requirement | 关联实际使用的润滑油和更换件供应、范围内的入场物流及归属燃油和电力供应。扩展前景清单时，对各废物流关联有记录的后续运输和处理。 |
| disclosure | 声明车辆和发动机、制造商规程、车间和观测期、负荷计量与分摊、废物收集点和流向、排除的资本设备以及未关联的背景过程。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `workshop_gates` | oil_change | 纳入接车、保养所需的预热、放油、拆下旧滤清器和垫圈、加油和更换、功能检查、归属的清理及交车。纳入该工项引起的燃油、电力消耗和排放，包括检查不可缺少的发动机运行。记录车辆入场时的工况，排除客户来程及无关运转。 | honda-civic-2022-oil |
| `installed_materials` | oil_change | 新机油、滤清器和垫圈领用且用于适用工项即计入，无论由谁提供。客户车辆及车上原有物料定义进场状态。它们此前的生产和使用、交车后日常驾驶、独立维修及客户出行均超出本服务边界。记录流出的废机油和拆下部件。 | honda-civic-2022-oil |
| `waste_custody` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | 纳入归属的车间内收集、分类、暂存及向首个接收方交接。交车之后发生的后续收运、处理和回收，也按有证据的路径在关联过程中建模。车间输出记录各废物流的实物交接量，不以处理或回收抵扣代表该数量。废物分类和管理遵循适用司法辖区的规定。 | epa-used-oil |
| `operations_boundary` | oil_change | 纳入归属的车间运行，将实际辅助能源、耗材、包装、废物和直接排放逐项列入清单。本运行数据画像排除固定车间建筑和保养设备的资本资产。随模型边界披露该排除项及任何独立纳入的资本模块。 |  |
| `check_engine_emissions` | service_gasoline, fossil_co2, biogenic_co2, methane, nitrous_oxide, carbon_monoxide | 记录保养导致的发动机启动、预热、怠速或工位内移动车辆引起的燃油和直接尾气排放。使用与活动和车型相符的记录或测量。上游燃油生产保留在燃油供应过程中。适用的其他污染物逐项列示，并记录证据缺口。 | epa-mobile-combustion; epa-moves-idling |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| oil_change | 适用的车间机油和滤清器更换及车辆交付 | required | 已识别的适用车辆、完整且已验收的工项及有记录的废物交接 | foreground_production | 每参考流 |

### 过程：适用的车间机油和滤清器更换及车辆交付（`oil_change`）

#### 输入

##### 产品流

###### SAE 0W-20 乘用车发动机机油（`fresh_oil`）

记录用于加注、润湿密封垫及检查补加的散装机油产品和批次。流描述应包括指定黏度等级和认可规格。

- 选定流：SAE 0W-20 乘用车发动机机油
- 流属性/单位：质量 / kg
- 数量规则：实际消耗净量，包括加注取料后归属于该工项的损失。按对应车型的标称加注量检查，保留实测用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`

###### 旋装式发动机机油滤清器（`new_filter`）

识别适配零件编号，计数实际安装或返工消耗的滤清器。

- 选定流：旋装式发动机机油滤清器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：零件领用量减未使用退回量，与工单核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`

###### 发动机放油螺栓密封垫圈（`new_washer`）

识别适配的密封垫圈，计数实际安装或消耗的数量，包括返工耗用。

- 选定流：发动机放油螺栓密封垫圈
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：零件领用量减未使用退回量，与工单核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`

###### 车间低压电力（`workshop_electricity`）

纳入工位及实际举升、排风和照明使用的归属电力。保留电网区域、供电电压，单独记录专项计量的现场发电。

- 选定流：车间低压电力
- 流属性/单位：能量 / kWh
- 数量规则：直接计量电量加上共表剩余电量中有依据的归属份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 保养作业发动机运转用汽油（`service_gasoline`）

记录客户车辆在保养作业中额外消耗的汽油，包括验收检查，识别牌号及化石或可再生组分配比。

- 选定流：保养作业发动机运转用汽油
- 流属性/单位：质量 / kg
- 数量规则：采用有记录的耗油量，或将有据的发动机对应工况耗油率与实测持续时间结合估算，必要时采用该油流的密度。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`; `epa-mobile-combustion`; `epa-moves-idling`

###### 未使用的纤维素车间擦拭布（`dry_wipe`）

实际使用一次性纤维素擦拭布时计入。已证实的其他材料或可复用清洗路线单独建模。

- 选定流：未使用的纤维素车间擦拭布
- 流属性/单位：质量 / kg
- 数量规则：适用工项中领用并消耗的擦拭布净干质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 机油滤清器瓦楞纸板包装盒（`filter_carton`）

供应商或零件数据集未包含该包装时，对进场纸盒单独列项；若供应商已包含包装，则记录其内含的进场包装份额。

- 选定流：机油滤清器瓦楞纸板包装盒
- 流属性/单位：质量 / kg
- 数量规则：实测净质量，或按包装件数乘核实后的抽样单件净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已完成的车间发动机机油及机油滤清器更换服务（`accepted_change`）

记录检查和交车后结清适用工单工项。本卡对应定量参考。

- 选定流：已完成的车间发动机机油及机油滤清器更换服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`

##### 废物流

###### 收集的废发动机机油（`used_oil`）

纳入油底壳排出的游离机油以及在车间从拆下滤清器分出的游离液体。记录废液身份以及水分、燃油稀释或其他污染。

- 选定流：收集的废发动机机油
- 流属性/单位：质量 / kg
- 数量规则：归属同组工单的游离液体收集净量，与暂存罐库存和交接量核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-used-oil`

###### 废旋装式发动机机油滤清器（`used_filter`）

按记录的沥油状态计量实际交接的废滤清器。仍保留在滤清器中的残油计入该废物流质量。

- 选定流：废旋装式发动机机油滤清器
- 流属性/单位：质量 / kg
- 数量规则：实际沥油后滤清器的实测净质量，扣除转入废液流的游离机油和容器皮重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`; `epa-used-oil`

###### 拆下的发动机放油螺栓密封垫圈（`used_washer`）

将密封垫圈实物与滤清器、散装废油和其他车间废料分开，报告材质和去向。

- 选定流：拆下的发动机放油螺栓密封垫圈
- 流属性/单位：质量 / kg
- 数量规则：单独称重，或将有记录的废弃件数乘以同零件、同状态的代表性实测单件质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`honda-civic-2022-oil`

###### 沾油的纤维素车间擦拭布（`oily_wipe`）

产生时记录。保留在擦拭布上的残油计入该废物流净质量，回收的游离液体仅计入废机油流。

- 选定流：沾油的纤维素车间擦拭布
- 流属性/单位：质量 / kg
- 数量规则：分类收集的归属废擦拭布在收集点的净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-used-oil`

###### 废弃机油滤清器瓦楞纸板包装盒（`filter_carton_waste`）

产生时将流出车间的包装盒记录为废物流，不论进场包装单独供应还是已包含在零件数据集中。

- 选定流：废弃机油滤清器瓦楞纸板包装盒
- 流属性/单位：质量 / kg
- 数量规则：归属适用工项的废包装盒净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

##### 基本流

###### 排入空气的化石源二氧化碳（`fossil_co2`）

记录保养导致的发动机运转产生并排入空气的化石源二氧化碳。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：使用实测的化石源份额，或按适用方法基于有记录的燃油消耗量和化石碳含量计算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion`

###### 排入空气的生物源二氧化碳（`biogenic_co2`）

有记录的可再生燃料组分产生生物源二氧化碳时单独报告。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：实测或计算的生物源份额，并保留燃料碳来源证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion`

###### 排入空气的甲烷（`methane`）

采用适配发动机类型、燃料和运转工况的方法或测量，单独记录甲烷。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：直接测量，或以保养作业活动量乘适用的甲烷排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion`; `epa-moves-idling`

###### 排入空气的一氧化二氮（`nitrous_oxide`）

单独记录一氧化二氮，与观测到的发动机和活动匹配。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：直接测量，或以保养作业活动量乘适用的一氧化二氮排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion`; `epa-moves-idling`

###### 排入空气的一氧化碳（`carbon_monoxide`）

产生时采用适配的测量，或采用与实测发动机和运转工况相符且有记录的污染物专用方法。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：实测或经模型计算的一氧化碳质量。缺少适用方法时保留证据缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `single_service` | accepted_change | 将直接归属的资源和排放全部计入适用工项。依据工单分项、电表和库存记录细分综合保养。同组工单中相容的归属返工和失败尝试纳入负荷，但只计入最终验收的服务数量。 | ghgp-product-allocation |
| `shared_operations` | workshop_electricity | 首先按直接计量细分运行用电。对单独核对后的共用表计剩余部分，依据具有因果关系的驱动量分摊：设备采用实际运行时长和负荷；服务同类工位且负荷稳定的照明或排风支路，可用工位占用时间。记录匹配期间、归属范围内的分子、覆盖所有用户活动的分母、与总表读数的闭合核对，并在驱动量适用性不确定时分析敏感性。 | ghgp-product-allocation |
| `discarded_material` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | 本废物输出画像将车间工项负荷计入保养服务，并保留废物处理链接。目的地、收运费用或废料收入本身不能证明产生了制造共产品，也不构成替代抵扣依据。研究若将回收的二次材料作为共产品，须声明并论证单独的回收边界，一致核算处理环节并披露所用分配方法和敏感性。 | epa-used-oil; ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

本表规定工单组核算所需的车间测量值和证明文件。交换层面的正式采集协议须以已核实的 Tiangong 流标识为基础。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | oil_change | accepted_change | work_order | 匿名工单和车辆标识；车辆和发动机配置；保养触发条件、里程表读数和到场工况；组合工项；检查和交车；返工或终止状态 | 将车辆、保养事件及适用的工单工项与检查和完工记录核对。重开工单、返工和重发单据归入原事件，只计其最终验收。单独记录组合保养中无关的工项，其他条件合格但已中止的作业仅计入工作负荷。 | item | 每项工单 | 完整的同组工单 | 声明的车间和保养配置 | 每参考流 | 签认或数字结清的工单、检查台账及去重后的验收数量 |
| cp_oil | oil_change | fresh_oil | dispensing_record | 时间；工单；产品、黏度等级、认可规格和批次；领用净重或体积和温度；密度证据；有记录的退回或损耗 | 逐工单称重或读取经校准的散装加注设备读数，包括检查后的补加和密封垫润湿。将领用量与期间库存变化及无关工单核对。 | kg | 每次加注，按期盘存 | 与 cp_order 相同的工单组观测期 | 散装加注设备和纳入的工位作业 | 每参考流 | 加注设备校准记录、供应批次和库存核对 |
| cp_parts | oil_change | new_filter; new_washer | parts_record | 工单；零件编号；适配性；领用和退回件数；返工耗用件数 | 将零件领用与实际安装及有效退回记录关联，核对同组工单的实际使用数量。 | item | 每项工单或返工 | 与 cp_order 相同的工单组观测期 | 适用工项使用的零件 | 每参考流 | 制造商规格、零件库存和工单核对 |
| cp_energy | oil_change | workshop_electricity | meter_record | 电表标识；读数和边界；供电区域和电压；设备运行时长和负荷；工位占用时间；其他共表用户 | 将分表读数及共用部分与同期总表核对。实测驱动量记录应覆盖本组工单和共用部分的所有使用者。 | kWh | 每班次或计量期 | 与 cp_order 相同的工单组观测期 | 声明的电表、设备和纳入的工位 | 每参考流 | 电表校准、驱动量适用性与分摊闭合核对 |
| cp_engine | oil_change | service_gasoline | engine_activity_record | 工单；发动机技术、工况和燃料配比；保养引起的启动次数、模式和时长；燃油量或耗油率及其依据 | 区分到场行驶、无关作业与新增发动机运行。采用实测燃油量或有记录的发动机控制日志，并核对耗油率与观测活动的适配性。 | kg | 每次归属的发动机运转 | cp_order 工单组内由保养导致的运行活动 | 车间内的适用车辆 | 每参考流 | 带时间戳的观测记录，可追溯的燃油计量或使用的耗油率依据 |
| cp_consumables | oil_change | dry_wipe; filter_carton | consumable_record | 材料；净重或数量及抽样质量；工单；退回或废弃；上游内含的包装范围 | 逐项计量或抽样。核对领用、退回和废弃量，检查上游包装覆盖范围。 | kg | 每批耗材和适用工单 | 与 cp_order 相同的工单组观测期 | 发放到适用工项的耗材 | 每参考流 | 净称重记录、材料标识、供应商范围及库存 |
| cp_waste | oil_change | used_oil; used_filter; used_washer; oily_wipe; filter_carton_waste | waste_chain_record | 废物流；来源工单或实测的工单组份额；沥油状态或污染情况；空容器和毛重；期初期末净库存；交运日期；接收方和确认的处理方式 | 分类收集，逐流记录净质量。交接跨工项或跨期间时，依据接收凭证和称重单核对各项贡献及暂存罐或收集箱库存。以转移和接收证据支持去向关联。 | kg | 每次收集与转移，按期盘存 | 将暂存的期初期末库存与 cp_order 工单组对齐 | 声明的废物收集站、纳入的收集容器及接收边界 | 每参考流 | 抽样依据、衡器校准、库存台账、转移单据和接收记录 |
| cp_exhaust | oil_change | fossil_co2; biogenic_co2; methane; nitrous_oxide; carbon_monoxide | exhaust_record | 物质及排放介质；发动机、燃油及碳来源；启动、怠速或移动活动；排放控制技术；物种实测质量或适用因子与单位 | 采用直接测量、适用情况下有记录的燃料碳计算，或以有记录的活动量结合经验证的工况因子。记载方法范围限制、缺失物质和未确认的碳来源。 | kg | 每次监测运行或代表性发动机及工况测试 | 与 cp_engine 相同的归属运行和工况 | 车间内适用作业引起的发动机运行 | 每参考流 | 方法校准和适用性、活动日志及因子来源文件 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | 所有清单行 | 将同一场址和配置的可比观测工单组中某一交换的归属总量除以唯一验收工单的正数计数 J。相关返工及失败尝试的负荷保留在适用分子中。采用归属期间总量除以 J，或直接采用已按参考流表示的数量，仅归一化一次。实质不同的路线分开记录，或说明分层加权合计的依据。 | cp_order; 匹配的交换记录 | 每参考流的交换数量 | ghgp-product-allocation |
| `density_and_fill_check` | fresh_oil, used_oil | 用同一油流在记录温度下的 kg/L 密度乘以实测 L 体积取得 kg 质量，或直接净称重。美国版 2022 款 Honda Civic 四门轿车 2.0 L 发动机说明书将连同滤清器一起更换的标称加注量列为 4.2 L，该数值仅用于对应配置的加注量合理性核查。结合工单调查差异并采用实测数据。分别识别有证据的进场前损耗、残留油和已收集的损失，并记录剩余不确定性。 | cp_oil; cp_waste; 适配的车型规格 | 相同参考基准上的新机油和废机油质量 | honda-civic-2022-oil |
| `custody_reconciliation` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | 逐流依据净转出量加期末库存减期初库存核对同组工单实际净产生量，再扣除有据的外部流入；已计量的损失和流间转移作为独立核对项列示。使用全车间共用箱罐时，根据可比工单独立实测的贡献量对已核对的总量分摊。滤清器沥出的机油仅计一次液体，滤清器内残留油仅计入对应废滤清器质量。 | cp_waste; cp_order | 相同参考基准上的分类废物数量 | epa-used-oil |
| `shared_electricity` | workshop_electricity | 将直接归属的 kWh 与剩余共用 kWh 乘以该工单组驱动量份额的结果相加，再除以验收工单数。分摊剩余用电前扣除已由分表计量的部分。无法证实因果驱动量时，将未闭合部分标为不完整。 | cp_energy; cp_order | 每参考流的 kWh | ghgp-product-allocation |
| `direct_exhaust` | fossil_co2, biogenic_co2, methane, nitrous_oxide, carbon_monoxide | 采用各物质实测质量，或先将实际保养活动量与相符的工况因子关联，再汇总。采用燃料碳核算法时区分化石来源和生物来源，并记录换算依据。每种物质单列为空气排放。以道路行驶距离为基准的因子不适用于只有怠速记录的静止试机。 | cp_engine; cp_exhaust; cp_order | 每参考流的各物质 kg 数量 | epa-mobile-combustion; epa-moves-idling |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_change | 验收要求已匹配的车辆和适用规程、确认的机油和零件、最终油位合格、滤清器或放油螺栓处无未处理渗漏、完成适用的提示更新并验收。检查缺失或失败的工单不得计为完工输出。 | cp_order; cp_oil; cp_parts |
| dq_mass | fresh_oil, used_oil, used_filter | 核对暂存和库存期间、毛重及净重、密度适用性、作业与工单组的匹配、滤清器及游离液体质量的互斥性，标记异常或缺失记录。客户车辆入场时已有机油存量，新机油消耗与排出的废机油不必相等。 | cp_oil; cp_waste |
| dq_custody | 所有废物输出 | 确认废物流状态、废物去向和接收证据，未确定处理路线时记录相应覆盖缺口。回收声明须有实际处理证据。 | cp_waste |
| dq_scope | 所有清单行 | 记录无法取得的因子、缺失的提供方或流身份、不发生的条件交换及其适用性判定。零值须有记录支持，数据缺失须单独标识。 | 工单、电表、保管交接及提供方记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_service` | accepted_change | 核对 1 item 的规定验收服务、一个适用工单工项及通过的油位和渗漏检查，核实机油及滤清器均已更换。拆分综合保养的工项，确认服务次数独立于金额、车重、工时或机油升数。 | honda-civic-2022-oil |
| `validate_denominator` | 所有清单行 | 核查声明工单组的验收数量为正，观测期一致，返工和共表份额的处理以及全部清单均采用同一服务分母。确认服务单位导出为 Item(s) 时无需数值换算。 | ghgp-product-allocation |
| `validate_waste` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | 将收集重量、沥油状态、保管交接和接收去向与进料及库存记录核对。检查滤清器残油与游离机油是否重复计量。未经证实的处理或废物分类适用性保留为缺口。 | epa-used-oil |
| `validate_foreground_gates` | oil_change | 核查车辆进场条件、工项作业和直接运转活动、交车、自营和外包分界及有记录的背景接口和排除项。拒绝使用未限定工项的综合维修足迹或无证据的回收抵扣。 | unsd-cpc3-87141; honda-civic-2022-oil; ghgp-product-allocation |
| `validate_exchange_identity` | 所有清单行 | 声明清单覆盖关联之前，确认实际流和提供方身份。核查分列的流类型和污染物、尚未计量的适用交换、单位和库存换算，以及任何未经核实的供应方或下游关联。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | workshop_engine_oil_and_filter_change_service |
| downstream_use | 乘用车使用阶段或车间服务模型中已明确的维护组成部分 |
| allowed_use | 针对声明的汽油车辆配置，一次可比且已验收的车间机油、滤清器及垫圈更换 |
| excluded_use | 车辆完整寿命、CPC 87141 全部服务、综合维修合同、独立技术检验、机油制造或再生产品环境绩效 |
| required_metadata | 参考限定信息、匹配的场址和观测期、分母、分摊、直接发动机运行模式、燃油及电力供应、废物流状态与保管交接及去向、提供方关联与边界披露 |
| required_quality_disclosure | 加注和废物质量计量方法、库存闭合核对、缺失交换流身份或因子、配置限制、处理证据及排除项适用性 |
| update_trigger | 发动机或保养规程、机油规格或包装路线、车辆动力系统、零件、燃油、电力系统以及废物去向发生变化，或者新证据改变共用负荷分摊结果 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87141 | official_guidance | 联合国统计司，《CPC 3.0 说明》，2025 年 6 月 30 日版，小类 87141，印刷页 467–468。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 维护服务纳入范围、小类的更广范围和官方排除项 |
| honda-civic-2022-oil | handbook | Honda，《2022 款 Civic 四门轿车车主手册》美国版，推荐发动机机油及更换发动机机油和机油滤清器，印刷页 660、664–666。https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT202222OM/enu/AT202222OM.PDF | SAE 0W-20 示例车型、机油和零件更换、2.0 L 发动机的标称加注量、油位及渗漏检查 |
| epa-used-oil | official_guidance | 美国环保署，《企业废油管理常见问题》，滤清器、泄漏、储存和运输相关章节。https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses | 区分沥出的游离液体与滤清器或擦拭布中的残留油，支持分类和有记录的管理。法规示例适用于美国情境。 |
| ghgp-product-allocation | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 9 章，尤其是表 9.1 和 9.2。https://ghgprotocol.org/product-standard | 过程细分、物理分摊依据及单独论证的回收处理方法。本 PCR 未做整套标准符合性声明。 |
| epa-mobile-combustion | method_factor | 美国环保署，《温室气体清单指南：移动燃烧源直接排放》，第 2、4 节。https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10199ZN.txt | 燃油和碳核算、区分温室气体、匹配活动数据。不采用默认车辆排放因子。 |
| epa-moves-idling | official_guidance | 美国环保署，《MOVES 温室气体指南》，EPA-420-B-24-023，2024 年 6 月，第 4.14 节。https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AKJW.txt | 路网外怠速活动及适用性检查，不设车间工况默认值。 |
