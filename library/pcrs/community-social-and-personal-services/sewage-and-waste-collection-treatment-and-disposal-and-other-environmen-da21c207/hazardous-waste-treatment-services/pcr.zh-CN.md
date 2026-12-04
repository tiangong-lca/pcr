---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-treatment-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 危险性无机含金属工业滤饼稳定化处理服务

## 1. 范围与适用性

本规则用于对一家设施内可单独计费或单独核算的商业稳定化处理服务开展回顾性生命周期清单核算。每次建模仅覆盖一种已经被认定为危险废物的无机含金属制造业滤饼等级及一种声明的物理状态。场址档案可将该滤饼称为工业污泥。其他形态的污泥、具有实质差异的进料特征或含水状态以及不同处理路线应分别界定范围。须有工单、合同条目或可审计的付费范围划分，证明处理阶段实际发生并可归属，且有可追溯的合格固体残余物首次签字放行记录，以进入独立核算且经授权的处置阶段。两阶段可位于同一设施。记录运营方、付费方、接收和放行时的实际占有与权属、适用的危险废物判定依据及后续废物责任。交付物为处理服务，接收的进料和产出的残余物是实体废物转移。

联合国统计司注释将减少、消除或转化危险废物的处理纳入该子类，处理可能产生可处置残余物或可回收物。本规则路线属于其中较窄的一种情形。另行分类的收集、暂存、集并、转运、最终处置和场地修复均在本服务之外。本范围也排除以回收为目的的处理、其他危险废物处理、生物处理，以及所有生物源、感染性和放射性废物流（`unsd-cpc-30-notes`）。

美国 EPA 于 2025 年 12 月公布了对一项无迁移豁免申请的拟议决定，其中描述了 Grassy Mountain 设施既有的商业处理服务，并区分了验证与填埋阶段。EPA 于 2026 年 6 月 23 日公布最终决定，附条件批准 Clean Harbors 的豁免申请，允许其在 Grassy Mountain 设施按《资源保护与回收法》C 分章获许可的第 8 号填埋单元内临时堆放四组指定的已处理危险废物，等待核实是否符合土地处置限制。该最终决定在本规则中仅用于区分该场址的临时堆放及核验与最终填埋处置。建模工单的资格和放行依据须来自适用的场址许可及实际工单记录。Clean Harbors 2025 财年年度报告区分了商业废物服务收费及在处理完成或最终处置时确认收入的情形，未提供本规则所涉等级的单独处理发票或可归属清单。本规则不规定废物代码、作业许可、配方、运行条件或合格判据（`epa-grassy-proposal-2025`、`epa-grassy-final-2026`、`clean-harbors-fy2025`）。

Grassy Mountain 提案列出四组废物可能使用的试剂。美国 EPA 对金属表面处理滤饼的实验室试验也记录了波特兰水泥等粘结剂，试验结果随废物与粘结剂而异。根据场址实际处理记录确定建模等级的稳定化处理路线及所用物料（`epa-grassy-proposal-2025`、`epa-metal-finishing-wastes-1990`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-treatment-services |
| classification_refs | 见清单中唯一的危险废物处理较窄分类引用，已接受的关系见正式映射。 |
| covered_products | 单独付费或可单独核算的单一既有危险性无机含金属工业滤饼等级的稳定化处理，至首次核实并放行合格固体残余物 |
| excluded_products | 收集运输、独立的储存与预备和转运、最终处置、修复、物料回收、生物处理或放射性废物服务，以及其他进料等级与处理路线 |
| representative_product | 以首次放行所对应的核实后合格进料原始净接收质量计量的已完成稳定化处理服务 |
| production_route | 有记录的处理阶段接收、可归属的稳定化处理与验证、签字后首次放行至独立处置阶段 |
| market_state | 经核实的付费订单中可单独计费或可审计核算、已为匹配闭合批组交付的处理服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 从接收至处理阶段首次放行合格固体残余物的已完成稳定化处理服务 |
| How much | 一组匹配闭合批次中可追溯至首次签字放行的 1 千克原始合格进料净接收量，按接收时实测含水状态计量 |
| How well | 场址适用判据和签字合格结论与残余物标识和完工记录相符。另行声明废物权属与实际占有关系或内部阶段责任，以及首次后续实际去向。 |
| How long or cycle | 从纳入所声明的处理范围并接收到首次核实放行，含可归属的待判、重复处理和合格判定资源，并完成批组核对闭合 |
| reference_flow_link | `completed_treatment_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经核实完成的稳定化处理服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址与司法辖区, 运营方及付费方, 可审计的付费处理范围, 许可与废物判定引用, 单一进料等级及物理与含水状态, 有记录的稳定化处理路线及物料, 批组标识和日期, 原始净重与皮重记录, 拆分与返工谱系, 适用的合格判定与首次签字放行记录, 残余物物态和实际去向, 实际占有与权属或内部阶段责任, 计量覆盖及异常记录 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `original_net_feed` | 参考产品与接收进料 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用实测进料净接收质量中可归属的部分。核对配对的毛重和皮重、称量配置、仪器及时间，并排除运输包装。有据可查的公吨乘以 1,000 换算，质量单位存疑时查证原始记录。共用载荷需要独立称量或独立核实其合格部分。 |
| `separate_mass_states` | 接收、残余物及库存 | 质量 | kg | 明确原始含水状态及各项废物产出的实测状态。比较湿基或干基数量时须使用对应物料分量及状态的实测含水量作有据换算。干基结果单独保留，参考量仍为原始净接收质量。不得以加入的物料、用水或残余物质量、发票质量或通用收率代替参考量。 |
| `observed_release_basis` | 基本交换与合格判定记录 | 质量 | kg | 采用实测排放质量，或能独立证实且明确数量依据、路径、介质及期间的排放质量。检验、浓度、合格结果和检出限各按自身基准保留。合格证明与物料账差额均不能用来确定基本交换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一种已完成废物判定的进料按声明的物态和含水状态称重，并纳入可独立核算的处理阶段。 |
| starting_condition_role | 接收进料为实体废物输入。废物产生、收集和入场运输均在处理边界之外。 |
| product_classification_scope | 从纳入核算的接收到首次经签字的合格固体残余物放行，包括可归属的验证、异常及支持活动。 |
| recursive_input_rule | 对拆分、内部份额、重复处理和待判记录保留父子标识。外包的同一处理活动按相符的采购服务或拆分后的承包方资源计入一次。内部移动不新增处理服务量。 |
| upstream_dataset_requirement | 按身份、供应形态、数量基准、地域和期间关联实际采购的公用资源、物料及外包服务。计入稳定化物料直至交付的上游供应负荷，运输只计一次。若上位研究涵盖危险滤饼收集、入场运输及下游处置，分别记录各阶段。 |
| disclosure | 声明起止界点、期间、责任与核验方、付费方、分类依据、实际占有和权属或内部阶段责任、同等级闭合批组和资源覆盖、合格判定及实际去向证据和数据缺口。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_distinct_service` | 处理范围 | 要求有记录且可归属的付费处理交付事项，并有建模场址为所接收等级实际完成处理的证据。资格由该场址当时适用的许可、废物判定及范围记录确定。区分打包付费服务的各阶段，仅将观察到的处理活动资源归属本服务。 | unsd-cpc-30-notes, epa-grassy-proposal-2025, clean-harbors-fy2025 |
| `first_release_cutoff` | 处理终点 | 以已识别的固体残余物首次签字合格放行、进入独立处置阶段为终点。用阶段交接或内部转移记录核实终点，并明确经授权的接收方或处置阶段。纳入至此时可归属处理的验证、重复活动、控制和待判资源。排除独立储存、收集运输、填埋放置、处置与后续管理、修复及回收。 | unsd-cpc-30-notes, epa-grassy-proposal-2025, epa-grassy-final-2026 |
| `track_unreleased_partitions` | 异常与闭合 | 接收前拒收的进料在已接收批组之外记录。追踪已接收分量的重复活动、未决待判、未合格去向及首次合格放行。每个已接收分量均有有据可查的去向后才闭合批组，包括经另行核实的不合格处置去向。另行保留未闭合批组，闭合批组包含所有可归属尝试的资源。 | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `stabilization_material_supply` | 稳定化物料与上游供应 | 生产制得的试剂须匹配实际等级、供应形态、生产和交付过程。作为产品供应的水泥窑灰采用有来源、分配和供应活动记录的窑灰供应数据。水泥窑灰若以废物身份交接并获准作为试剂使用，单列这一废物过界，并采用已声明的废物交接界点与分配约定。适用的预处理、装卸和交付只计一次。水泥窑灰与波特兰水泥采用各自的供应数据。记录水泥窑灰采用的分配或截断。缺少供应数据时保留缺口。 | epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010 |
| `separate_waste_transfers` | 残余物和环境去向 | 按各废物流、首个接收方或内部责任阶段、已确认的占有及实测质量状态记录实体废物过界。只有观察到且可归属的环境排放才作为基本交换。计划或预订接收方不能证实已发生的后续处置。 | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| stabilization_service | 稳定化处理及首次合格放行 | required | 有独立付费范围和实际完成的处理，合格接收分量与已核实的固体残余物放行相匹配 | foreground | completed_treatment_service |

本过程核算实际的处理、相关控制及合格判定活动。观察到且可归属的每种采购物料、独立能源载体、附带废物和排放各用单独的已识别交换表示，配有证据和相符单位。未观察到的重要交换视为缺口。证实无交换须保留覆盖证据。公开案例不提供本范围的代表性资源耗用量、残余物收率或排放范围。

每种实际使用的稳定化物料均按实际供应形态和物料身份单独建模，包括返工时的追加用量。按 `cp_reagent_lots` 核实适用性后采用以下流卡，各项分子按 `net_stabilization_material` 计算。其他有据可查的试剂各设独立的已识别交换。采购制剂按供应时的形态计量，现场配制所用物料按单独记录的过界输入核算。

### 过程：稳定化处理及首次合格放行（`stabilization_service`）

#### 输入

##### 产品流

###### 外购电网电力（`treatment_grid_electricity`）

匹配场址电力记录，采用直接计量或有据可查的共用表计分摊归属处理批组。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的表计电量 kWh 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-ilcd-inventory-2010

###### 外购过程水（`treatment_process_water`）

计入所声明的过程水供应的实测用量，包括首次处理或返工时在场内加入的水。其他有记录的水源另行核算。采购制剂自带的水计入该制剂。

- 选定流：外购过程水
- 流属性/单位：体积 / m3
- 数量规则：可归属的实测体积 m3 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 作为产品供应的水泥窑灰（`stabilization_cement_kiln_dust`）

供应和批次记录证实水泥窑灰以产品身份供应并用作稳定化物料时计入。

- 选定流：水泥窑灰
- 流属性/单位：质量 / kg
- 数量规则：可归属供应态水泥窑灰净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010

###### 波特兰水泥（`stabilization_portland_cement`）

批次记录证实用波特兰水泥作为粘结剂时计入，并匹配有记录的供方和水泥等级。

- 选定流：波特兰水泥
- 流属性/单位：质量 / kg
- 数量规则：可归属供应态波特兰水泥净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-metal-finishing-wastes-1990, jrc-ilcd-inventory-2010

###### 硫酸亚铁（`stabilization_ferrous_sulfate`）

批次记录证实稳定化阶段使用硫酸亚铁时计入。记录实际水合物形态或溶液等级及有据可查的浓度。

- 选定流：硫酸亚铁
- 流属性/单位：质量 / kg
- 数量规则：可归属供应态硫酸亚铁试剂净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 多硫化钙（`stabilization_calcium_polysulfide`）

批次记录证实稳定化阶段使用多硫化钙时计入。记录供应等级及有据可查的浓度。

- 选定流：多硫化钙
- 流属性/单位：质量 / kg
- 数量规则：可归属供应态多硫化钙试剂净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 次氯酸钠（`stabilization_sodium_hypochlorite`）

批次记录证实稳定化阶段使用次氯酸钠时计入。记录供应等级及有据可查的浓度。

- 选定流：次氯酸钠
- 流属性/单位：质量 / kg
- 数量规则：可归属供应态次氯酸钠试剂净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 外购残余物符合性检测（`residual_conformity_testing`）

若运营方采购了明确界定的残余物符合性检测，按有据的已交付实验室工单归属。未建模外购检测时，单独核算内部验证资源。

- 选定流：外购残余物符合性检测服务
- 流属性/单位：件数 / item
- 数量规则：可归属的已交付实验室工单数除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

##### 废物流

###### 已接收进料（`accepted_filter_cake`）

记录单一声明等级的危险性无机含金属滤饼的原始净接收称量质量。闭合批组包含可归属处理资源但最终未合格的进料分量。

- 选定流：声明等级的危险性无机含金属工业滤饼
- 流属性/单位：质量 / kg
- 数量规则：批组原始净接收进料千克数除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 以废物身份接收的水泥窑灰（`stabilization_waste_cement_kiln_dust`）

交接记录确认水泥窑灰为废物且获准用作稳定化物料时计入。各批按过界时有据可查的身份建模，与原始接收滤饼分开，并按 `cp_reagent_lots` 追溯。

- 选定流：废水泥窑灰
- 流属性/单位：质量 / kg
- 数量规则：可归属接收态废水泥窑灰净质量 kg 除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010

#### 输出

##### 产品流

###### 已完成处理服务（`completed_treatment_service`）

按唯一匹配的首次放行所对应的原始进料质量计量已完成服务。所放行物料另用独立废物交换表示。

- 选定流：经核实完成的稳定化处理服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：unsd-cpc-30-notes, epa-grassy-proposal-2025

##### 废物流

###### 合格固体残余物（`released_solid_residual`）

记录首次签字放行至独立处置阶段时的残余物实测净质量，并注明其实际物理和含水状态。

- 选定流：声明进料等级经处理后已放行的合格固体残余物
- 流属性/单位：质量 / kg
- 数量规则：已放行残余物净质量千克数除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

###### 不合格固体残余物（`nonqualifying_solid_residual`）

若不合格固体残余物转至有独立记录的废物接收方，记录实测净质量及观察到的实际去向。内部重复处理记入台账，无对外交接。

- 选定流：声明进料等级经处理后不合格的固体残余物
- 流属性/单位：质量 / kg
- 数量规则：已转出处理阶段的不合格残余物净质量千克数除以 Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-grassy-proposal-2025, jrc-ilcd-inventory-2010

##### 基本流

场址证据支持直接排放时，按各已识别物质及接收环境介质分别记录。采用处理边界内的实际排放记录。纳入管理的废水及转给接收服务的其他废物另行记录。危险进料分类及残余物合格结论均不能单独证实基本排放。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `attribute_before_normalizing` | 共用处理、储存或处置资源 | 先识别处理阶段直接计量的数量和期间。剩余共用量按观察到且具有物理因果关系的计量、设备使用或活动动因分配，各活动均使用同一完整资源池与期间。记录总量守恒，说明其他重大分配方案的敏感性。无法支持归属时，标记覆盖不完整。费用证明商业范围，不能替代实物活动量。 | clean-harbors-fy2025, jrc-ilcd-inventory-2010 |
| `retain_failed_burdens` | 失败尝试及服务分母 | 闭合批组中所有范围内尝试的负荷均须保留，包括未通过的检测、重复活动，以及最终转至不合格废物接收方的已接收材料。仅将服务量计入与首次合格放行匹配的原始进料分量。 | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `waste_output_no_credit` | 残余物和其他产物的引入 | 残余物作为废物转移，不得给其分摊共产品份额或抵扣替代产品负荷。以回收为目的的服务或独立可销售回收产物会改变适用性，须另行建模。 | unsd-cpc-30-notes, jrc-ilcd-inventory-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

下列独立协议规定了场址所需的最少证据。身份尚未确定的交换无正式协议关联。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_scope | stabilization_service | 商业范围和废物资格 | 订单、适用授权和接收记录 | 设施, 辖区, 适用日期, 废物判定, 声明等级与状态, 付费方, 订单条目或有据的付费范围划分, 阶段标识, 责任方 | 核对签署订单及付费范围、场址获准范围、已接收废物判定与实际阶段记录。 | 记录 | 每项工单及范围变更 | 各已接收工单的实施时间 | 声明设施和处理阶段 | 各文件保留唯一工单、等级及阶段键。 | 文件实际修订版本及独立的阶段归属证据 |
| cp_mass_lineage | stabilization_service | 净接收量及匹配物料分量 | 批次、称量、库存及拆分台账 | 接收标识和时间, 物态与含水状态, 毛重及皮重或净重, 秤标识, 对应质量单位, 父子标识, 分量依据, 移动及期初期末在制量 | 按批次对应称重票据和库存事件，核对车辆或容器配置及皮重。发生拆分或合并时保留可追溯的原始份额。合并后出现不同结果时，仅将原始进料计入有证据的分量，未匹配的份额保留为未决。 | kg | 每个入场批次及每次物料移动 | 从接收到批组闭合 | 合格等级及处理边界 | 每个已接收批次只划分一次原始净重，闭合前保留全部状态。 | 秤的核验、配对记录、独立的质量依据和互不重叠的分量 |
| cp_release_fate | stabilization_service | 合格判定与废物交接 | 已签署完工、放行和废物单据 | 进料和残余物批次对应, 合格记录及结果, 适用判据引用, 日期和核验人, 首次放行标识, 残余物净重及含水状态, 重复和失败事件标识, 接收方和占有 | 将实际处理活动对应至场址合格证据及签字放行或独立的不合格去向。核实首次接收方取得占有或内部责任转移。 | kg 与记录 | 每次处理尝试、判定和交接 | 从首次可归属活动至批组闭合 | 处理终点和首次独立核算的去向 | 每个合格进料分量只计一次合格放行，独立核对不合格及未闭合路径。 | 匹配的合格判定、重量、放行签名、废物记录及经核实的接收方 |
| cp_resources | stabilization_service | 可归属的资源及实验室工作 | 表计、库存、发票和活动记录 | 资源身份, 供方, 原单位, 时间, 表计或库存标识, 期初期末数量, 已交付检测工单, 阶段及动因范围, 实测资源池与不确定性 | 读取同一期间表计数量，以及有证据的库存领用或已交付服务记录。按完整资源池和观察到的活动动因核对共用量。 | 各资源原记录单位 | 每个匹配期间及每项领用或检测 | 含所有批组处理尝试和合格判定事件 | 处理阶段及有关共用服务 | 归一化前将各交换归属至闭合批组。保留观察到的独立阶段份额及未解决份额。 | 表计范围、库存一致性、归属证据及完整资源池总量 |
| cp_reagent_lots | stabilization_service | 稳定化物料身份及用量 | 供应规格、接收及库存台账、批次领退料记录 | 物料和供方或来源, 等级和形态, 适用的浓度或含水量, 供应身份, 物料批号, 日期, 期初库存, 收货与调拨, 领料与未用退料, 期末库存, 实测投加量, 领料前后各项损耗的数量和发生位置, 批组归属和去向记录, 原始进料及处理批次标识, 处理尝试及残余物标识, 单位与换算依据 | 按物料批次核对批次投加记录、领料及未用退料。将首次和重复处理分别关联原始进料分量及残余物或去向记录。按匹配期间核对库存，保留结转和差额。对有记录的损耗，按 cp_environment_fates 追溯废物去向或直接排放证据。 | 供应态 kg，保留原记录单位 | 每次接收、领料、退料、投加或损耗及每次库存结算 | 所有可归属首次和重复处理至批组闭合 | 处理边界及其对应库存池 | 按物料、等级和状态核对，再一次性归属至闭合批组。分别标明其他阶段或批组的份额、对外退回量及未决数量。 | 供应规格或废物交接记录、称重或投加计量记录、签字批次日志、库存核对、相匹配的谱系及有据可查的损耗归属和去向 |
| cp_environment_fates | stabilization_service | 其他废物和基本排放 | 排放监测及残余物转移记录 | 流或物质身份, 数量及单位, 介质或接收方, 事件及日期, 来源活动, 观察或估算依据, 覆盖及不确定性 | 对照场址直接排放观察记录和转移废物实际接收记录，核实服务归属与接收路径。 | kg 或相容的原记录单位 | 每个监测期间或废物过界事件 | 与归属的处理活动同期 | 处理阶段排放及首次有记录的废物去向 | 仅对同一原子交换及同一参与范围内可比记录求和。区分缺口与观察后确认的不存在。 | 监测覆盖、相容的身份及单位、有记录的去向和不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_original_intake` | 接收进料 | 用经核实的秤净重或配对毛重减去皮重得出各原始进料净质量。单独称量的包装仍计入时才扣除。按原始接收含水基准换算为 kg。 | cp_mass_lineage, 经核实的净重或毛重与皮重记录 | 按各接收标识得到的原始净接收量，单位 kg | jrc-ilcd-inventory-2010 |
| `qualified_feed_q` | 已完成处理服务 | Q 为闭合批组中互不重叠且关联唯一首次签字合格放行的已接收分量的原始净重千克数之和。核对各其余分量至有证据的最终核算状态。Q 必须为正。 | net_original_intake, cp_mass_lineage, cp_release_fate | 按原始进料净接收基准计算的 Q，单位 kg | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `net_stabilization_material` | 各项稳定化物料 | 净领用量等于该批组首次及重复处理的领用量减去实测未用退库量。以实际投加量加有记录的领料后损耗核对净领用量。交换量的分子为净领用量加有据可查且可归属本批组的领料前库存或搬运损耗。领料后损耗已纳入净领用量。有证据归属其他阶段或批组的份额予以排除。对匹配库存池，将期初库存、收货、调入与期末库存、净领用、调出、退回供方及领料前损耗核对。返工追加试剂只计一次，内部循环保留原始进料谱系。采用记录的供应态 kg，或以有据可查且符合实际物料形态的密度将体积换算为质量。未明确归属或去向的损耗与无法解释的差额均记录为缺口。 | cp_reagent_lots, cp_mass_lineage, cp_environment_fates | 按物料、供应身份及形态归属的 kg | jrc-ilcd-inventory-2010 |
| `inventory_per_kg` | 处理清单 | 各项独立归属的批组交换总量除以 Q，得到每 1 kg 参考流的交换量。各分子保留原记录的交换基准。参考产品量为 1 千克。 | qualified_feed_q, net_stabilization_material, cp_resources, cp_release_fate, cp_environment_fates, 可归属的进料和各交换总量 | 每 1 kg 参考流的交换量，并保留原分子单位 | jrc-ilcd-inventory-2010 |
| `material_closure` | 实物质量和去向台账 | 在可比基准上，将原始接收进料、稳定化物料净用量、单独加入的水、其他物料输入和期初在制量与有记录的废物、直接物料流出及期末在制量核对。以有据可查的密度将水量由体积换算为进入质量台账的量。单列实测状态改变、存留物料及核对差额，按计量与覆盖不确定性复核。无法解释的差额保留为缺口。 | cp_mass_lineage, net_stabilization_material, cp_resources, cp_release_fate, cp_environment_fates | 经核对的实物台账，明确未解决量和覆盖范围 | jrc-ilcd-inventory-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_paid_and_applicable | 范围及阶段身份 | 对实际工单确认可区分的付费服务、适用许可及合格进料状态。 | 历史工单及范围分配、废物判定、场址范围引用 |
| dq_unique_release | 功能单位 | 重建包括全部重复活动的分量完整谱系，并要求每个计入的原始进料分量有一份核实后的首次放行。 | 批组台账、称重票据、签字合格判定与交接记录及异常台账 |
| dq_paired_coverage | 资源和物料证据 | 使各单位、期间及实际范围与闭合批组一致。分别披露未结数量、检出限、未测的重要流及已证实的不存在。 | 原始记录、平衡和计量覆盖、不确定性及缺口台账 |
| dq_reproducible_attribution | 共用量 | 保留实测直接数量、已观察的因果权重及守恒的共用资源池，重大情形下提供敏感性。 | 表计与库存台账、各阶段动因记录及可复核的计算过程 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `reject_wrong_service_boundary` | 适用性 | 无法证实付费处理阶段、声明的合格等级、适用场址许可或处理实际完成，或建模终点包括处置或其他排除服务时，适用性校验不通过。 | unsd-cpc-30-notes, epa-grassy-proposal-2025, clean-harbors-fy2025 |
| `check_reference_and_closure` | 参考与批组 | 要求唯一的进料分量、可比单位与原始质量状态、合格放行匹配、有据的去向闭合及正值 Q。重复尝试、拒收物料、未闭合库存和残余物重量不增加 Q。 | epa-grassy-proposal-2025, jrc-ilcd-inventory-2010 |
| `check_reagent_accounting` | 稳定化物料 | 要求各处理批次均有实际用料的证据，并核对与原始进料及残余物记录相连的投加、未用退料、损耗、库存和重复处理用量。核实可归属的领料前后损耗均只计入一次且去向有记录。核对各输入的供应形态、供应身份和上游数据。缺少物料、供应、损耗归属或去向证据时，覆盖结论未定。Q 仍按与首次合格放行匹配的原始净接收进料质量计算。 | epa-grassy-proposal-2025, epa-cement-kiln-dust-1993, jrc-ilcd-inventory-2010 |
| `check_coverage_and_fates` | 交换覆盖与证据 | 核对分子和分母对应批组、仅归属处理的范围及资源池守恒。每项重大废物转移必须有去向记录，每项基本排放必须有明确介质和质量依据。身份、归属、质量平衡或去向存在重大未解决缺口时，校验结论未定。 | jrc-ilcd-inventory-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按合格进料原始净接收千克数计量的门到门处理服务清单 |
| downstream_use | 同一场址特定的二级数据集，用于已披露的废物管理链中的处理阶段 |
| allowed_use | 等级和辖区相符、付费处理有据、服务终点相容，并具备完整谱系和资源核算 |
| excluded_use | 通用危险废物处理代理、其他废物流或过程、技术选择、废物认定、授权或处置凭证、完整废物管理链的替代表示 |
| required_metadata | 场址、研究期间、付费范围、等级与物态、接收基准、主管权限、Q 和分量闭合、合格判定与事件标识、实际占有或内部核算与下游去向范围 |
| required_quality_disclosure | 原始进料和残余物质量基准，实际用料及经核对的数量和供应边界，原始及分摊数量，返工和异常，覆盖和不确定性，重要排放与转移，不可外推的数量、身份与证据缺口 |
| update_trigger | 等级、物态或制度、范围或终点、合格判定记录、计量方式，或资源归属与去向证据发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，第 513–516 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515) | 第 515 页规定危险废物处理概念、可能产生的残余物以及独立的处置子类。相邻条目区分收集、预备、储存和其他废物服务。 |
| epa-grassy-proposal-2025 | official_guidance | [美国 EPA 关于 Grassy Mountain 的已公布提案，90 FR 61356，第 61358–61359 页](https://www.govinfo.gov/content/pkg/FR-2025-12-31/pdf/2025-24134.pdf#page=3) | 第 IV.A.3 节说明四组废物可能使用的处理试剂，第 IV.A.5 节说明验证、重复处理与独立填埋处置。建模等级的实际用料须由场址记录证明。 |
| epa-metal-finishing-wastes-1990 | literature | [美国 EPA《金属表面处理废物的表征与处理》，EPA/600/2-90/055，1990 年 11 月](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RQQ6.TXT) | 第 6 节稳定化／固化试验，第 74–79 页和表 29–35，记录金属表面处理废物采用不同粘结剂的实验室试验，包括对 Amerock 滤饼采用波特兰水泥的试验。试验结果仅为相应等级的案例证据。 |
| epa-cement-kiln-dust-1993 | official_guidance | [美国 EPA《提交国会的水泥窑灰报告》，1993 年 12 月，第 3 章第 3.0 节](https://archive.epa.gov/epawaste/nonhaz/industrial/special/web/pdf/chap-3.pdf#page=2) | 说明收集的水泥窑灰是水泥生产残余物，区分销售或转交利用与厂内管理和处置。用于区分水泥窑灰与生产制得的波特兰水泥的供应。 |
| epa-grassy-final-2026 | official_guidance | [美国 EPA 对 Grassy Mountain 无迁移豁免申请的最终决定，2026 年 6 月 23 日，91 FR 37319](https://www.govinfo.gov/content/pkg/FR-2026-06-23/pdf/2026-12544.pdf) | 记录附条件豁免的范围：已处理危险废物在最终填埋处置前，可在已获许可的第 8 号填埋单元临时堆放，等待核实是否符合土地处置限制。建模工单须有对应的许可、放行及清单证据。 |
| clean-harbors-fy2025 | literature | [Clean Harbors 公司 2025 财年 10-K 年度报告，附注 3 技术服务](https://www.sec.gov/Archives/edgar/data/822818/000082281826000009/clh-20251231.htm) | 公开历史披露表明商业废物服务收费及所用采购订单或协议，并区分在完成、处置或转交第三方时确认收入。建模工单自身须证明付费处理归属。 |
| jrc-ilcd-inventory-2010 | handbook | [欧盟委员会联合研究中心《ILCD 手册：生命周期评价通用指南详解》，2010 年](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 生命周期清单的边界、采集、质量和物理归属原则。 |
