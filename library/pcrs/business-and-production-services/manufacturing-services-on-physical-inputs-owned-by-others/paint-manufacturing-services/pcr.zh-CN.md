---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.paint-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 水性丙烯酸内墙涂料委托制造服务

## 1. 范围与适用性

本 PCR 适用于使用客户拥有的预制丙烯酸成膜基料、颜料及其他主要配方投入的实物批次，按单独计费的订单分批制造一种规定牌号的普通水性丙烯酸内墙涂料。承制方接收并保管物料用于加工，主要投入、在制品和散装成品的所有权始终归客户。服务从有记录的订单收料开始，止于零售分装和发运前，在工厂首次经客户授权放行且净质量可追溯的合格湿态散装批次。记录单独计收的加工费，以及从收料至放行期间连续的客户所有权。[unsd-cpc3-2025; csiro-apas-toll-2025]

CPC 3.0 子类 88425 引用第 88 大类的所有权和服务费判据。ISIC 第 4 版 2022 类为涂料制造活动提供佐证。自营涂料供应归入 CPC 35110 涂料货物类，建筑物表面的涂装归入 CPC 54730。客户拥有的制成件上进行表面处理或涂装，即使单独计价，也在本 PCR 范围之外。另排除成膜基料合成、颜料制造、单独委托的配方研发或检测、单纯灌装、零售包装、分销和使用，以及溶剂型、气雾、粉末、仅用于室外、工业或特种防护涂料。用实际工单所列牌号、用途声明和安全资料确认适用性。[unsd-cpc3-2025; unsd-isic4-paint; unsd-cpc3-painting]

CSIRO 的 APAS 文件区分客户供料的委托制造和承制方自行采购原料的合同制造。Acryloc 披露实际生产水性内墙涂料、有丙烯酸内墙涂料产品，同时另行提供委托制造服务。APV 确认合同制造中存在客户供料的做法。EMCO 的公开条款涉及客户供应或拥有的物料、在制品的接收和返还，一般交付条款则可能发生所有权转移。这些来源支持产品类别和商业路径。具体订单的资格以其自身的收费、所有权、批次和验收凭证为准。[csiro-apas-toll-2025; acryloc-manufacturing; acryloc-interior-paint; apv-customer-stock; emco-toll-terms-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.paint-manufacturing-services |
| classification_refs | CPC 3.0 88425 涂料制造服务中的较窄范围。接受决定见正式映射表。 |
| covered_products | 将客户拥有的预制丙烯酸成膜基料、颜料及其他主要物料加工为一种规定牌号的普通水性丙烯酸内墙涂料并单独收费的服务。 |
| excluded_products | 自营货物销售、成膜基料合成、颜料制造、单独委托的研发或检测、单纯灌装、零售包装、分销、涂装及其他类型涂料。 |
| representative_product | 按声明的牌号版本和客户授权放行程序，以湿态散装液体交付的一种委托制造内墙丙烯酸涂料。 |
| production_route | 收料与身份核对、批次领料、预制物料分散与混合、按实际发生记录后续整理和内部返工、质量检验及首次合格散装放行。将准备、换批、清洗和残余物处理归属于实际批次。 |
| market_state | 发运前已完成的有偿加工服务，合格散装涂料在厂内可交付给其所有者。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用客户拥有的预制实物投入，完成订单规定的普通水性丙烯酸内墙涂料制造。 |
| How much | 所声明牌号首次经授权合格散装放行时，每 1 千克净湿态涂料对应的服务。 |
| How well | 符合工单批准的牌号版本及有据可查的放行要求。保存约定检查的适用方法、条件、限值和实测结果，按要求包括外观、黏度、密度或不挥发物含量等项目。记录批准角色和放行时间。 |
| How long or cycle | 从订单收料至匹配批次的首次合格工厂放行。即使交接凭证事后获得，也将相关清洗和残余物归属于起因事件。 |
| reference_flow_link | paint_toll_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格水性丙烯酸内墙涂料委托制造服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 工单和单列加工费; 主要投入身份和批号; 连续的客户所有权; 工厂和产线; 牌号及版本; 首次放行的检测方法和限值; 实测结果和授权; 唯一批次及分份; 经核实的净湿质量及去皮记录; 匹配批次集合与库存期间; 返工关联; 清洗及废物去向; 直接释放的范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_wet_mass | paint_toll_service; accepted_paint_return | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 将各唯一首次验收分份的净湿质量合计为 Q。使用经校准的净重读数，或同一容器配置下配对的毛重和实测皮重。排除容器、待定和拒收部分以及重复授权。按放行湿态保留涂料中所含水分。 |
| wet_material_basis | 物料库存、投入和残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 保留各物料实际来料或转移状态和质量。非参考液体若仅以体积计量，保留实测原值，按质量平衡需要使用测量状态下有依据的代表性密度。可用不挥发物测定结果另作校核，并明确检测基准。 |
| electricity_basis | grid_electricity | 能量 | kWh 或 MJ | 使用分时电能读数或有记录的积分观测。保留原始单位和计量边界。目标数据集有需要时，按 1 kWh 等于 3.6 MJ 换算一次。 |
| matched_basis | 所有清单行 | 交换所声明的流属性 | 行单位 | 将归属数量与同一场址、牌号、版本和放行批次集合匹配。各分子只除以正值 Q 一次。处理量、投料、干固体、容器标称容积和开票数量采用各自的基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别的预制丙烯酸成膜基料、颜料和其他主要实物投入由客户拥有，并按牌号和工单有记录地进入工厂保管。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 客户自有实物投入的涂料制造服务中的较窄范围，仅限普通水性丙烯酸内墙涂料的散装放行。 |
| recursive_input_rule | 在批次和移动台账中记录经批准的内部返工，前序已发生的作业负荷只归属一次。跨期回收分份随附来源数量和负荷。独立制造的投入使用服务单元以外经核实的上游清单。 |
| upstream_dataset_requirement | 显式保留客户物料实物转移。在合并的涂料产品模型中，每项外制投入及服务的实际资源、控制和残余物负荷各计一次。对废物处理和承制方供应品保留各自的数据链接。 |
| disclosure | 记录收料和授权放行事件、所有权和订单收费、规范版本、场址和归属设备、库存匹配、返工、增量清洗以及残余物实际去向。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_intake | paint_toll_batch | 核实客户在收料前、加工期间和放行时对主要物料及涂料具有所有权。将应单独支付的加工服务与同一批次匹配。纳入收料检查、厂内搬运和批次准备。 | unsd-cpc3-2025; csiro-apas-toll-2025; emco-toll-terms-2025 |
| b_first_accepted_bulk | paint_toll_batch; paint_toll_service; accepted_paint_return | 纳入可归属的分散、混合、实际记录的后续整理、检验和边界内返工，直至首次经称量、授权的合格散装放行。常规加工止于散装放行门。产品研究需要时将下游包装和分销链接至独立活动。 | unsd-cpc3-2025; unsd-isic4-paint; acryloc-interior-paint; epa-paint-formulating |
| b_residual_routes | paint_toll_batch | 将清线、洒漏、常规或换批清洗及其残余物追溯至实际订单或共用生产批组。区分循环回用、收集残余物、交付处理的废物流以及经控制后进入受纳环境的直接排放。实际存在时计入可归属的厂内处理。将事后获得的外部交接凭证关联到原事件。 | epa-paint-formulating; eu-env-footprint-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| paint_toll_batch | 委托批次加工及散装放行 | required | 具有收料、物料、作业、首次放行、公用工程、清洗及残余物凭证的同一场址、牌号和版本。 | foreground | paint_toll_service |

### 过程：委托批次加工及散装放行（`paint_toll_batch`）

将每项实际投入、转移、受管理残余物和直接环境排放各记录为一项独立交换。条件流卡分别说明可能对应的具体流身份，只对相符的实物流使用，并按实际化合物、物料、供应品或排放逐项补充。承制方供应的助剂与客户自有投入分列。区分经证实未发生、数量不确定和去向待查。对有证据的各项直接排放记录适用流类型和受纳介质，并保留测量或事件判定方法。计量后交付下水道或接收方的流量与直接排放到环境的流量分别记录。

#### 输入

##### 产品流

###### 预制水性丙烯酸聚合物分散体（`acrylic_dispersion_in`）

按实际来料记录分散体牌号和来源批次。核对整体湿质量，外部收料附有供应方及客户所有权凭证。

- 选定流：预制水性丙烯酸聚合物分散体
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：csiro-apas-toll-2025; acryloc-interior-paint

###### 二氧化钛颜料（`titanium_dioxide_in`）

仅在实际订单确认使用二氧化钛颜料时记录此交换。身份不同的来料制剂须单独建流。记录实测的来料物料，并核实客户所有权。

- 选定流：二氧化钛颜料
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：csiro-apas-toll-2025; epa-paint-formulating

###### 干粉重质碳酸钙涂料填料（`ground_calcium_carbonate_extender_in`）

适用于批准的水性丙烯酸漆批次明确采用、且实际称量投入的独立供应干粉重质碳酸钙。核实实际干粉状态、产品牌号和批号。水性浆料或预制配方采用自身产品身份，载体水和矿物作为同一供料的组分记录。

- 选定流：干粉重质碳酸钙涂料填料
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_additive_mass`
- 来源：omya-paint-carbonate, dow-flat-acrylic-formulation

###### Eastman Texanol 酯醇成膜助剂（`eastman_texanol_coalescent_in`）

适用于获批批次实际使用单独供应的 Eastman Texanol 酯醇，且由供应商标签、安全数据表、批号和净领用量核实的情况。采用供货状态下的实测质量。已含在乳液或其他预混料中的成膜助剂仍计入所供物料。

- 选定流：Eastman Texanol 酯醇成膜助剂
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_additive_mass`
- 来源：eastman-texanol-tds, dow-flat-acrylic-formulation

###### Dow OROTAN 731DP 分散剂（`dow_orotan_731dp_dispersant_in`）

仅用于获批水性丙烯酸漆批次中实际单独供货且已计量的 OROTAN 731DP。保留供应批号及供货配方基准。预混料中的成分计入所供预混料，其他分散剂按经核实的供应商身份另列。

- 选定流：Dow OROTAN 731DP 分散剂
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_additive_mass`
- 来源：dow-orotan-731dp, dow-flat-acrylic-formulation

###### 掺入批次的自来水（`mains_batch_water`）

实际将自来水掺入并按批次计量或称量时使用。区分该水的来源、所有权和质量，以及外购分散体所含水分和清洗回路用水。

- 选定流：掺入批次的自来水
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating

###### 电网电力（`grid_electricity`）

记录已核实的供电电压，以及产线和准备、检验、返工、清洗或处理归属的实测电能。不同电压等级的电力分别建流，保持供应流身份清晰。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating; eu-env-footprint-2021

###### 设备清洗取用的自来水（`mains_rinse_water`）

用于实测的外部清洗自来水。取水只计一次，按实际移动追踪内部回用的清洗水。非自来水的取水按已核实的身份单独列流。

- 选定流：设备清洗取用的自来水
- 流属性/单位：体积 / m3
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating

#### 输出

##### 产品流

###### 合格水性丙烯酸内墙涂料委托制造服务（`paint_toll_service`）

将加工服务记录为定量参考，按相应的合格散装净质量计量。实物质量平衡不计服务条目。

- 选定流：合格水性丙烯酸内墙涂料委托制造服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; csiro-apas-toll-2025

###### 合格散装水性丙烯酸内墙涂料（`accepted_paint_return`）

记录已实物放行、可交还其所有者的湿态涂料。在物料核算中保留批次谱系和合格净重状态。

- 选定流：合格散装水性丙烯酸内墙涂料
- 流属性/单位：质量 / kg
- 数量规则：实物验收净湿质量 Q / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; acryloc-interior-paint

###### 预制水性丙烯酸聚合物分散体（`unused_acrylic_dispersion_return`）

用于实际出厂返还客户未用的分散体，按批次记录。仍保存在厂内的物料列入库存。各项其他实物返还逐一按身份建流。

- 选定流：预制水性丙烯酸聚合物分散体
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：emco-toll-terms-2025; eu-env-footprint-2021

###### 不合格散装水性丙烯酸内墙涂料（`offspec_paint_return`）

仅用于所有者和用途均已确认、并有记录作为客户物料出厂返还的批次。退回的不合格质量不进入 Q。内部转移通过库存关联，弃置涂料按实际废物去向记录。

- 选定流：不合格散装水性丙烯酸内墙涂料
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：emco-toll-terms-2025; eu-env-footprint-2021

##### 废物流

###### 送处理的水性丙烯酸内墙涂料残余物（`paint_residue_waste`）

用于实际作为废物交付的分离湿态涂料残余物。保存来源、净质量、废物标识和接收人。质量留样及批准回用的物料按实际转移记录。

- 选定流：送处理的水性丙烯酸内墙涂料残余物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating; eu-env-footprint-2021

###### 送处理的丙烯酸涂料设备清洗废水（`rinsewater_offsite`）

记录经第一道外部废物或污水处理接口实际转移的净体积及接收地和实测流身份。性质不同的原废水与处理出水分列。内部回用或场内留存的水保留在场址台账中。

- 选定流：送处理的丙烯酸涂料设备清洗废水
- 流属性/单位：体积 / m3
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating; eu-env-footprint-2021

###### 单独捕集的碳酸钙涂料填料废物（`captured_carbonate_extender_waste`）

适用于实际捕集且仍可识别，并已单独称量移交为废物的干碳酸钙填料细料。回收再用物料留在库存中，混合捕集粉尘、涂料污泥或其他混合废物按实际身份核算。废弃固体数量不能确定空气排放量。

- 选定流：单独捕集的碳酸钙涂料填料废物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_additive_mass`
- 来源：epa-paint-manufacturing-eiip, omya-paint-carbonate

###### 丙烯酸涂料清洗废水厂内处理污泥（`paint_washwater_sludge`）

仅在有记录的厂内清洗废水处理中产生本项残余物并以废物交付时使用。记录实测状态和去向，并在相应厂内流量记录中核对处理水与污泥。

- 选定流：丙烯酸涂料清洗废水厂内处理污泥
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-paint-formulating; eu-env-footprint-2021

##### 基本流

###### 排入空气的二氧化钛颗粒物（`titanium_dioxide_air`）

适用于相宜的场址检测能独立鉴定并定量实际排入室外空气的二氧化钛颗粒物，有治理设施时采用治理后的排放。保留捕集物及独立实测的颗粒物总量的可追溯性。未闭合衡算或仅测钛含量不能确立二氧化钛排放或其粒径分级。

- 选定流：排入空气的二氧化钛颗粒物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批次集合的实测归属交换量 I_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_air_release`
- 来源：epa-paint-formulating; eu-env-footprint-2021

###### 涂料投料过程排入空气的碳酸钙颗粒物（`calcium_carbonate_extender_to_air`）

适用于实际使用干粉碳酸钙时，在相应治理后对外空气排口实测、经化学鉴定并定量的碳酸钙颗粒物。在台账中保留捕集物、实测颗粒物总量和实际分级的可区分性。仅在排口测试确立粒径基准时采用。

- 选定流：涂料投料过程排入空气的碳酸钙颗粒物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_air_release`
- 来源：omya-paint-carbonate, us-epa-filterable-pm-method-5

###### 排入空气的 Texanol 酯醇化合物（`texanol_ester_alcohol_to_air`）

仅用于匹配界内作业中代表 CAS 25265-77-4 的酯醇实际定量释放。核实分析身份、所覆盖的形态以及实际工况下采样的适用性。成分质量、安全数据表、配方分数或总挥发性有机物实测值均不足以确立该排放的身份或数量。

- 选定流：排入空气的 Texanol 酯醇化合物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 I_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_paint_air_release`
- 来源：eastman-texanol-tds, eastman-texanol-cas, epa-paint-manufacturing-eiip

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | 资源、共用处理或清洗 | 将直接读数和实际清洗归于相应批次或订单。按实测支路需求或有依据的物理负荷和使用时长分配共用设备。按适用的实测体积、负荷或事件归属共用水和处理量。各份额与同一总表或总量核对，识别待机和非生产时段，记录不确定性和敏感性。 | epa-paint-formulating; eu-env-footprint-2021 |
| a_stock_rework | 生产批组、返工和失败批次 | 匹配返工授权和转出、接收批次的移动记录，前序负荷只结转一次，再加上新加工负荷。内部移动在外部平衡中抵销。将失败批次的作业和残余物归属起因订单，待放行物料的负荷随库存保留，可追溯的份额跨期结转。匹配批次集合无验收质量时，记录已发生负荷并保留因果关联，暂不计算每千克结果。 | eu-env-footprint-2021 |
| a_title_fate | 加工服务、客户物料和废物 | 按实测质量将合格涂料及其他返还物料记录为客户财产交接，并将加工负荷归于服务。合并的客户产品核算应保留返还涂料的实物输出，并分别一次性链接加工服务和各项上游物料。有证据表明存在独立用途共产品时，先细分活动，确需分配时基于因果关系论证。按实际去向建模残余物处理；回收收益须有单独证据支持。 | unsd-cpc3-2025; csiro-apas-toll-2025; emco-toll-terms-2025; eu-env-footprint-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

按场址、产线、工单、牌号版本、批次、关联分份或移动及相关时段连接各场址台账。通过稳定标识关联受保护的物料和数量记录，确保可复核。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_title | paint_toll_batch | 服务收费和实物所有权 | 订单及保管台账 | 场址、工单、收费行、当事方和所有权条款、牌号版本、主要物料、供应批号、收料和放行编号 | 以同一合同的收料、领料、在制品和放行记录核实已签署条款和单列加工费 | 记录 | 每项订单及所有权或保管事件 | 收料至首次合格放行及已记录的转移 | 指定场址和工单 | 以唯一工单和物料标识连接收费、所有权和批次事件，保留全部保管变动 | 生效条款或订单、收费凭证及可复核物料轨迹 |
| cp_release_mass | paint_toll_batch | 合格散装涂料净湿质量 Q | 批次放行和称量台账 | 批次和分份、批准版本、要求的质量检查方法和限值、实测结果、批准者、时间、校准和衡器编号、毛重、匹配皮重或实测净重 | 将各分份经校准衡器或容器的读数与首次授权合格放行匹配，核查母批次和拆分凭证 | kg | 每项称量分份和放行 | 匹配批次集合的首次放行，关联待定、重检和前期记录 | 指定场址和散装放行点 | 合计唯一合格实物分份的净湿质量 | 校准、原始称量、质量记录、授权及重复检查 |
| cp_material | paint_toll_batch | 外部投入、库存、返还和内部返工 | 物料移动和库存台账 | 流身份、供应批号、所有者、批次、净质量和状态、库存地点、期初和期末库存、来源和去向、授权和拒收数量 | 核对经校准的收料、领料、返还和库存记录，并按关联批次键和实测数量记录经授权的转出和接收移动 | kg | 每项移动及库存截点 | 含期初及期末库存和可追溯跨期移动的匹配批次 | 范围内储存点、产线和移交点 | 逐物料逐批核对，外部合计中抵销内部移动，跨期结转有记录的库存 | 来源和接收轨迹、称量数据、盘点及库存负荷台账 |
| cp_power | paint_toll_batch | 加工及辅助用电 | 电表和作业台账 | 电表、单位、时间、区间电能或负荷曲线、工况、工单、共用支路和各使用方、计量核查和缺口 | 对照作业记录匹配经校准的分表或有记录的负荷观测，按同步物理实测细分共用需求 | kWh 或 MJ | 每个记录区间及工况 | 包括准备、检验、返工和清洗的匹配作业 | 供应总表、产线和可归属的共用厂务 | 合计批次集合直接和共用电量，并与包含排除用量或待机负荷的总表核对 | 校准、复位记录、重叠和完整区间检查 |
| cp_water_cleaning | paint_toll_batch | 加入的水、清洗取水和厂内处理资源 | 用水、清洗和处理台账 | 水源和计量点、批次和清洗事件、用水点、时间、外部取水、内部回用、存液、出流、处理负荷和用品 | 将进水表或单独测量的量与不同的配料及清洗记录核对，追踪实测循环、可归属处理和实际出口路径 | 记录的质量、体积或资源单位 | 每次领用、清洗、计量区间和处理事件 | 匹配生产与清洗，包含相关的放行后残余物处置事件 | 产线、清洗点、厂内处理和首个物理出口 | 按身份和用途汇总外部投入并排除重叠，以有依据的负荷归属共用资源和处理量 | 计量核查、清洗记录、水流路径和处理运行证据 |
| cp_paint_additive_mass | paint_toll_batch | 独立实际领用添加剂及实测捕集碳酸钙 | 已批准配方、供应商及库存记录、校准质量及实际去向 | 批次及批准版次、产品状态、供应商及批号、所有权、实测净领用或退回、回收及暂存质量、独立捕集分级及实际废物收据 | 将以供货状态单独领用的质量及可用退回与实际批次耗用和期末库存核对。通过称量和首个接收方核实捕集废物。预混料所含成分及再用固体分别留在其配方和库存台账。 | kg | 各领用、捕集、退回、库存核对及最终物料移交 | 匹配的首次验收批次及相应物料去向时段 | 原料库存、批次工位、收集及有据的首个接收方 | 每 1 kg 参考流 | 经批准的确切配方、校准称量与皮重、供应批次及去向依据 |
| cp_paint_air_release | paint_toll_batch | 实际干粉投料颗粒及排入空气的已识别工艺化学品 | 批次及抽排台账、排放检测报告和捕集计量 | 批次及获批配方版次、物料标签和安全数据表、实际干粉投料、容器状态或敞开转移、污染源和实际对外排口、捕集和治理状态、治理或旁路时段、实测物种、相态或粒径分级、浓度、匹配气量及气体基准、检出限及回收质量 | 将实际投料、分散、调色或转移工况匹配至其排口。采用适用的排口或无组织测量方法，并独立核实已识别物种及分级。捕集质量、实际移交和再用单独保留。单一化合物身份未核实时，总量读数仅作为证据保留。 | kg、mg/m3、m3 气体、h | 各适用源、代表性工况、检测及匹配时段 | 已验收漆批组及声明关口内可归属的开车、清洗或返工 | 加工方边界、实际污染源及空气排口和捕集物料库存点 | 每 1 kg 参考流 | 配方和批次覆盖、匹配的实际治理和气量、有效的物种及分级检测、检出限及保管记录 |
| cp_paint_direct_water | paint_toll_batch | 实际直接水排放与已移交洗涤水的区分 | 场内处理、排口流量计和实验室台账 | 处理边界、来源批次及其他共同使用方、回用水和库存、实际排口和接收介质、排水体积及时段、分析物种、相态或分级、原始单位及化验基准、检出限、外送处理接收方 | 对各适用物种采用相容且具代表性的样本和实际对外排放体积。有混合出水时按有据场址贡献及实测处理数据核对，并分别记录污泥、洗涤水移交和可回用液体。 | kg、mg/L、m3 | 各实际排放及匹配的采样时段或事件 | 与同一已验收生产批组相关的清洗与处理 | 界内实际受纳水体排口及独立技术系统移交点 | 每 1 kg 参考流 | 经核实的样本及排口、相容实测数量、分析物证据、归属及去向 |
| cp_fate | paint_toll_batch | 返还、废物和直接排放 | 残余物、事件和去向台账 | 来源、流、质量或体积、状态、收集及排放份额、接收方或受纳介质、处理路径、适用时的实测浓度、采样基准、不确定性 | 逐事件追溯至库存、实际交接凭证或实测事故及排口记录；计算已观测物质负荷时，使用匹配的时间和体积 | kg 或 m3 | 每项转移、处理、排放或事故 | 全部可归属事件，保留事后交接的源批次链接 | 过程、储存、捕集、厂内处理和首个外部接收点 | 按身份和实际去向汇总，避免重复计算捕集、内部回收、转移和排放份额 | 经校准的质量或体积记录、联单、场址实测和接收方凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_release_q | paint_toll_service; accepted_paint_return | Q 等于各唯一首次经授权合格放行的湿态散装涂料净质量之和，使用直接净重或配对的毛重减皮重，以 kg 计。排除未核实、待定或拒收部分以及重复放行。仅在 Q 为正时归一化。 | cp_order_title; cp_release_mass | 验收净湿质量 Q | unsd-cpc3-2025; csiro-apas-toll-2025 |
| calc_wet_closure | 实物涂料和场址物料核算 | 在相容湿基下将外部投入及期初库存同合格涂料、其他外出物料、受管理残余物、有证据的排放及期末库存核对。按声明的用水回路将清洗水和处理流与实测储存量、回用及输出结算。内部移动抵销，各股实测物流所含水分归入相应物流。无去向证据的差额记录为待查并披露不确定性。 | cp_material; cp_release_mass; cp_water_cleaning; cp_fate | 核对后的实物数量和披露的未解释差额 | epa-paint-formulating; eu-env-footprint-2021 |
| calc_shared_load | grid_electricity；共用清洗或处理 | 合计各批次分表负荷和各共用区间的可归属份额。核实包括排除的用户和待机负荷在内的各份额在同一基准上与观测总量相符。通过可追溯的移动结转库存已有负荷，新作业负荷只归属一次。 | cp_order_title; cp_material; cp_power; cp_water_cleaning; cp_fate | 按工单和放行批次集合归属的数量 | eu-env-footprint-2021 |
| calc_paint_air_release | titanium_dioxide_air、calcium_carbonate_extender_to_air、texanol_ester_alcohol_to_air 及其他已识别且有据的空气排放 | 采用直接实测质量，或对匹配的运行时段和相容气体条件，将以 mg/m3 表示且独立鉴定的实测物种浓度乘以实际排放体积 m3 后求和，再乘 10^-6 得 kg。按实际相态与灵敏度确认专用化学或颗粒物检测方法。采用治理后或独立测量的无组织释放。保留回收或捕集质量、总量及重叠组分结果的可追溯性，避免同一质量重复建模。投料分数假设或总挥发性有机物值均不能给出具名物种的排放量。将匹配数量除以正数 Q。 | cp_paint_air_release, cp_material, cp_fate, calc_release_q | 各单独识别的排放物质，kg 每参考流 | epa-paint-manufacturing-eiip, us-epa-filterable-pm-method-5 |
| calc_paint_direct_water | 实际有依据的直接水排放成分 | 对各实际水排放交界，采用实测物质质量，或将具有代表性的排口浓度与相容时段的实际排水体积相乘后求和。浓度单位为 mg/L 且体积为 m3 时，乘积以 10^-3 换算为 kg。保留分析基准及环境区室。分别依据实际证据报告外送废水处理移交、污泥及回用。只归入有据的批次份额并除以正数 Q。 | cp_paint_direct_water, cp_water_cleaning, cp_fate, calc_release_q | 各有据水排放物质，kg 每参考流 | epa-paint-formulating, eu-env-footprint-2021 |
| calc_per_kg | 所有清单行 | 各交换的可归属量 I_i 均除以同一正值放行质量 Q。合格实物返还量为 Q / Q，相应的参考服务为 1 千克。实物平衡不计服务条目。保留各分子原始单位并披露实测换算依据。 | cp_release_mass; cp_material; cp_power; cp_water_cleaning; cp_fate | 每 1 kg 参考流的各项交换量 | unsd-cpc3-2025; eu-env-footprint-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | 适用性、保管和批次追踪 | 证明单列加工费，以及客户自始至终拥有已识别的主要物料和产出。将加工与所声明的牌号、版本、产线及场址匹配。 | 生效条款、收费记录、收料、库存凭证和首次授权放行 |
| dq_release | 合格参考数量 | 确认唯一合格分份标识、以 kg 计的净湿质量、可追溯衡器状态和实际验收。在计入 Q 前查清拆批、重复授权和皮重不配对问题。 | 放行审批、实测质量凭证、合格分份台账和校准 |
| dq_closed_ledger | 实物和清洗 | 核对期初和期末库存、失败及返工批次、外部供应、用水回用和残余物实际去向。结合实测及库存不确定性调查差异。 | 批次和移动记录关联、计量核对、残余物记录和不确定性评估 |
| dq_exchange_support | 原生身份及证据覆盖 | 核实实际服务流及兼容的原生质量流属性和单位，核实各物料或能源流及废物或释放的类型、数量和去向。量化覆盖和缺口，保留审阅者受控访问途径，并明确标记未解决的场址数据。 | 原生流记录、实测数据、覆盖和来源台账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_toll_scope | 工单、所有权和制造边界 | 核验单列加工费、可识别的客户自有实物投入，以及客户对合格散装产出自始至终的所有权。排除自营供货、承制方拥有主要投入、放行门之后的混合、涂装或其他涂料牌号及路线。 | unsd-cpc3-2025; unsd-isic4-paint; csiro-apas-toll-2025; emco-toll-terms-2025 |
| v_release_basis | paint_toll_service; accepted_paint_return | 检查唯一的 1 千克服务参考流，并将正值分母与匹配的首次合格放行湿态实测净质量核对。标记重复放行、皮重不配对、拒收或待定份额、范围不一致及缺少实际验收凭证。 | unsd-cpc3-2025; eu-env-footprint-2021 |
| v_material_and_fate | 物料、用水及残余物核算 | 核实各物料和清洗平衡有闭合的范围与期间，保留返工关联、记录的不确定性和实际去向。区分直接释放与受管理残余物。对证据缺失或数量、去向归属不明的情况记录缺口。 | epa-paint-formulating; eu-env-footprint-2021 |
| v_paint_formulation_and_release | 实际配方添加剂、空气及水去向 | 核实实际单独领用的配方投入、留存成分和首次验收湿质量。将适用释放匹配至声明工序、真实环境交界、独立定量的分析物及实测分级，包括治理或处理状态。将捕集物及回用物、污泥和废水移交与水或空气排放区分。明确保留测量缺口及未确认的分级。 | dow-flat-acrylic-formulation, epa-paint-manufacturing-eiip, epa-paint-formulating |
| v_shared_and_native | 公用工程和流身份 | 核实物理分配和覆盖率，避免背景数据或处理链接重复。声称原生数据可用前核实兼容的流、流属性和单位身份，并确认所有适用交换采用匹配分母。 | eu-env-footprint-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按每千克合格涂料净质量描述将客户投入加工为一种合格湿态散装涂料的场址特定单独收费服务，范围为门到门，处于候选状态。 |
| downstream_use | 将经核实的服务链接至同一客户和牌号，在客户产品系统保留单独的实物保管交接流，并完整、无重复地计入物料和加工负荷。 |
| allowed_use | 具有前景实测证据且合同、场址、牌号、版本、工艺路线、放行状态及报告批次集合相匹配的情况。 |
| excluded_use | 自营销售、其他涂料、产品认证、涂装及使用寿命比较、环境排放许可、通用厂均或全国平均投入。 |
| required_metadata | 所有权和收费凭证、批次和放行谱系、计量和质量基准、跨期库存关联、验收凭证、共用资源分配、废物去向和流身份。 |
| required_quality_disclosure | 缺失场址数量及不确定去向、实测覆盖率及分配敏感性、测量不确定性、原生流身份缺口以及追溯受到的保密限制。公开证据提供背景，无法提供可移用的数量或范围。 |
| update_trigger | 客户物料或所有权、牌号版本、验收或称量基准、场址、加工路线、计量或用水边界、残余物去向或原生流绑定变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 473、478 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 大类外包制造的所有权和服务费条件，以及子类 88425。 |
| unsd-isic4-paint | official_guidance | [联合国统计司《ISIC》第 4 版 2022 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2022) | 涂料制造活动及与上游颜料制造的区别。 |
| unsd-cpc3-painting | official_guidance | [联合国统计司《CPC 3.0》子类 54730](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/54730) | 单列的建筑涂装及施工服务。 |
| csiro-apas-toll-2025 | official_guidance | [CSIRO 澳大利亚涂料批准计划，AP-D001 V19，2025 年 7 月 21 日，第 2 页](https://vs.csiro.au/apas/wp-content/uploads/sites/2/2021/04/AP-D001-V19.pdf) | 客户供给实物材料并收费的委托制造，与承制方自行采购材料的合同制造相区别。 |
| acryloc-manufacturing | literature | [Acryloc 公司简介](https://acryloc.com.au/about-us/) | 水性室内涂料实际生产以及另行提供的商业委托加工服务。 |
| acryloc-interior-paint | literature | [Acryloc 家用涂料产品页中的内墙涂料](https://acryloc.com.au/house-paints/) | 丙烯酸内墙涂料的商业产品类别。 |
| apv-customer-stock | literature | [APV 涂料公司常见问题中的合同制造](https://www.apvcoatings.com/faqs/) | 涂料行业客户供应实物原料的商业实践。 |
| emco-toll-terms-2025 | literature | [EMCO 和 EMCO-Inortech 销售条款，2025 年 1 月 22 日版，第 4、8(a) 和 8(f) 条](https://www.emcochem.com/wp-content/uploads/2024/04/EMCO-and-EMCO-Inortech-TCs-of-Sale-English-and-French-eff.-04.02.2024.pdf) | 关于客户供料、返还客户自有物料或在制品的混合商业条款，以及另外规定的交付所有权条款。 |
| omya-paint-carbonate | literature | [Omya，遮盖力技术资料，第 6 页，矿物解决方案](https://www.omya.com/content/dam/omya/global/global/language-masters/en/files/products-and-solutions/building-and-construction/OMYA_Opacity_toolkit_brochure_11_2025_EN_Digital.pdf.coredownload.pdf#page=6) | 供应商技术资料说明水性内墙涂料可用的干粉重质碳酸钙及不同浆料产品。 |
| dow-flat-acrylic-formulation | literature | [陶氏，PRIMAL AC-261AN 丙烯酸乳液，第 2 修订版，平光白漆起始配方 F-261AN-15，第 1 页](https://fr.scribd.com/document/952599784/883-00281-01-Primal-Ac-261an-Dcm-Apr-Fx-Flat-White-Paint-en-1) | 制造商配方示例在水性丙烯酸漆中列有重质碳酸钙、Texanol 和 OROTAN 731DP。用实际工单记录选定投入和数量。 |
| dow-orotan-731dp | literature | [陶氏，OROTAN 731DP 产品说明](https://www.dow.com/en-us/pdp.orotan-731dp-dispersant.136898z.html) | 制造商识别该分散剂产品及其化学类别。 |
| eastman-texanol-tds | literature | [Eastman，Texanol 酯醇技术数据表](https://productcatalog.eastman.com/tds/ProdDatasheet.aspx?product=71000148) | 制造商确认该成膜助剂产品及其用于室内乳胶漆，并给出与测试适用性相关的物理性质。 |
| eastman-texanol-cas | literature | [Eastman，Texanol 酯醇身份，表 3，第 4 页](https://www.eastman.com/content/dam/eastman/corporate/en/literature/a/agc18279.pdf#page=4) | 制造商将该产品名称对应至 CAS 25265-77-4。其他用途及监管情境不用于本涂料路线。 |
| epa-paint-manufacturing-eiip | official_guidance | [美国环保署，EIIP 第 8 章第 2.2 和 4.4 节，表面挥发及涂料制造排放源](https://19january2021snapshot.epa.gov/sites/static/files/2015-08/documents/ii08_feb2005.pdf#page=50) | 支持在混合及敞开转移路径按实际工序和化学条件识别排放。溶剂示例不能确立本服务排放。 |
| us-epa-filterable-pm-method-5 | official_guidance | [美国环保署，方法 5，第 1–2 节](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | 可过滤排口分级的实测示例。实际化学物种须另行表征。 |
| epa-paint-formulating | official_guidance | [美国环保署《涂料配制废水指南》的行业描述](https://www.epa.gov/eg/paint-formulating-effluent-guidelines) | 水性涂料批次制造、清洗以及直接和间接废水排放路径的区别。 |
| eu-env-footprint-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附录一第 4.5 和 4.6 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 关于清单数据质量、过程细分和物理分配的一般方法。 |
