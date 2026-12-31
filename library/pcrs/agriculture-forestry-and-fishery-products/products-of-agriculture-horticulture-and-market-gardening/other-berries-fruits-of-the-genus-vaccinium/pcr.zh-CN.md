---
pcr_id: pcr.agriculture-forestry-and-fishery-products.products-of-agriculture-horticulture-and-market-gardening.other-berries-fruits-of-the-genus-vaccinium
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 其他浆果；越橘属水果

## 1. 适用范围
覆盖在农场出场或第一调理交付点销售的栽培鲜果或冷藏越橘属水果，包括蓝莓、越橘和蔓越莓等。加工品、冷冻后产品、苗木和野生采集产品不适用。

## 2. 产品类别身份
| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.products-of-agriculture-horticulture-and-market-gardening.other-berries-fruits-of-the-genus-vaccinium` |
| classification_refs | CPC 3.0 / 01355 / exact; mapping relation: narrower |
| covered_products | 栽培鲜果或冷藏越橘属水果 |
| excluded_products | 加工、冷冻、苗木和野生采集产品 |
| representative_product | 可销售栽培蓝莓或蔓越莓 |
| production_route | 经营性生产；栽培；采收；分选；初级调理；交付点 |
| market_state | 指定交付点处可销售果实 |

## 3. 参考流
| Field | Value |
| --- | --- |
| What | 指定交付点处可销售栽培越橘属水果 |
| How much | 1 kg |
| How well | 声明的种/品种、等级、成熟度、状态和交付点 |
| How long or cycle | 一个生产年度或作物周期；适用时分摊多年生建园 |
| reference_flow_link | `reference_product_at_declared_handoff` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| 参考产品流 | 其他浆果，越橘属水果 `b9b4cf8e-fbb5-46a3-a4ba-0c9c98d46745` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | 物种/品种; 鲜果或冷藏状态; 等级; 成熟度; 生产年份; 交付点; 果实质量基准; 灌溉情况 |

本参考 UUID 表示新鲜、未加工的农场门产品。使用该绑定前须核对实际物种、产品状态及交接门；独立包装站、进一步加工或不兼容状态的输出必须单独核实身份，不得直接继承此 UUID。身份核实不改变本 PCR 的实际系统边界或数量归一化要求。

唯一参考产出为 `declared_reference_handoff` 的 `reference_product_at_declared_handoff`，它仅对既有声明交接点的实际合格产品作必需计量。`p_conditioning` 的实体活动仍为条件性活动；省略该活动不取消参考产出。选择实际最后纳入的产品交接并记录过程/产出 id，物种、物理状态、等级、含水率基准及交接点必须与第3节一致。原 `saleable_fruit` 行仅在其作业实际发生时记录该作业实测产出，不是另一笔最终销售。旁路不新增加工、得率假设或负担，也不改变产品边界。

## 4. 计量与单位规则
| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_reference_mass` | reference product | Mass | kg | 按交付点可销售果实质量归一化，不含包装。 |
| `measure_fertilizer_n_basis` | fertilizer inputs | Product and nutrient mass | kg product; kg N/P2O5/K2O | 记录实际产品和供应商养分基准，不得自行推断。 |
| `measure_irrigation_water` | irrigation input | Volume or mass | m3 or kg | 使用水表或供水记录；仅凭有记录的密度换算。 |
| `measure_perennial_allocation` | perennial establishment | Area, productive years, yield | ha, year, kg | 按有记录的生产年限和产量分摊建园。 |

## 5. 系统边界
### 边界抽象
| Field | Value |
| --- | --- |
| declared_starting_condition | 期初经营性地块及其声明的建园状态 |
| starting_condition_role | 农业前景生产起始条件 |
| product_classification_scope | CPC 01355 栽培越橘属水果；分类仅作映射语境 |
| recursive_input_rule | 同类产品投入处停止递归并引用上游数据集。 |
| upstream_dataset_requirement | 对跨边界的种苗、肥料、改良剂、能源、水、包装和服务提供上游数据集。 |
| disclosure | 披露种/品种、系统、面积、建园、期间、交付点、等级、灌溉、投入、产量、次品和分配。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_declared_outlet` | all datasets | 从经营地块到声明农场出场/第一调理交付点；披露采后步骤。 | `iso-14044-2006` |
| `boundary_recursive_same_category` | recursive product inputs | 在同类声明投入处停止追溯并引用上游数据集。 | `iso-14044-2006` |
| `boundary_establishment_disclosure` | perennial systems | 仅按记录将建园投入分摊到报告周期。 | `iso-14044-2006` |

## 6. 过程清单结构
### 过程图
| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `p_establishment` | 地块建园 | conditional | 多年生地块 | managed biological production | site-specific records |
| `p_cultivation` | 栽培与作物保护 | required | 全部作物周期作业 | managed biological production | site-specific records |
| `p_harvest` | 采收与捕获 | required | 人工或机械采收 | harvest capture | site-specific records |
| `p_conditioning` | 分选与初级调理 | conditional | 交付点前发生 | grading and conditioning | site-specific records |
| `p_rejects` | 次品去向 | conditional | 次品离开系统 | reject routing | mass balance |
| `declared_reference_handoff` | 声明交接点合格产品计量 | required | 每条实际选定路线，包括条件处理/包装/储存的旁路 | 仅计量及核对，不新增实体加工 | 1 kg 同一声明交接点净合格产品 |

### 过程：栽培与作物保护（`p_cultivation`）
#### 输入
##### 产品流
###### 尿素肥料（`p_cultivation_agricultural_nutrient_inputs_urea`）

**p_cultivation_agricultural_nutrient_inputs 的采集范围与适用性。** 下列具体身份分别列卡，仅在原有过程范围内有实际使用或产生记录时启用；不是必用材料清单或默认配方。未发生须有依据，缺少记录不得记为零。其他实际材料必须另建具体身份卡，不能套用以下名称或 UUID。保留原有归属和边界，避免与包含这些投入的外包服务双计。

逐一采集每种肥料产品。保留每种实际产品的身份、数量、配方、养分组成、施用事件和分配关系；复合产品不得重复计数。
原始活动或阶段基准：每 1 kg 可销售果实.

用设备、供应商及同期计量记录确认身份、等级、状态和单位；仅凭产品 UUID 无法证明实际使用情况或上游供应方的适配性。按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。

- 选定流：尿素 `3f8850c0-f718-4c4b-8fcb-8fd42e03aa8e`
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-fertilizer-identities`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

仅当实际配方及等级兼容时使用此产品身份。保留供应商组成及质量记录，不以养分质量、稀释溶液质量或服务活动替代产品质量。UUID本身不提供剂量或排放因子。

###### 硫酸铵肥料（`p_cultivation_agricultural_nutrient_inputs_ammonium_sulfate`）

用设备、供应商及同期计量记录确认身份、等级、状态和单位；仅凭产品 UUID 无法证明实际使用情况或上游供应方的适配性。按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。

- 选定流：硫酸铵 `8c6f0cbb-16d7-4dc9-8d55-e8dea17d7faf`
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-fertilizer-identities`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

仅当实际配方及等级兼容时使用此产品身份。保留供应商组成及质量记录，不以养分质量、稀释溶液质量或服务活动替代产品质量。UUID本身不提供剂量或排放因子。

###### 重过磷酸钙肥料（`p_cultivation_agricultural_nutrient_inputs_triple_superphosphate`）

用设备、供应商及同期计量记录确认身份、等级、状态和单位；UUID 尚未确认。 按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。

- 选定流：重过磷酸钙肥料
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-fertilizer-identities`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

###### 氯化钾肥料（`p_cultivation_agricultural_nutrient_inputs_potassium_chloride`）

用设备、供应商及同期计量记录确认身份、等级、状态和单位；仅凭产品 UUID 无法证明实际使用情况或上游供应方的适配性。按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。本行对应颗粒状氯化钾肥，按质量计的 K₂O 当量不低于 60.0%。

- 选定流：氯化钾肥 `c8585965-5595-48da-9260-2970ed1905cb`
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-fertilizer-identities`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

此UUID限定粒状肥料级氯化钾，K2O当量质量分数至少60.0%。仅在供应商证据匹配时启用，否则另行解析实际等级。阈值是身份限定，不是计算时默认采用的养分比例。

###### 作为肥料施用的牛粪（`p_cultivation_agricultural_nutrient_inputs_cattle_manure`）

用设备、供应商及同期计量记录确认身份、等级、状态和单位；UUID 尚未确认。 按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。

- 选定流：作为肥料施用的牛粪
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-organic-nutrients`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

###### 施入土壤的植物残体堆肥（`p_cultivation_agricultural_nutrient_inputs_plant_compost`）

用设备、供应商及同期计量记录确认身份、等级、状态和单位；UUID 尚未确认。 按产品实物质量计一次，并保留含水率、N/P/K 配方及施用事件；养分量是计算属性，不得另计同一产品。未列出的复合肥和有机肥须按配方或原料单独建卡。

- 选定流：施入土壤的植物残体堆肥
- 流属性 / 单位：质量 / kg
- 数量规则：依 `cp_cultivation_inputs` 采集本卡身份的原始数量，按原有归属规则计算每声明参考流的交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`；`fao-organic-nutrients`

- 数量范围：独立台账可用量核对，不是推荐用量
  - 范围角色：QA 护栏（`qa_guardrail`）
  - 下限：0
  - 上限：同期本身份可用量 * 声明参考量 / 同边界合格产出量
  - 单位：kg / 声明参考流
  - 基准：库存期初量加同期收货、实测自产或计量供给，扣除期末库存及向其他边界的转出；均采用本卡单位，归属份额不得超过 1；缺失台账则本核对不可执行
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：采集记录（`collected_record`）

###### 灌溉水（`cultivation_irrigation_water`）
按地块和季节记录计量或交付的灌溉水。
- 选定流：灌溉供水（UUID未解析）
- 流属性/单位：Volume / m3
- 数量规则：水表或供水记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：每 1 kg 可销售果实.

- 归一化基准：每声明的参考流
- 基准类型：作物周期（`crop_cycle`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cultivation_inputs`
- 来源：`fao-gap-framework-2003`
#### 输出
##### 产品流
###### 作物产出（`cultivation_crop_output`）
根据作物周期质量平衡记录分选前采收的越橘属果实。
- 选定流：越橘属果实（UUID未解析）
- 流属性/单位：Mass / kg
- 数量规则：分选前采收质量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：每 1 kg 可销售果实.

- 归一化基准：每声明的参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_mass_balance`
- 来源：`fao-gap-framework-2003`

#### 输出
##### 基本流

###### 向空气排放的氧化亚氮，管理土壤直接路径（`soil_direct_n2o`）
按场址、氮源、气候、路线及接收介质声明适用性与核算责任。缺少路径数据不等于零；有依据的不适用路径须明确披露。
- 选定流：一氧化二氮 `08a91e70-3ddc-11dd-94c3-0050c2490048`
- 流属性/单位：质量 / kg N2O
- 数量规则：按兼容的氮活动数据及声明路径方法求该化合物；以氮计的数量仅乘 44/28 换算一次，明确上游和前景责任避免重复，再按合格参考输出归一化
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
原始活动或阶段基准：实际地块和报告期间的实测氮活动及排放，先保留原始量再归一化。
- 归一化基准：每声明的参考流
- 基准类型：作物周期 (`crop_cycle`)
- 证据类型：从采集计算 (`calculated_from_collection`)
- 采集协议：`cp_managed_soil_nitrogen`
- 来源：`ipcc-managed-soils-2019`
- 数量范围：前体氮质量守恒检查；不是经验排放因子范围
  - 范围角色：QA 护栏 (`qa_guardrail`)
  - 下限：0
  - 上限：1
  - 单位：kg compound-N/kg available precursor N
  - 基准：对应路径及兼容的前体氮台账；间接 N2O-N 不超过记录的沉降或淋失前体氮，但不再从源台账重复扣减
  - 基准类型：氮投入 (`n_input`)
  - 证据类型：方法公式 (`method_formula`)
  - 来源：`mass-balance-identity`

此基本流身份以化合物质量计，不是氮质量。此UUID用于向空气排放（未特指），不包括长期、室内及高层大气变体。保留已知接收介质，数据集需要更具体介质时使用兼容身份。直接及间接方法贡献分别保留，兼容交换仅汇总一次；UUID核验不证明活动量、因子或前体拆分已核实。

###### 向空气排放的氧化亚氮，沉降或淋失间接路径（`soil_indirect_n2o`）
按场址、氮源、气候、路线及接收介质声明适用性与核算责任。缺少路径数据不等于零；有依据的不适用路径须明确披露。
- 选定流：一氧化二氮 `08a91e70-3ddc-11dd-94c3-0050c2490048`
- 流属性/单位：质量 / kg N2O
- 数量规则：按兼容的氮活动数据及声明路径方法求该化合物；以氮计的数量仅乘 44/28 换算一次，明确上游和前景责任避免重复，再按合格参考输出归一化
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
原始活动或阶段基准：实际地块和报告期间的实测氮活动及排放，先保留原始量再归一化。
- 归一化基准：每声明的参考流
- 基准类型：作物周期 (`crop_cycle`)
- 证据类型：从采集计算 (`calculated_from_collection`)
- 采集协议：`cp_managed_soil_nitrogen`
- 来源：`ipcc-managed-soils-2019`
- 数量范围：前体氮质量守恒检查；不是经验排放因子范围
  - 范围角色：QA 护栏 (`qa_guardrail`)
  - 下限：0
  - 上限：1
  - 单位：kg compound-N/kg available precursor N
  - 基准：对应路径及兼容的前体氮台账；间接 N2O-N 不超过记录的沉降或淋失前体氮，但不再从源台账重复扣减
  - 基准类型：氮投入 (`n_input`)
  - 证据类型：方法公式 (`method_formula`)
  - 来源：`mass-balance-identity`

此基本流身份以化合物质量计，不是氮质量。此UUID用于向空气排放（未特指），不包括长期、室内及高层大气变体。保留已知接收介质，数据集需要更具体介质时使用兼容身份。直接及间接方法贡献分别保留，兼容交换仅汇总一次；UUID核验不证明活动量、因子或前体拆分已核实。

###### 按声明氮路径向空气排放的氨（`soil_ammonia`）
按场址、氮源、气候、路线及接收介质声明适用性与核算责任。缺少路径数据不等于零；有依据的不适用路径须明确披露。
- 选定流：氨 `08a91e70-3ddc-11dd-a2a9-0050c2490048`
- 流属性/单位：质量 / kg NH3
- 数量规则：按兼容的氮活动数据及声明路径方法求该化合物；以氮计的数量仅乘 17/14 换算一次，明确上游和前景责任避免重复，再按合格参考输出归一化
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
原始活动或阶段基准：实际地块和报告期间的实测氮活动及排放，先保留原始量再归一化。
- 归一化基准：每声明的参考流
- 基准类型：作物周期 (`crop_cycle`)
- 证据类型：从采集计算 (`calculated_from_collection`)
- 采集协议：`cp_managed_soil_nitrogen`
- 来源：`ipcc-managed-soils-2019`
- 数量范围：前体氮质量守恒检查；不是经验排放因子范围
  - 范围角色：QA 护栏 (`qa_guardrail`)
  - 下限：0
  - 上限：1
  - 单位：kg compound-N/kg available precursor N
  - 基准：对应路径及兼容的前体氮台账；间接 N2O-N 不超过记录的沉降或淋失前体氮，但不再从源台账重复扣减
  - 基准类型：氮投入 (`n_input`)
  - 证据类型：方法公式 (`method_formula`)
  - 来源：`mass-balance-identity`

此基本流身份以化合物质量计，不是氮质量。此UUID用于向空气排放（未特指），不包括长期、室内及高层大气变体。保留已知接收介质，数据集需要更具体介质时使用兼容身份。直接及间接方法贡献分别保留，兼容交换仅汇总一次；UUID核验不证明活动量、因子或前体拆分已核实。

###### 按声明淋失或径流路径向水排放的硝酸根（`soil_nitrate`）
按场址、氮源、气候、路线及接收介质声明适用性与核算责任。缺少路径数据不等于零；有依据的不适用路径须明确披露。
- 选定流：硝酸根 `4d9a8790-3ddd-11dd-8d68-0050c2490048`
- 流属性/单位：质量 / kg NO3
- 数量规则：按兼容的氮活动数据及声明路径方法求该化合物；以氮计的数量仅乘 62/14 换算一次，明确上游和前景责任避免重复，再按合格参考输出归一化
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
原始活动或阶段基准：实际地块和报告期间的实测氮活动及排放，先保留原始量再归一化。
- 归一化基准：每声明的参考流
- 基准类型：作物周期 (`crop_cycle`)
- 证据类型：从采集计算 (`calculated_from_collection`)
- 采集协议：`cp_managed_soil_nitrogen`
- 来源：`ipcc-managed-soils-2019`
- 数量范围：前体氮质量守恒检查；不是经验排放因子范围
  - 范围角色：QA 护栏 (`qa_guardrail`)
  - 下限：0
  - 上限：1
  - 单位：kg compound-N/kg available precursor N
  - 基准：对应路径及兼容的前体氮台账；间接 N2O-N 不超过记录的沉降或淋失前体氮，但不再从源台账重复扣减
  - 基准类型：氮投入 (`n_input`)
  - 证据类型：方法公式 (`method_formula`)
  - 来源：`mass-balance-identity`

此基本流身份以化合物质量计，不是氮质量。此UUID仅用于向淡水排放。须确认实际接收介质，并保留数据集要求的更具体接收介质；海水或接收水体未明确的排放不得直接改记为淡水。直接及间接方法贡献分别保留，兼容交换仅汇总一次；UUID核验不证明活动量、因子或前体拆分已核实。

### 过程：采收与捕获（`p_harvest`）
#### 输入
##### 产品流
###### 瓦楞纸箱 (`harvest_consumables_box`)

仅用于本节点实际使用的瓦楞纸箱。所选身份限定16.6%原生及83.4%再生纤维：须有兼容供应商证据方可采用；否则另行解析纸箱身份，不假定该配比。包装皮重不计入可食产品质量，避免重复计入供应商已含包装及复用包装。

- 选定流：瓦楞纸箱 `4f197bec-7b3b-11dd-ad8b-0800200c9a66`
- 流属性 / 单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：记录本节点实际消耗的材料质量，扣除退回量及上游服务已含投入；期间及输出归属仅计算一次，再除以匹配的最终合格参考输出质量。保留原始量，不再次归一化已归一化的数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：per declared reference flow
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_harvest_records`
- 来源：`produce-cardboard-containers`

不继承原集合卡的数值范围。采集实际用量及不确定性；缺少适用范围证据不构成使用默认值或零值的理由。

#### 输出
##### 产品流
###### 采收果实（`harvested_fruit`）
使用采收前的秤重或周转箱记录。
- 选定流：越橘属果实（UUID未解析）
- 流属性/单位：Mass / kg
- 数量规则：称重或周转箱记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：每 1 kg 采收果实.

- 归一化基准：每声明的参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_mass_balance`
- 来源：`fao-gap-framework-2003`

### 过程：分选与初级调理（`p_conditioning`）
#### 输入
##### 产品流
###### 待调理采收果实（`conditioning_input_fruit`）
将接收重量与进入调理的采收批次关联。
- 选定流：已收获越橘属果实（UUID未解析）
- 流属性/单位：Mass / kg
- 数量规则：接收称重
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：每 1 kg 可销售果实.

- 归一化基准：每声明的参考流
- 基准类型：作物周期（`crop_cycle`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_mass_balance`
- 来源：`fao-gap-framework-2003`
##### 废物流
#### 输出
##### 产品流
###### 可销售果实（`saleable_fruit`）

仅在 `p_conditioning` 作业实际发生时记录该作业实测合格产出，保留物种、状态、等级、含水率、批次和真实移出交接点。此稳定行 id 表示实际路线产出；唯一最终参考产出为 reference_product_at_declared_handoff。保留原始产出并关联选定最终批次，不作为另一份最终产品重复计数。所列 UUID 仅适用于已独立确认的物理状态/交接点；不相容的上游/中间状态须另行核实或明确保持身份未解析。保留原阶段计量及采集记录。

- 选定流：其他浆果，越橘属水果 `b9b4cf8e-fbb5-46a3-a4ba-0c9c98d46745`
- 流属性/单位：Mass / kg
原始产出计量及核对：按 `cp_harvest_mass_balance` 称量实际作业净合格批次产出，保留毛重/皮重、拒收、库存、含水率及匹配后续批次记录，在最终归一化前核对。

- 数量规则：按 `cp_harvest_mass_balance` 实测实际作业净合格产出；保留原始批次数量及实际阶段处理量，依第8节最终交接归一化规则换算一次，不规定固定中间得率
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：实测实际作业/批次产出及处理量，在一次最终参考归一化前保留。

- 归一化基准：每声明的参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_mass_balance`
- 来源：`fao-gap-framework-2003`


##### 废物流

###### 分选次品（`conditioning_rejects`）
按去向和处理路线记录分选次品。
- 选定流：果实拒收物（UUID未解析）
- 流属性/单位：Mass / kg
- 数量规则：次品称重或质量平衡
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
原始活动或阶段基准：每 1 kg 可销售果实.

- 归一化基准：每声明的参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_mass_balance`
- 来源：`fao-gap-framework-2003`
### 过程：声明交接点合格产品计量（`declared_reference_handoff`）
本计量不新增加工、废物产生或排放。保留全部真实上游作业和损失，仅旁路有据未发生的活动。选择一个实际终端产品批次，系统汇总时将其成对内部转移抵销一次；不得把未启用路线、共产品或来源产出与交接产出相加为合格最终产出。

#### 输入
##### 产品流
###### 同一交接点实际路线合格产品 (`actual_route_product_for_handoff`)

仅计量既有声明交接点的合格产品，并匹配一份实际终端来源记录。成对内部转移与本参考表示同一事件，不是两笔销售。按实际物种/状态/交接点独立核实身份；仅对鲜态农场门产品确认的标识不能代表不相容调理状态或独立包装场状态。身份缺失须明确保留，不得靠复制相邻产出的 UUID 解决。
- 选定流：其他浆果，越橘属水果 `b9b4cf8e-fbb5-46a3-a4ba-0c9c98d46745`
- 流属性/单位：质量 / kg
- 数量规则：本同一交接点实测净合格质量，按 R/R × 1 kg 归一化；成对投入与合格产出相等，保留原始 R
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_declared_reference_handoff`

##### 废物流
##### 基本流
#### 输出
##### 产品流
###### 声明交接点参考产品 (`reference_product_at_declared_handoff`)

仅计量既有声明交接点的合格产品，并匹配一份实际终端来源记录。成对内部转移与本参考表示同一事件，不是两笔销售。按实际物种/状态/交接点独立核实身份；仅对鲜态农场门产品确认的标识不能代表不相容调理状态或独立包装场状态。身份缺失须明确保留，不得靠复制相邻产出的 UUID 解决。
- 选定流：其他浆果，越橘属水果 `b9b4cf8e-fbb5-46a3-a4ba-0c9c98d46745`
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_declared_reference_handoff`

##### 废物流
实际废物保留在其产生作业，不在此重复。
##### 基本流
实际释放保留在其负责的实体作业，不在此重复。

## 7. 分配与联产品处理
| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_saleable_reject` | 可销售果实、实际副产品和处置拒收物 | 优先细分直接计量作业。处置拒收物及保留损失不分得副产品份额，其生产和处理负荷保留在产生它们的可销售产品路线。只有功能有证据、被有意独立交付的产品才可进入有依据的联产品分配；一次性记录数量、依据和敏感性。不得按商品与废物的简单质量分流转走作物负荷。 | `iso-14044-2006` |
| `allocation_perennial_establishment` | perennial establishment | 按有记录的生产年限和年度产量分摊并披露敏感性。 | `iso-14044-2006` |
| `allocation_intercrop_shared_area` | shared plots | 使用实测面积/时间份额或有记录的物理/经济依据。 | `iso-14044-2006` |

具体身份卡不继承原集合卡的数量范围。实际数量由原始记录、库存/计量对账及声明参考流计算；在取得对应身份、单位、期间和边界一致的证据前，不提供默认量或数值筛查范围。缺少范围是质量披露项，并非零投入或完整性证明。

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_residual_precedence` | 未规定主方法分支的剩余共同负担 | 本 PCR 要求研究作联产品分配决策但未规定主方法的地方，统一执行以下优先顺序；已明确规定的类别专属主方法保持有效。先直接归属可分开的产出专属作业。剩余共同负担 B 只有在实测作业或生物服务记录证明驱动量 d_i 代表因果消耗时，才采用该物理驱动。产品可称量、有价值或等级较低本身均不构成因果依据，不能在面积、时间、质量和收入间任意切换。可比等级接受相同共同搬运服务时，仅在服务需求、状态及水分基准可比且有据时采用实测处理质量。份额 a_i=d_i/sum(d_j)，B_i=B*a_i。该共同作业没有可辩护的因果物理驱动时，采用同交接点、同期间经济份额 a_i=(q_i*p_i)/sum(q_j*p_j)，纳入全部独立预期产出，匹配数量/价格单位、币种和代表性价格，使用产出专属下游加工之前的价值。缺价格或分母证据使分配结果不完整，不能把产品价格记零或改称单一产出系统。披露合计为一的份额和重要替代方法敏感性；敏感性方法不是可任意替换的主结果。废物、留存残余和内部转移不获得联产品份额，其应归属的生产/处理负担仍保留在产出可售产品的路线中。未分配物理数量和质量平衡另行保留。本分支不自动给予替代信用；单独界定的替代情景须保留总清单及实际被替代功能证据。 | `ghg-protocol-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 按实际路线确认能源身份

按实际产品状态、作业、设备及供能记录选择能源交换。下列条件式卡片不是必用或穷尽的燃料清单。逐项记录适用性、所用载能体、供应商、服务期间、原生数量及分配；对于尚未表示的实际投入，须另建物理身份具体的卡片并核验UUID。未识别投入仍是明确的完整性缺口，不得记为零或笼统能源交换。人工、环境干燥或绕过某节点的证据，仅能支持相应作业的未使用结论。即使未列示例卡，也须保留全部必需作业的调查。

区分外购供能与现场转换。自产电力通过内部连接衔接前景发电过程，其实际燃料及排放只在发电节点计入一次；同一内部转移不得再计外购电力供应。外购热亦不得重复计入供应商侧燃料。将共用电表、承包服务已含能耗与现有卡片对账，同一物理数量仅归属一次。保留原始量、输出吞吐、共用服务分配及交付点后活动排除要求。逐载能体仅进行一次期间与输出归属，以相同产品单位下匹配的最终合格产出缩放至声明参考数量，不再次归一化已归一化数量。过程原生强度须通过实测吞吐衔接最终产出。这些要求不设用量默认值，也不证明数据集完整。

| requirement_id | collection_protocol_id | 必需作业及证据 |
| --- | --- | --- |
| `harvest_energy_identification` | `cp_harvest_records` | 越橘属采收须区分人工采摘、机械采收及实际蔓越莓采收与水处理路线。先确认机械或泵及承包覆盖再选能源，不对不同路线统一指定燃料。 原始活动或阶段基准：每 1 kg 采收果实. (`route-energy-fao`) |


### 材料及服务身份采集要求

依据供应商及活动记录识别每种实际材料或独立供应服务，分别记录组成或规格、数量、单位、节点和期间。完成数据集前须为每个具体身份建立独立交换；这些要求本身不是一条交换。与已有卡片及含料服务核对以免重复。复用资产按有证据的使用情况归属并保留实物量，按匹配的最终参考输出仅归一化一次。身份或使用证据缺失是完整性缺口，不是零使用。下列条件式示例不是完整物料清单，也不规定必须使用或用量。

| requirement_id | collection_protocol_id | 必需覆盖范围 |
| --- | --- | --- |
| `harvest_consumables_identification` | `cp_harvest_records` | 按作业记录实际采收辅助用品、耗材及田间包装 |


先按各采集协议保留原始场址、批次、周期及阶段数量与分母，并完成库存、损失、含水率和共产品归属核对；随后按实际归属的验收交付产品量归一化：归一化交换量 = 归属原始交换量 × 声明参考数量 / 同一边界和计量基准的验收产品量。多年生建植和共享作业先执行各自分摊规则，不得把内部转移数量设为最终参考数量。每声明的参考流指第 3 节的数量、单位和产品状态；数据包必须声明实际路线和门。

### 数据采集协议
| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cultivation_inputs` | `p_cultivation` | inputs | invoices, logs, meters | product; nutrient; amount; water; date; area | record reconciliation；原始汇总与分配：sum by plot/product | kg; kg nutrient; m3 | per operation | full crop cycle | each plot | 每声明的参考流 | 供应商声明和计量表核查记录 |
| `cp_harvest_records` | `p_harvest` | harvest energy | logs and invoices | equipment; energy; hours; crates | log/invoice reconciliation；原始汇总与分配：sum by operation 按路线确认要求：`harvest_energy_identification`: 越橘属采收须区分人工采摘、机械采收及实际蔓越莓采收与水处理路线。先确认机械或泵及承包覆盖再选能源，不对不同路线统一指定燃料。 原始活动或阶段基准：每 1 kg 采收果实. (`route-energy-fao`) 对每项适用投入核验实际使用、设备及供能，完成数据集前须按每种实际载能体分别建立具体交换。身份或数量证据缺失仍为待补证，不记为零。区分外购供应、内部发电及承包服务包含项，仅计入一次能耗；不以条件式示例替代未核实路线。 | kWh; L; h; kg | per event | harvest season | each line | 每声明的参考流 | 称重单、发票 |
| `cp_harvest_mass_balance` | `p_harvest,p_conditioning,p_rejects` | outputs | scale and destination records | input; saleable; reject; loss; destination | lot weighing；原始汇总与分配：input = outputs + loss | kg | per lot | harvest and conditioning | each lot | 每声明的参考流 | 经校准的秤和核对记录 |
| `cp_establishment_records` | `p_establishment` | establishment | land and planting register | area; year; plants; productive years | register and supplier records；原始汇总与分配：allocate by output | ha; year; kg/item | annual | establishment onward | each plot | 每声明的参考流 | invoice; register |
| `cp_conditioning_records` | `p_conditioning` | utilities | meter and production log | utility; lot; time | meter or documented allocation；原始汇总与分配：allocate by output | kWh; m3; h | lot/month | conditioning period | site | 每声明的参考流 | meter; log |
| `cp_managed_soil_nitrogen` | `p_cultivation` | direct and indirect soil emissions | nitrogen activity and method ledger | N sources and amounts; amendments; residue N and fate; area; dates; climate; soil; volatilisation; leaching; precursor; factors and units; receiving medium; upstream owner; stocks; accepted output | 按路径核对兼容氮活动，保留原始工作表和方法适用性，再归属并归一化一次。 逐条氮路径记录：本地量化、由具名兼容上游过程覆盖一次、有证据不适用或尚未解决。先选择IPCC层级及适用气候、土壤和投入类别，再选择因子；保留氮活动量、因子单位、不确定性及分子换算。NH3与NOx、硝酸盐与其他淋失物种须有依据地拆分，不把总前体氮视作单一化合物。另核对实际尿素和石灰施用的CO2，与制造及N2O区分，并记录方法、碳基准及上游归属。其他适用的土地利用、土壤碳、农药、磷、燃烧及水管理排放须采用兼容且有记录的方法；仅有四张氮排放卡不证明排放覆盖完整。实质性路径未量化时不得声明数据集完整。 | kg N; kg compound | application and period close | complete represented plot/season | actual plot | 每个声明的参考流 | 活动记录、因子原始来源、前体物质平衡及不确定性 |
| `cp_species_route_evidence` | `p_cultivation`; `p_harvest`; `p_conditioning` | 路线及参数适用性 | 田间台账及来源评估 | 物种；品种；地理；土壤；水管理；用途；作业；参数来源；兼容性；产出 | 区分蓝莓灌木生产与蔓越莓种植床生产。记录物种、基质或土壤、酸度管理、灌溉及实际采用的淹水或干湿采收。不将蓝莓营养或灌溉假设套用于蔓越莓，也不假定每次蔓越莓采收均淹水。记录物种、品种、地点、相关土壤及叶片证据、株龄、实际作业、产量、损失及报告期。每项采用的农艺参数须保留原始或地区来源，并解释产品、气候、土壤、技术及期间兼容性。所引地区指南支持路线调查，不提供通用用量。数据缺口限制相关数据集的结论，本PCR不虚构现场实测值。 | 原生单位及明确换算 | 每路线或季节及重大变化 | 完整所代表期间 | 实际来源地块 | 每个声明的参考流 | 农场记录；来源适用性判定；不确定性及缺失数据台账 |
### 计算规则
| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_normalize_saleable_mass` | all flow rows | 期间量 / 交付点可销售果实质量。 | quantity; saleable mass | per kg saleable fruit | `iso-14040-2006` |
| `calc_establishment_allocation` | `p_establishment` | 建园负荷 × 报告份额 / 年度可销售产量。 | burden; years; output | allocated burden | `iso-14044-2006` |
| `calc_mass_balance` | harvest and conditioning | 在称量不确定度内核对投入、可销售产出、次品和损失。 | lot records | reconciled totals | `fao-gap-framework-2003` |
| `calc_nutrient_basis` | fertilizer and amendments | 产品量 × 供应商养分比例，并保留两种量。 | product; declaration | product and nutrient mass | `fao-gap-framework-2003` |
| `calc_managed_soil_nitrogen` | `p_cultivation` | 为肥料、有机改良剂、还田残体及适用的管理土壤源选择兼容的直接和间接方法。直接 N2O-N 按适用氮活动乘以对应 EF1 分组因子并另计其他适用源；间接 N2O-N 按适用的挥发氮前体乘 EF4 加淋失或径流氮前体乘 EF5。N2O-N 仅乘44/28换算一次。NH3 与硝酸根须使用独立有依据的物种特定损失比例，不能把全部 NH3+NOx 当 NH3 或全部淋失氮当硝酸根。NH3-N 仅乘17/14、硝酸根氮仅乘62/14换算一次。分开保留组分、源库、介质、方法不确定性和负荷责任，已覆盖排放不得重复。缺少适用数据时不能声称完整，不虚构排放默认值。 | `cp_managed_soil_nitrogen` | molecular emission amounts per declared reference flow | `ipcc-managed-soils-2019`; `mass-balance-identity` |
| `chemical_species_mass_accounting` | `elementary_nutrient_emissions` | 最终基本交换使用已识别物质的质量和一个实际接收环境，养分／活动台账另存：该物种的 N2O-N × 44/28 为 N2O，NH3-N × 17/14 为 NH3，硝酸盐氮 × 62/14 为硝酸盐，磷酸盐磷 × 95/31 为磷酸盐。若选定流为元素磷，则报告 kg P，仅在物种口径有据时将磷酸盐质量乘 31/95。只有方法输出按元素计时才换算一次，实测化合物质量不得再换算。总养分损失不得无据归于单一物种，土壤残余／留存养分不是排放。保留直接／间接路径台账，不重复所选方法或上游清单已经包含的路径。因子不确定性范围只按其声明基准检查因子，不是最终化合物数量或场址排放的允许界限。用合格参考数量和匹配实测产出，将可归属化合物质量归一化一次。活动量、身份或接收环境未知时保留证据缺口，不得宣称完整。 | `cp_managed_soil_nitrogen`; 物种特定活动量台账、方法路径和因子基准、匹配合格产出 | 按身份区分的交换和对账活动记录 |  |

### 数据质量要求
| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | all rows | 声明种/品种、状态、等级、交付点和路线；未解析身份阻塞审查。 | 批次和供应商记录 |
| `dq_completeness` | all processes | 覆盖生产周期并核对投入、产出、次品和损失。 | 采集协议记录 |
| `dq_temporal` | all rows | 声明报告期、作物周期和多年生分摊。 | 农场登记簿 |
| `dq_measurement` | quantitative rows | 优先校准秤/表计并保留假设和不确定度。 | 校准记录 |
| `dq_disclosure` | published datasets | 披露缺失数据、估算、灌溉、改良剂、次品和分配。 | 质量声明 |

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_declared_reference_handoff` | `declared_reference_handoff` | 实际合格终端产品及成对转移 | 称量/批次/验收记录 | 物种；状态；等级；含水率/基准；交接点；actual_terminal_process_id；actual_terminal_output_row_id；lot/transfer_id；毛/皮/净质量 R；阶段原始总量/吞吐量；库存、拒收及去向 | 在既有交接点称量净合格 R，匹配唯一实际同批次/同状态终端来源，并核对前序损失及库存。若未发生条件性准备，采用最后实际纳入的适格产品产出，不虚构该准备作业。保留原活动记录及全部必需限定项。 | kg 及原生活动单位 | 每个合格批次 | 匹配生产及交接期间 | 既有声明生产者/初级交接点 | 每声明的参考流 | 校准称量、验收/等级记录、批次链、启用/旁路证据及闭合平衡 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_final_handoff_normalization` | 全部前景数量及实际路线产出 | R 为匹配单一物种/状态/等级/交接点/期间且实测为正的合格最终质量 kg，剔除皮重、拒收、共产品及留存库存。物理台账＝原始物理数量/R×1 kg，不乘负荷分配份额；归属清单贡献＝可归属原始数量/R×1 kg，保留分子原生单位及原有产品/期间归属。阶段强度 q_i＝Q_i/O_i 须先按实际关联 O_i 还原 Q_i＝q_i×O_i；已最终归一化后不得再次除以 R。交接两侧均为同一实测事件 R/R×1 kg，不是另一实体得率。仅纳入实际启用作业，旁路须记录并有据。R 缺失/非正或终端记录未关联会阻断完整归一化结果，不能记零。保留原始阶段数据，成对内部转移抵销一次。 | cp_declared_reference_handoff; original linked collection protocols | 按声明最终参考报告的原生数量 | `declared-handoff-measurement-definition` |

## 9. 验证规则
| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validation_reference_mass` | reference flow | 参考量为 1 kg 可销售果实并匹配交付点和质量基准。 | `iso-14040-2006` |
| `validation_mass_balance` | harvest and conditioning | 投入、可销售产出、次品和损失必须平衡，差额形成发现项。 | `fao-gap-framework-2003` |
| `validation_nutrient_declaration` | fertilizer and amendments | 产品量和养分基准可追溯至供应商或原始记录。 | `fao-gap-framework-2003` |
| `validation_boundary_disclosure` | all datasets | 检查起始条件、交付点、纳入、递归、建园和排除项。 | `iso-14044-2006` |
| `validation_quality_disclosure` | all datasets | 报告时间、地域、完整性、计量、估算和分配限制。 | `iso-14040-2006` |
| `validation_managed_soil_coverage` | nitrogen inputs, residues and emissions | 每个适用氮路径须按声明方法定量，或由具名兼容上游数据集覆盖一次。有依据的不适用应记录；缺少活动、因子、物种拆分、介质或归属仍是完整性阻断缺口。拒绝自动置零或重复直接、间接组分。 | `ipcc-managed-soils-2019` |
| `validation_species_route_evidence` | 全部所代表过程 | 区分蓝莓灌木生产与蔓越莓种植床生产。记录物种、基质或土壤、酸度管理、灌溉及实际采用的淹水或干湿采收。不将蓝莓营养或灌溉假设套用于蔓越莓，也不假定每次蔓越莓采收均淹水。记录物种、品种、地点、相关土壤及叶片证据、株龄、实际作业、产量、损失及报告期。每项采用的农艺参数须保留原始或地区来源，并解释产品、气候、土壤、技术及期间兼容性。所引地区指南支持路线调查，不提供通用用量。数据缺口限制相关数据集的结论，本PCR不虚构现场实测值。 | `osu-blueberry-route`; `umass-cranberry-route` |
| `validation_evidence_based_ranges` | 数量及筛查界限 | 不对土地、材料、水、产品或损失统一套用0–1000范围。使用实测记录及有依据的不确定性，核对同单位物理平衡，并保留精确声明参考量。今后任何数值筛查界限须注明投入、单位、分母、适用性及证据；异常值触发调查，不自动替换数值。 | `mass-balance-identity` |
| `validation_field_emission_coverage` | 田间排放及上游覆盖 | 逐条氮路径记录：本地量化、由具名兼容上游过程覆盖一次、有证据不适用或尚未解决。先选择IPCC层级及适用气候、土壤和投入类别，再选择因子；保留氮活动量、因子单位、不确定性及分子换算。NH3与NOx、硝酸盐与其他淋失物种须有依据地拆分，不把总前体氮视作单一化合物。另核对实际尿素和石灰施用的CO2，与制造及N2O区分，并记录方法、碳基准及上游归属。其他适用的土地利用、土壤碳、农药、磷、燃烧及水管理排放须采用兼容且有记录的方法；仅有四张氮排放卡不证明排放覆盖完整。实质性路径未量化时不得声明数据集完整。 | `ipcc-managed-soils-2019`; `ipcc-liming-urea-2006`; `mass-balance-identity` |


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_final_handoff_bypass` | 实际选定路线及全部条件旁路状态 | 按实际记录检查可选处理/包装/储存启用及省略两种状态：始终保留唯一必需交接参考；来源产品/状态/交接点与第3节一致；启用的实体行保留实测吞吐量，未启用实体活动不新增交换。要求原始合格质量、上游闭合、唯一转移配对及一次最终归一化；未知状态或缺少身份不得当作已成立分支。 | `declared-handoff-measurement-definition` |

## 10. 发布数据集画像
| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset；上游链接完整时为 background_dataset |
| downstream_use | 栽培越橘属水果的前景过程和生命周期模型构建 |
| allowed_use | 在声明的种/系统、交付点、期间和分配范围内建模 |
| excluded_use | 不得替代加工、冷冻、野生、苗木或不同系统 |
| required_metadata | 物种/品种; 地域; 生产系统; 核算期; 交付点; 等级; 灌溉; 投入; 产量; 不合格品; 分配; 上游关联 |
| required_quality_disclosure | 完整性、代表性、计量、估算、不确定度、分配和未解析 UUID |
| update_trigger | 系统、灌溉、投入、交付点、等级、分配或原始数据发生实质变化 |

证据适用性：引用的一般农场记录和采后框架不提供作物特定的产量、寿命、交接截止点或 LCA 分配默认值。这些属于本 PCR 的方法选择，应按实际物种、路线和期间限定，取得兼容的农艺证据后才能声称完整。不采用通用数值筛查区间；保留实物平衡、声明参考数量及有记录的不确定性要求。

## 11. 数据源
| source_id | type | reference | use |
| --- | --- | --- | --- |
| `iso-14040-2006` | standard | ISO 14040:2006 | 功能单位和质量框架 |
| `iso-14044-2006` | standard | ISO 14044:2006 | 边界、分配、递归和验证 |
| `fao-gap-framework-2003` | official_guidance | FAO Committee on Agriculture, COAG/2003/6, Development of a Framework for Good Agricultural Practices, section IV paragraphs 24–26 and Annex, https://www.fao.org/4/y8704e/y8704e.htm | 仅为一般监测和农场记录背景；作物特定路线、寿命、数量范围及 LCA 分配属于 PCR 选择，须补充适用证据。 |
| `ipcc-managed-soils-2019` | method_factor | IPCC 2019 Refinement, Volume 4, Chapter 11, sections 11.2.1 and 11.2.2 and Tables 11.1/11.3, https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf | Nitrogen activity and direct/indirect N2O methods; no berry-specific yield or universal per-product emission default |
| `mass-balance-identity` | method_factor | Physical conservation of mass and nitrogen, as defined by the stated PCR calculation and precursor ledgers | Conservation constraints only, not measured loss fractions or empirical factors |
| `fao-fertilizer-identities` | official_guidance | FAO Fertilizer Specifications, https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/plantnutrition/fertspecs/en/ | 条件性具体身份和方法依据；不证明场址使用，也不设定用量 |
| `fao-organic-nutrients` | official_guidance | FAO How to Make and Use Compost, https://www.fao.org/4/i2230e/i2230e.pdf | 条件性具体身份和方法依据；不证明场址使用，也不设定用量 |
| `produce-cardboard-containers` | official_guidance | FAO, Prevention of post-harvest food losses, section 6.5.3. https://www.fao.org/4/t0073e/T0073E03.HTM | 条件式纸板容器身份；实际食品接触适用性、等级、纤维组成、使用及复用需记录证明。 |
| `route-energy-fao` | official_guidance | FAO, Energy-smart food for people and climate (2011), Annex 2; and Energy use in agriculture and industry, Annex IV. https://www.fao.org/4/i2454e/i2454e00.pdf ; https://www.fao.org/4/Q1085e/q1085e0d.htm | 仅支持设备及载能体可能性，适用性由现场记录确定；不采用能耗强度、燃料比例或默认组合。 |
| `osu-blueberry-route` | extension_guidance | OSU Extension, EM 9179, Growing Berries on the Oregon Coast: Blueberries. https://extension.oregonstate.edu/sites/extd8/files/documents/em9179.pdf | 有地域限制的蓝莓土壤、灌溉及营养背景；不强制采用pH或施肥剂量。 |
| `umass-cranberry-route` | extension_guidance | UMass Cranberry Station, Nutrition Management for Producing Bogs. https://www.umass.edu/agriculture-food-environment/cranberry/cranberry-chart-book/nutrition-management-for-producing-bogs | 蔓越莓种植床、水管理及营养计划背景；不外推至所有越橘属作物。 |
| `ipcc-liming-urea-2006` | method_factor | IPCC 2006 Guidelines, Volume 4, Chapter 11, sections 11.3 and 11.4. https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_11_Ch11_N2O%26CO2.pdf | 适用的石灰及尿素施用CO2覆盖，与肥料制造及管理土壤N2O区分。 |
| `ghg-protocol-product-standard-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter 9, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般分配优先顺序及可比交接点经济价值基准。适用条件和明确的剩余分支是本 PCR 的方法约定；该来源不规定本产品因果系数、价格或产出数量。 |

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `declared-handoff-measurement-definition` | method_factor | 本 PCR 第3、6及8节：同一合格交接质量除以自身再乘声明参考数量；属于物理转移配对及量纲归一化恒等式，不是经验得率或新增实体操作。 | 唯一合格参考及实测路线吞吐关联 |
