---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-aquaculture
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 养殖网箱网衣区段原位机械清洗委托服务

## 1. 范围与适用性

本 PCR 适用于在明确且在营的鱼类养殖场，对仍固定于养殖网箱的既有网衣上一个已标定区段，单独委托开展的机械清洗。该网衣未使用杀生剂。客户继续控制网衣、网箱和养殖鱼。承包方获准进入指定作业区段，交付的服务以客户的首次验收记录为凭。区段须具有可核实的面积及作业前状态记录。取得可关联至该区段的网衣资产或采购记录，以核实未使用杀生剂，并以作业记录确认本次服务的机械清洗性质。 [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

联合国统计司的 CPC 3.0 释义将与鱼类养殖场和孵化场相关的支持服务纳入子类 86154。苏格兰海洋养殖公司记录了另行聘请承包方原位清洗，以及针对每张网衣编制的维护台账。苏格兰政府区分了场内网衣仍固定于网箱的机械清洗和独立陆上设施的洗网作业。这些资料支持服务类型和较窄的适用范围。具体合同、网衣状态、实际作业范围及验收结果以本次订单的记录为准。 [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

排除对鱼类养殖场或孵化场整个生产单元的受托运营、捕捞渔业支持服务、另行委托的陆上清洗、新网衣制造和安装、网衣更换或修补、独立检验、化学处理、消毒及生物处理。本 PCR 的服务功能为对既有资产开展维护，涉及实际作业的环境清单核算。 [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-aquaculture |
| classification_refs | CPC 3.0 水产养殖支持服务中的较窄范围。见清单及 unsd-cpc3-2025。 |
| covered_products | 单独委托对仍固定于养殖网箱、未使用杀生剂的既有网衣指定区段进行机械清洗。 |
| excluded_products | 养殖场整体运营、捕捞渔业支持、拆卸后在陆上清洗、新网衣供应或安装、资产修补或更换、独立检验、化学处理、消毒及生物处理。 |
| representative_product | 单一养殖场工单中，已验收且区段面积经核实的原位清洗服务环境清单核算对象。 |
| production_route | 确认服务订单和资产、归集调运及作业、核实清洗覆盖面积，然后由客户首次验收。 |
| market_state | 网衣保持原位并由客户控制。服务在指定养殖场首次验收并记录时交付。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成单独委托的养殖网箱网衣指定区段原位机械清洗，且网衣未使用杀生剂。 |
| How much | 对 1 m2 经核实、无重复且已首次验收的网衣表面积提供清洗服务。 |
| How well | 符合工单中有关区段、覆盖范围和完工的验收要求，且该区段的作业前状态和验收记录可关联。 |
| How long or cycle | 自可归属该工单的调运起，至客户首次书面或电子验收止，包括关联的验收前返工。 |
| reference_flow_link | net_cleaning_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 养殖网箱网衣区段原位机械清洗委托服务 |
| 参考流属性 | 面积 `93a60a56-a3c8-19da-a746-0800200c9a66` |
| 参考单位组 | 面积单位组 `93a60a57-a3c8-18da-a746-0800200c9a66` |
| 参考单位 | m2 |
| 必填限定信息 | 工单及承包方角色, 养殖场及网箱编号, 网衣及区段编号, 既有网衣仍固定且未使用杀生剂的证据, 实际安装几何及面积口径, 作业前状态, 注明日期的覆盖证据, 验收标准及首次验收面积和记录, 观测期, 作业及返工覆盖, 共享资源归属, 普通残余物的保管及去向, 证据缺口 |

实测网衣面积用于量化服务产出。网衣全程为客户的既有资产。面积属性与单位组记录支持所用量纲和单位。发布原生数据集前，须确认服务流身份及其流属性兼容性。 [unsd-cpc3-2025; ssf-dunstaffnage-eiar]

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_area | net_cleaning_service | 面积 | m2 | 对首次验收的各区段，沿装设后的网衣表面确定其单面面积。采用实测区段边界，或采用与完工记录已核对的实测安装几何。按网片边界围成的面积核算，计入网孔。剔除网片外部空隙、未作业或未通过验收的区域，以及同次作业的重复或重叠区域。即使双侧均有作业证据，同一物理区段也只计一次。 [ssf-dunstaffnage-eiar; sintef-net-condition-2012] |
| area_traceability | 区段几何及覆盖范围 | 面积 | m2 | 保存尺寸或面积的实测值、原始单位、形状和计算方法、区段边界版本、覆盖记录、不确定性及审核结果。仅有网箱名义面积、设备运行时间或无法核实的作业轨迹时，暂不出具按面积归一化的结果。 |
| site_quantities | 可归属的资源投入和实际残余物 | 原生交换流属性 | 各流所用单位 | 保存原始读数，只换算一次。必要时将 kWh 乘以 3.6 转为 MJ，将 L 除以 1000 转为 m3。体积转质量时采用与计量口径匹配且有据可核的密度。湿固体质量以实测毛重减去容器实测皮重。 |
| matched_service_basis | 全部清单 | 原生交换流属性 | 各流所用单位 | 采用同一匹配批组的正值首次验收面积 Q（m2），归一化各交换流可归属的原生单位数量 A_i。保留未结工单、失败尝试、返工和经证实的零量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定养殖场的既有未使用杀生剂网衣仍固定在网箱上，有可单独识别的工单和已标定区段，且留有资产和作业前状态记录。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 水产养殖支持服务的较窄范围，由承包方交付指定的网衣清洗作业。 |
| recursive_input_rule | 以既有网衣、网箱及过往维护记录作为起始状态证据。每项实际分包服务仅引用一次，并与对应前景实测投入核查重叠。 |
| upstream_dataset_requirement | 连接可归属的外购公用工程、实际耗材、可归属运输及有据可核的残余物运输和处理。网衣原始生产和养殖场一般运营归入各自的产品系统。 |
| disclosure | 记录场址、网箱、区段、工单、网衣状态及资产控制、作业路径、观测期间、几何、关联的覆盖和验收、可归属运输和公用工程、返工、残余物保管及清单缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order_gate | net_cleaning_job | 纳入可归属的调运、准备、受托现场作业、验收核验及记录，以及验收前返工。相关撤场、有记录的残余物交接及后续处理负荷，可归属时计入该订单。服务产出以客户首次有记录的验收为交付关口。 | unsd-cpc3-2025; ssf-dunstaffnage-eiar |
| b_customer_asset | 既有网衣和养殖场 | 记录客户资产和作业授权，保持网衣原位并由客户控制。既有网箱和网衣质量不作为服务投入或产出的交换流。与该清洗作业无关的养殖活动及后续维护订单分别记录。 | unsd-cpc3-2025; ssf-dunstaffnage-eiar; scot-net-washing-2024 |
| b_residual_fates | 普通残余物 | 将单独收集的普通湿固体和单独留存的清洗废水分别追溯至实际保管和接收记录。直接排放须有数量、成分身份和受纳环境介质的证据。明确披露未知去向或未计量数量。网衣上原有物质或两次状态观测的差值均不能量化实际排放。 | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| net_cleaning_job | 网衣原位委托清洗及验收 | required | 指定场址的独立机械清洗工单，既有网衣仍固定且未使用杀生剂，区段已标定且首次验收面积可核实。 | foreground | net_cleaning_service |

### 过程：网衣原位委托清洗及验收（`net_cleaning_job`）

使用工单、区段和事件编号关联覆盖、交通运输、资源、验收及物料去向。确有其他燃料品种、耗材、运输服务、废弃物或直接排放时，按各自证据新增独立交换流。交换流身份待核实时，使用第 8 节的现场台账。

#### 输入

##### 产品流

###### 外购电网电力（`grid_electricity`）

采用与作业时段同步且供电来源明确的电表读数。共享用电按有据可核的用电负荷分配。自发电在活动台账中单列。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配服务批组的可归属实测用电量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ec-pef-primary-data

###### 专用或共用资产作业供应的船用柴油（`marine_diesel`）

仅对有凭证的服务交通及作业记录上游燃料供应，一次计入实际燃烧量及独立证实的可归属未燃烧损失。分别记录实际燃烧量和损失去向。在台账中区分设备和船舶。外购承运服务数据已覆盖燃料时，承运服务整体仅计一次。

- 选定流：船用柴油
- 流属性/单位：质量 / kg
- 数量规则：可归属实际燃烧船用柴油及独立证实的可归属未燃烧损失（kg） / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ec-pef-primary-data; ipcc-mobile-combustion

###### 外供自来水（`tap_water`）

如有自来水用于本作业，计入可追溯的实际供给量。对水源和水量能够核实的实际取水单独核算。区分供水、留存清洗废水和未计量循环水。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：匹配服务批组的可归属实测供水量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ec-pef-primary-data

###### 纳入清洗设备用合成酯液压液（`synthetic_ester_hydraulic_fluid_in`）

仅纳入已记录且实际用于可归属原作业的专用或辅助液压回路的合成酯液压液。核实实际品级及领用记录。其他经核实配方须采用自己的身份。排除未使用结转及设备服务已含的供应。

- 选定流：纳入清洗设备用合成酯液压液
- 流属性/单位：质量 / kg
- 数量规则：归属供应液压液 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_job_hydraulic`
- 来源：`ssf-dunstaffnage-eiar`；`epa-hydraulic-fluid-types`

##### 基本流

###### 从海域实际取用的海水（`withdrawn_seawater`）

核算有水源、取水记录和实测外部取水量的海水取用。循环量、所处环境的水量及无法核实的取水量不得作为实测取水量。

- 选定流：从自然海域取用的海水
- 流属性/单位：体积 / m3
- 数量规则：匹配服务批组的可归属实测取水量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ssf-dunstaffnage-eiar; ec-pef-primary-data

#### 输出

##### 产品流

###### 已验收的网衣原位清洗服务（`net_cleaning_service`）

使用既有固定网衣经核实的首次验收面积，去除重叠覆盖。以作业记录证明服务交付。

- 选定流：养殖网箱网衣区段原位机械清洗委托服务
- 流属性/单位：面积 / m2
- 数量规则：1 m2
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：unsd-cpc3-2025; ssf-dunstaffnage-eiar

##### 废物流

###### 单独留存的湿网衣清洗固体（`wet_net_residue`）

只记录实际留存并交付给有记录接收方的普通湿固体。记录湿态、皮重、批次及接收方。尚无交接证据的物料继续列在暂存台账中。

- 选定流：送处理的养殖网衣清洗湿固体
- 流属性/单位：质量 / kg
- 数量规则：匹配服务批组的有据可核湿固体质量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ec-netwash; scot-net-washing-2024

###### 单独留存的网衣清洗废水（`retained_washwater`）

采用有证据的独立留存并交付处理的液体体积。已包含在湿固体质量中的液体不再计入。与接收方核对交接量。

- 选定流：送处理的养殖网衣清洗废水
- 流属性/单位：体积 / m3
- 数量规则：匹配服务批组的有据可核转交体积 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：scot-net-washing-2024

###### 移交接收方的废合成酯液压液（`spent_synthetic_ester_hydraulic_fluid`）

仅纳入边界内可归属设备实际移出、单独收集并交经核实接收方的废液。留存液、回收存量、混合洗水及经独立证实的环境损失保持互斥。仅采用实际质量和经核实配方。

- 选定流：移交接收方的废合成酯液压液
- 流属性/单位：质量 / kg
- 数量规则：归属终端废液压液 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_job_hydraulic`
- 来源：`ssf-dunstaffnage-eiar`；`epa-hydraulic-fluid-types`

##### 基本流

###### 纳入网衣清洗燃料燃烧排放的化石二氧化碳（`carbon_dioxide_fossil_air`）

边界内化石燃料燃烧有据可核时，使用可归属该作业的实测值，或使用经审核、与燃料类型及数量基准匹配的排放因子。区分直接燃烧与上游供油数据集。已计入分包服务的排放不得重复计算。

- 选定流：排向空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：匹配服务批组的有据可核、可归属的化石二氧化碳质量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：ipcc-mobile-combustion

###### 纳入网衣清洗燃料燃烧排放的生物源二氧化碳（`carbon_dioxide_biogenic_air`）

仅用于实际燃烧燃料中有记录的生物源碳，采用匹配组分因子或可辨来源实测。化石、合计实测与另计分项保持互斥。未经核实的组成或来源保留未解决。

- 选定流：纳入网衣清洗燃料燃烧排放的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接燃料生物源 CO2 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_flows`
- 来源：`ipcc-mobile-combustion`；`epa-net-cleaning-mobile`

###### 纳入网衣清洗燃烧源排放的甲烷（`combustion_methane_air`）

按实际发动机类别、牌号及控制使用适用活动量因子或实测质量。区别推进与独立设备。保留记录的碳来源覆盖，不按混配体积推定甲烷来源。生物源项分开。

- 选定流：纳入网衣清洗燃烧源排放的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属直接燃烧 CH4 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_flows`
- 来源：`ipcc-mobile-combustion`；`epa-net-cleaning-mobile`；`ipcc-net-cleaning-stationary`

###### 纳入网衣清洗燃烧源排放的氧化亚氮（`combustion_nitrous_oxide_air`）

采用有证据的排放实测或匹配实际燃料、设备、控制和工况的因子。将排向空气的质量及实际发动机源项与水或生物过程分开。

- 选定流：纳入网衣清洗燃烧源排放的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属直接燃烧 N2O kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_flows`
- 来源：`ipcc-mobile-combustion`；`epa-net-cleaning-mobile`；`ipcc-net-cleaning-stationary`

###### 直接排向海水的可归属悬浮固体（`net_cleaning_suspended_solids_to_sea`）

仅用于边界内作业独立证实直接排向海水、海洋介质相容且源项负荷实测的干悬浮固体质量。分开捕集固体、留存液及开阔水域本底。网衣状态或环境颗粒体积读数不能确定释放干重。

- 选定流：直接排向海水的可归属悬浮固体
- 流属性/单位：质量 / kg
- 数量规则：归属实测直接排放悬浮固体干 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_flows`
- 来源：`ec-netwash`；`elsheshtawy-net-cleaning-particles`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_exclusive_job | net_cleaning_job | 将可直接归属的运输、公用工程、物料、核验及关联返工归入相应工单。既有网衣和鱼均不计入服务产出及分配基准。 | unsd-cpc3-2025; ssf-dunstaffnage-eiar |
| a_shared_use | 共享交通运输、设备及计量 | 在记录支持时按工单、行程区段、电表或运行时段拆分。共享总量使用实测因果动因分配，例如各行程区段的实际用油或各工单的实测用电负荷。只有证据支持负荷相近时才可采用运行时间，并评估该假设的影响。核对各份额与总量，披露余留差额或缺口。 | ssf-dunstaffnage-eiar |
| a_residual_custody | 普通残余物交接 | 为废物管理而交付的普通留存物按废物核算。采用实际保管和处理凭证。若主张共产品或下游替代，须另外核实用途、市场及负荷核算，并在采用前独立复核适用范围。 | scot-net-washing-2024; ec-netwash |

## 8. 前景数据采集、计算与质量规则

交换流身份待核实期间，可以用现场台账确定数量及其可追溯性。依据实际工单记录判定不适用。分别标记身份待核实、计量缺失、经证实为零及有充分证据的省略。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_geometry | net_cleaning_job | 工单范围与实测几何 | 工单、网衣资产记录及区段图 | 场址、承包方、工单、网箱和网衣编号、未使用杀生剂的记录、固定状态、区段边界及版本、实际安装尺寸及形状、原始单位、局限及作业前状态 | 关联工单和资产记录。依据观测几何或实测竣工图核实区段边界范围，保留可复核的面积计算。 | m, m2，日期及时间 | 每张工单及每次区段几何修订 | 作业前几何至末次相关覆盖修订 | 指定养殖场、网箱及固定的网衣区段 | 每个几何版本的各区段只登记一次，保留用来核实首次验收面积的版本。 | 工单、采购或资产记录、实测尺寸或图件、几何方法及不确定性 |
| cp_acceptance | net_cleaning_job | 服务交付面积与返工 | 覆盖、异常及验收台账 | 工单、事件及区段编号、地图版本、日期、已覆盖面积、未作业或未通过部分、返工关联、标准和验收人、首次验收记录 | 将实际作业与对应区段图核对，验证已覆盖且已验收的几何，并将返工关联至原工单。 | m2，日期及时间 | 每次作业尝试、复核及首次验收 | 声明批组内的全部作业尝试，含未结工作和另有日期标识的后续独立订单 | 与工单相同的养殖场及网衣区段 | 同一工单取验收区域并集，然后对符合条件的工单求和。失败及重复事件仅进入作业和成本记录。 | 带版本区段图、作业和异常记录、签署或可追溯的电子验收凭证、异常说明 |
| cp_power_water | net_cleaning_job | 外购电力、外供用水及实测海水取用 | 计量表和服务资源台账 | 工单和支路编号、来源记录、起止读数与时间、覆盖区间、水源及用水类别、共享总量和分配动因 | 将相应计量表记录与作业时段配对，核对支路与总供应量，并以实证的工单活动分配共享用量。 | kWh, m3, h | 每个可归属计量时段及供应源变更 | 匹配批组的准备、作业、核验及关联返工 | 场内设备及可归属的配套资产 | 按资源汇总直接计量与有证据支持的共享分配量。供应水、实际取水和内部循环分别记录。 | 计量表核查、原始读数和时间、发票、活动及分配台账 |
| cp_travel_fuel | net_cleaning_job | 燃料耗用及服务交通运输 | 领油、运输及作业记录 | 工单、资产和行程区段编号、运输方式、起讫点、距离、行程及运行时间、实际发动机和安装类别及工况、牌号和混配、供应和燃烧量、未用退回、已记录未燃烧损失及去向与库存、承运发票及所含负荷 | 以交付和库存记录或专用计量表核对耗油。用实测动因追溯调运、撤场及共享行程，并核查外购运输已包含的内容。 | kg, L, km, h | 每个行程区段、领油记录及共享作业区间 | 可归属行程及服务事件，含关联返工 | 已明确的场址、调运起点及有记录的行程边界 | 每个区段和燃料用量只分配一次。校核分配份额与实测总量，并保留独立购买运输标识。 | 行程日志、燃料和库存记录、实测分配基准及承运发票 |
| cp_residual_custody | net_cleaning_job | 留存的普通固体和液体废物 | 废物保管、库存和接收台账 | 工单及载荷编号、废物身份、湿毛重和实测皮重或实测体积、库存状态、交接日期、接收方和去向、处理确认 | 按各自计量基准记录独立普通废物流，关联交接记录和处理证据，核查留存库存与实收量差异。 | kg, m3，日期及时间 | 每次称量或计量、盘点及交接 | 各作业来源批次直至有实际接收记录或仍未结清的暂存状态 | 指定养殖场、临时保管点及有记录的接收方 | 独立汇总实际转交的网衣湿固体和单独留存液体。库存或保管未明的保持未结。 | 秤具或表计核查、实测皮重、发运及转移凭证或收据、接收方确认 |
| cp_direct_flows | net_cleaning_job | 实际直接空气及海水交换 | 源项专项实测、去向及因子记录 | 工单、设备或排口、发动机安装类别或实际接收介质、区间和工况、品级和掺混、实际活动量、可用控制及技术证据、物种、介质、方法及不确定性、直接或捕集状态 | 将排放或直接水体排放时段匹配实际合格工单及相容源项、单位和方法。存在独立可归属排口时实测排放浓度及匹配体积，或采用独立可辩护的实测负荷。 | kg、m3、日期及源项专项活动单位 | 每个可信的有记录源项及时段 | 同一已结案合格网衣清洗批次 | 实际声明资产及经核实的受纳介质 | 每参考流 | 核实工况、捕集或直接去向、化石与生物来源及方法基准；缺失或矛盾的时段保留未解决。 |
| cp_job_hydraulic | net_cleaning_job | 实际液压液供应和收集废物 | 设备、产品、用量及废物交接记录 | 工单、设备及液压回路、实际液品牌号和配方、存量、领用及退回、加注和排出质量、回收量、移交及接收方、实际泄漏及到达介质、供应方覆盖 | 将收货及设备记录关联实际纳入工况，对账独立测得的投入、收集及终端去向 | kg 或经核实密度的体积 | 各事故、发放及处理时段 | 匹配的验收面积批次及可归因撤场 | 实际纳入设备及单独接收方 | 每参考流 | 废液存量与交接不重复，不由液体失衡推定环境接收。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_first_accepted_area | net_cleaning_service | 同一工单内取唯一标定且首次验收的网衣单面区域并集，再对符合条件的工单面积求和得到 Q。Q 须大于零。 | 实测几何, 验收覆盖叠加结果, 首次验收及异常台账 | 批组 Q，单位 m2 | ssf-dunstaffnage-eiar; sintef-net-condition-2012 |
| c_reconcile_jobs | 匹配批组及返工 | 锁定批组工单及首次验收记录。上述工单的尝试和最终通过验收的关联返工投入仅累加一次。保留未结工单，并对无产出的已结尝试单列。披露其负荷归属，有证据表明失败作业服务于本批组时，将其实际可归属负荷纳入分子。 | 工单, 尝试及验收编号, 未结作业和资源台账 | 项目期间可追溯的分子和分母范围 | ssf-dunstaffnage-eiar |
| c_shared | 共享燃料、运输及公用工程 | 将直接用量与共享实测总量乘以该工单有记录的因果动因份额所得用量相加。核实已分配和未分配份额合计与总量一致。 | 直接读数, 共享实测总量, 工单动因及总动因数值, 计量时段 | 各实际交换流可归属的资源量或运输量 A_i | ssf-dunstaffnage-eiar |
| c_net_job_fuel | marine_diesel 及独立证实的发动机用油 | 分油品核对期初库存及收货量与期末存量、未使用退回或转拨、实际燃烧量及另有证据的损失。上游供应一次计入归属燃烧量及未燃烧损失。单独追溯实际损失去向并注明无关工况、结转及未分配差额。外购完整服务仅链接匹配工况和交换。 | cp_travel_fuel、专用及共用记录、实际损失与外购范围 | 按品级及工况区分的燃料供应和实际燃烧原始 kg | ipcc-mobile-combustion; epa-net-cleaning-mobile |
| c_net_job_exhaust | 各项可归属燃烧排放 | 以实测物种原始质量汇总，或以匹配源项活动量乘专项因子，并覆盖不重叠发动机和工况。CO2 使用实际燃烧量及经核实的碳来源。针对实见推进及辅助发动机、独立固定发电或泵、移动设备及道路行程匹配适用技术和活动量单位。不默认将重质燃料油 CH4 或 N2O 因子移用于船用轻柴油。核实负荷、实际燃烧、控制与工况及化石与生物源覆盖。缺失物种和无支持源项报告为未解决，不填缺省零值。 | cp_travel_fuel、cp_direct_flows 及有记录的直接实测或匹配燃烧基准 | 按 Q 归一化前各归属排放物种的原始 kg | ipcc-mobile-combustion; epa-net-cleaning-mobile; ipcc-net-cleaning-stationary |
| c_job_hydraulic_fates | synthetic_ester_hydraulic_fluid_in 及 spent_synthetic_ester_hydraulic_fluid | 对账存储与设备期初质量加收货量与期末质量、退回、单独终端废物及有记录的排放或损失。内部转移和保留的回收物仍属内部。实际合格供应和领用或可归属维护份额仅一次分配，独立称量核实的单独移交废物。匹配实际材料品级、回收存量、独立场外服务及真实损失去向。 | cp_job_hydraulic、物料及设备装量台账和去向凭证 | 按 Q 归一化前独立归属液压液供应及终端废物 kg | ssf-dunstaffnage-eiar; epa-hydraulic-fluid-types |
| c_normalize | 已计量交换流 | 将原始量换算为记录采用的原生单位后，将 A_i 除以正值 Q，仅归一化一次。服务产出为 1 m2。分子缺失或分母无法核实时保留结果为不可得。 | 匹配的 A_i, Q 及核实的换算关系 | 每 1 m2 已验收服务的原生交换流单位数量 | ssf-dunstaffnage-eiar |
| c_residual_and_release | 有记录的非燃烧废物和直接水交换 | 湿固体用毛重减实测皮重，单独计量移交液体体积。对经核实直接进入海水的源，采用归属实测干基组分质量，或在相容基准下逐物种及区间用排放 m3 × 匹配代表浓度 mg/L × 0.001 得到质量。仅在同一实测基准支持且独立证实随入的环境本底量时扣除。捕集物料、留存存量、其他入流及实际开放排放互斥。不以环境沉降体积、网衣状态差或试验规程推定损失及排放比例。 | 皮重、称量、实测体积、源项样品或另有证据的质量以及接收方和捕集记录 | 按 Q 归一化前实际归属移交量及直接排放负荷，未解决组分单列 | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012; elsheshtawy-net-cleaning-particles |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_service_scope | 适用性和验收 | 核实单独委托范围、指定的固定且未使用杀生剂的既有网衣区段、观测的作业前状态及受托工作的首次验收。 | 工单与发票或合同、养殖场登记和网衣资产证据、受控区段图、作业报告及签署或可追溯的电子验收 |
| q_geometry | 已验收网衣面积 | 核实面积几何、原始单位及面积口径，将几何版本与已验收面积匹配，并至少独立复算工单总量，剔除重叠和不合格区域。 | 实测尺寸或核实图件、区段与验收对照表、面积计算表及误差范围记录 |
| q_matched | 资源和返工 | 保留尝试、验收、不合格及未结状态。将资源时段和分配动因与批组匹配并披露重大数据缺口。 | 已核对的表计、作业和燃料日志、分配基准、关联异常和未配对记录 |
| q_residual | 废物保管和直接排放 | 以现场证据验证数量、保管及实际接收去向，直接排放须有相应成分的证据。未计量数量或未确认去向标记为待解决。 | 皮重和表计记录、库存及接收凭证、经检验的直接计量或适用因子、去向及证据登记 |
| q_native | 原生模型和下游比较 | 核实各原生流、属性、单位及方向与有证据的交换一致。比较时匹配面积口径、服务验收、初始状态、作业路径及清单覆盖。 | 原生流身份记录、匹配的属性与单位组、申报的路径和验收元数据以及完整性审核 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 每张工单 | 若合同为养殖场整体运营，区段或未使用杀生剂的状态无法核实，网衣被拆卸后运往陆上作业，或作业合并了无法独立区分的范围外处理，则判定不适用。核查场址、指定网衣区段及首次验收是否可识别。 | unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar |
| v_area | 参考流和批组 | 以唯一、实测、首次验收的网衣单面面积复算正值 Q。标记名义尺寸、无证据的面积和重复覆盖。Q 或首次验收无法核实时，暂不出具按面积归一化的结果。 | ssf-dunstaffnage-eiar; sintef-net-condition-2012 |
| v_quantity | 输入、输出及未结作业 | 核实各量有限、非负、与批组匹配且只转换一次。核对电力和燃料，确认计入返工资源，防止运输或燃烧跨分包边界重复计入。 | ssf-dunstaffnage-eiar |
| v_residual | 普通残余物和直接交换流 | 核对流身份、单位、库存、交接及接收去向。标记计量缺失、排放成分不明及原生身份待核实。区分未计量及不适用，实测为零或确认不存在的去向均须有证据。 | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012 |
| v_native | 数据集资格 | 完整原生数据集须验证服务及交换流 UUID、相容属性及单位。披露每项证据不足的清单条目及对覆盖范围的影响。作业路径记录可在原生数据集待鉴定期间支持方法复核。 | unsd-cpc3-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 完成计量、交换流身份核实及适用的科学复核后，形成场址特定的养殖维护服务数据集。 |
| downstream_use | 在客户养殖场模型中，以有记录且边界匹配的维护工单已验收网衣面积（m2）衔接。共享公用工程、运输及处理依各自已确认的边界仅纳入一次。 |
| allowed_use | 核算单独委托开展的原位机械清洗环境清单，须匹配既有网衣状态、面积口径、场址作业路径及客户验收。 |
| excluded_use | 养殖场整体运营清单、网衣制造或修补、陆上清洗、处理绩效、许可合规、生物效应、避免排放，以及外推至无记录的网衣区域或作业路径。 |
| required_metadata | 场址、工单和资产编号、区段几何及面积口径、首次验收面积和验收覆盖、网衣状态、作业及返工覆盖、资源分配、交通运输和残余物保管。 |
| required_quality_disclosure | 计量及归属覆盖、表计和几何不确定性、遗漏时段、待核实数量及身份、方法和数据边界，以及有证据的独立处理和运输数据链接。 |
| update_trigger | 合同范围、网衣或面积口径、验收方法、场址、资源及交通运输归属、物料保管或排放证据发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《产品总分类》第 3.0 版释义，2025 年 6 月 30 日，第 464–465 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | 界定水产养殖支持服务子类，并区分养殖场或孵化场运营以及捕捞支持。 |
| scot-net-washing-2024 | official_guidance | [苏格兰政府《鲑鱼养殖网衣清洗》环境信息公开答复 EIR/202400398306](https://www.gov.scot/publications/eir-202400398306/) | 区分仍固定于网箱的场内作业与陆上清洗，并说明物料流和废水依场址而定。 |
| ssf-dunstaffnage-eiar | literature | [苏格兰海洋养殖公司《邓斯塔夫纳奇鱼类养殖场环境影响评估报告》，第 2.3.2 和 2.5.5 节](https://scottishseafarms.com/app/uploads/2021/11/Download-3-Dunstaffnage-EIA-Report.pdf) | 运营方有关原位作业的独立委托事实、网箱与网衣识别及分网衣维护记录的证据。 |
| ec-netwash | literature | [欧盟委员会 CORDIS NETWASH 项目结项报告，资助编号 32788](https://cordis.europa.eu/project/id/32788/reporting) | 证明在有记录的作业路径中存在物料单独收集和留存的情况，不提供默认留存量或排放量。 |
| sintef-net-condition-2012 | literature | [挪威 SINTEF《EcoNet 网衣附着物与清洗》，斯泰根现场初步报告](https://www.sintef.no/en/publications/publication/1268551/) | 区分网衣作业前后观测状态。状态观测不能确定实际物料回收或排放。 |
| ec-pef-primary-data | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I，产品环境足迹方法](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELLAR%3A867f763f-01d7-11ed-acce-01aa75ed71a1) | 利用可追溯的表计、采购和供应记录建立场址特定的公用工程及运输活动数据。 |
| ipcc-mobile-combustion | method_factor | [IPCC《2006 年国家温室气体清单指南》，第 2 卷第 3 章第 3.5 节](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 核查航行直接燃烧排放量的实际燃料品种及活动量与适用因子是否匹配。本 PCR 不规定默认因子。 |
| epa-hydraulic-fluid-types | handbook | [美国环保署《环境可接受润滑油》，EPA 800-R-11-002，第 2 及 5 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100DCJI.TXT) | 识别合成酯及其他不同液压液配方和路径。清单依据实际标签、设备及去向证据。 |
| ipcc-net-cleaning-stationary | method_factor | [IPCC《2006 年指南》第 2 卷第 2 章，第 2.2.1–2.2.2 节，固定源燃烧](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | 仅用于证实为固定式且燃料及工况基准相容的发电或发动来源，与航行及移动设备独立。 |
| epa-net-cleaning-mobile | official_guidance | [美国环保署《移动燃烧源直接排放》，第 3 及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 区分实证道路和非道路燃料使用、活动量、适用温室气体因子以及分别报告的混配燃料碳来源。 |
| elsheshtawy-net-cleaning-particles | literature | [Elsheshtawy 等，《网衣清洗对大西洋鲑鳃健康的影响》，2023 年，水质及水流测量、图 5](https://www.frontiersin.org/journals/aquaculture/articles/10.3389/faquc.2023.1125595/full) | 实地取样支持随时间变化的水中颗粒物途径。实测沉降体积分数和环境观测不可作为可归属矿物或干基悬浮固体质量。 |
