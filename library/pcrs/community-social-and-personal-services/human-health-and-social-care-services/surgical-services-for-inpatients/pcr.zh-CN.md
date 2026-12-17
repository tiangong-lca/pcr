---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.surgical-services-for-inpatients
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 住院外科服务

## 1. 范围与适用性

本类别覆盖医生指导下为已住院患者提供、旨在治愈、恢复或维持健康的外科服务。跨机构覆盖外科专科、开放、微创及机器人辅助方式、急诊与择期路径以及实际麻醉路线；不以医院、品牌或器械型号定义类别。参考对象为住院病例，而非通用一次手术。[un-cpc-2025]

排除未办理住院的门诊或日间诊疗（93121/93122）、牙科及口腔外科（包括为住院患者提供的牙科手术，93123）、妇科及产科住院服务（93112）、精神科住院服务（93113）和无关的内科住院诊疗（93119）。相关麻醉、诊断、药事、护理、重症监护、清洁及出院工作是指定外科病例的归属组成部分，不另增完整产出；独立销售的这些服务保留自身边界。救护车及出院后康复在本次入院至终点服务之外，可在路径研究中单独关联。[un-cpc-2025]

汇总前固定诊断及操作组、适应证、严重度及合并症、年龄组、急诊属性、手术及麻醉方式、植入物或器械路线、重症监护、入院及终点、质量与结局指标。每层分别保留住院病例数、手术次数、手术室及麻醉分钟、病房占用床小时和重症床小时。同次住院中的返台增加资源消耗但不产生另一住院病例；再入院为关联的新病例。仅比较功能、结局及边界相匹配的数据；需要加权组合时报告实际病例构成，不把混合平均视为普遍可互换服务。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.surgical-services-for-inpatients |
| classification_refs | CPC 3.0 93111; exact |
| covered_products | 医生指导的住院外科服务；各机构及适用手术路径 |
| excluded_products | 门诊、牙科、妇产科及精神科住院服务、独立其他住院服务、救护车与院后康复 |
| representative_product | 固定病例层的一次已完成住院外科服务；非全类别数值代理 |
| production_route | 入院及术前评估 → 手术与麻醉 → 复苏及相关病房或重症护理 → 明确终点；并行复用处理与支持 |
| market_state | 具备记录的已交付服务；收费金额不是功能数量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为固定临床病例层交付医生指导的住院外科服务 |
| How much | 一个有唯一病例标识的完整住院病例 |
| How well | 声明实际临床规范、患者安全、感染控制和结局；不得把完成服务等同治愈 |
| How long or cycle | 从入院至已记录的出院、转院或死亡；分别记录各阶段时长 |
| reference_flow_link | `episode` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的住院外科服务病例 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 病例标识; 诊断及操作层; 适应证与严重度; 年龄组与急诊属性; 手术及麻醉方式; 植入物; 手术次数; 各阶段时间戳; 病房与重症床小时; 实际质量和结局; 终点; 机构及分包边界; 供应地点; 时期及能源; 资本与复用寿命范围; 废物去向 |

Item(s)只计数指定病例，既非床日也非手术小时，亦不建立天工产品流身份。数据集元数据必须声明全部限定信息。参考产品UUID在兼容服务流直读核实前保持空缺。[ghg-product-2011]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| episode_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 以cp_episode核对同层唯一住院病例；仅在病例分母为正时归一化。 |
| phase_time | episode | 时间 | h | 按实际时间戳计时；床日定义为24占用床小时，不能据此把床日换成病例。手术分钟、麻醉分钟、病房及重症小时不相加为同一计数。 |
| energy_conversion | or_power; sterile_power; ward_power | 能量 | kWh | 保留原始电表kWh；需MJ时仅一次乘3.6；不把热量与电量合并。 |
| gas_formulation | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; propofol; bupivacaine | 质量 | kg | 气体体积须有温度、压力和密度；液体体积须有批次密度；制剂与活性成分分开，不能把药瓶数当作排放质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 患者已进入本次外科住院路径，使用实际设施；患者身体不是产品投入质量 |
| starting_condition_role | foreground_start |
| product_classification_scope | 外科住院病例服务，不扩展到相邻独立服务 |
| recursive_input_rule | 分包同类病例组件仅作为范围明确的输入计一次；扣除本院重叠资源，不以病例数递归重复全服务 |
| upstream_dataset_requirement | 实际公用工程、逐项药品与耗材、器械和建筑制造、洗涤灭菌、运输及处理清单 |
| disclosure | 入院与终点、病例层、阶段、资本、分包、运输、排除、数据缺口和所有上游边界 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_episode | 纳入术前、手术与麻醉、复苏、相关病房和重症、院内检查、药品、清洁与出院组件；不因跨部门或外包而遗漏。独立非外科病例不并入。 | un-cpc-2025; cabg-lca-2025 |
| boundary_reuse | 纳入真实使用的单次用品制造及报废、复用品制造寿命份额与每次清洗灭菌；按器械实际工艺采用蒸汽或低温路线，不能用环境目标替代临床处理要求。 | cdc-sterilization-2023; cabg-lca-2025 |
| boundary_support | 纳入归属暖通、待机、洗涤、维修、设施及器械资本份额。运输与上下游交接须声明；患者及员工通勤可另作敏感性模块，不默认为零，也不把本服务称作完整终身治疗路径。 | ghg-product-2011; cabg-lca-2025 |
| boundary_waste | 按具体物质、污染和真实接收处理路线分开废物；处理厂排放由该厂清单提供，院内实际排放单独列出。未明确处理的数据不足以建立完整生命周期。 | who-healthcare-waste-2024 |

## 6. 过程清单结构

各卡为有条件的原子交换，不是通用外科套装。缺失路线须有证据注明不适用；适用但未计量的流为缺失而非零。每项其他实际药品、材料、能源、包装组件、特定植入物、制冷剂及污染物均须另建卡；若实际使用HFC-134a，则分别列投入及空气排放，其他制冷剂采用自身身份。诊断检验和外部洗涤采用范围明确的具体服务交换，或拆解资源，不能同时计入。建筑和设备份额是上游资产投入，并非每年重新采购。

本节具体药品和器械（例如髋关节植入柄及不同麻醉剂）为作者初始化的条件候选，必须由实际临床物料记录和兼容天工直读身份核实，不是CABG研究已使用或已验证身份、安全性或适用性的产品。cabg-lca-2025仅支持病例分层、资源采集与过程方法，不确认这些具体候选。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| surgery | 入院、手术、麻醉及复苏 | required | 实际病例所需；逐行条件适用 | foreground_production | per reference flow |
| reprocess | 器械清洗及灭菌 | conditional | 仅实际复用处理；分包时用覆盖范围替代 | foreground_production | per reference flow |
| ward | 归属病房及重症护理 | required | 实际病例所需；逐行条件适用 | foreground_production | per reference flow |
| facility | 共享设施、资产及废物交接 | required | 实际病例所需；逐行条件适用 | foreground_production | per reference flow |

### 过程：入院、手术、麻醉及复苏（`surgery`）

#### 输入

##### 产品流

###### 无菌棉外科纱布（`swab_input`）

使用时称量实际供应及拆封未用纱布，核对保留标本与分别称量的污染纱布废物。

- 选定流：无菌棉外科纱布
- 流属性/单位：质量 / kg
- 数量规则：使用时称量实际供应及拆封未用纱布，核对保留标本与分别称量的污染纱布废物。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`cabg-lca-2025`

###### 不锈钢皮下注射针（`needle_input`）

使用时记录针的实际质量及数量；塑料注射器筒、锐器容器与包装为不同交换。

- 选定流：不锈钢皮下注射针
- 流属性/单位：质量 / kg
- 数量规则：使用时记录针的实际质量及数量；塑料注射器筒、锐器容器与包装为不同交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`cabg-lca-2025`

###### 输血用红细胞浓缩制品（`red_cells`）

仅适用实际输血；记录产品规格、交付、输注、退回与废弃质量；血袋及上游血液采集处理采用互不重叠范围。

- 选定流：输血用红细胞浓缩制品
- 流属性/单位：质量 / kg
- 数量规则：仅适用实际输血；记录产品规格、交付、输注、退回与废弃质量；血袋及上游血液采集处理采用互不重叠范围。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_medicine`

###### 充气用医用二氧化碳（`insufflation_co2`）

仅在实际手术方式采用二氧化碳充气时纳入；保留供应来源、交付质量、捕集及实际排出量；空气排放须有独立物种及来源特定行和平衡。

- 选定流：充气用医用二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：仅在实际手术方式采用二氧化碳充气时纳入；保留供应来源、交付质量、捕集及实际排出量；空气排放须有独立物种及来源特定行和平衡。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 电力，交流电（`or_power`）

计量手术室、麻醉及复苏用电，包括归属的暖通和待机；排除另记的复用处理与病房电量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：计量手术室、麻醉及复苏用电，包括归属的暖通和待机；排除另记的复用处理与病房电量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`cabg-lca-2025`

###### 医用氧气（`oxygen`）

实际供应时，记录本病例交付氧气，并一次计入钢瓶或管道损失；气体体积按注明的温度、压力和密度换算。

- 选定流：医用氧气
- 流属性/单位：质量 / kg
- 数量规则：实际供应时，记录本病例交付氧气，并一次计入钢瓶或管道损失；气体体积按注明的温度、压力和密度换算。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`cabg-lca-2025`

###### 麻醉用氧化亚氮（`nitrous_oxide`）

仅在使用时纳入；核对该化学品库存、麻醉机交付、回收与实际供给损失。

- 选定流：麻醉用氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：仅在使用时纳入；核对该化学品库存、麻醉机交付、回收与实际供给损失。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`cabg-lca-2025`

###### 七氟烷液体（`sevoflurane`）

仅适用七氟烷路线；核对发出、退回、废弃和输送液体量；不得以地氟烷用量替代。

- 选定流：七氟烷液体
- 流属性/单位：质量 / kg
- 数量规则：仅适用七氟烷路线；核对发出、退回、废弃和输送液体量；不得以地氟烷用量替代。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 地氟烷液体（`desflurane`）

仅在所声明地区和时期实际使用时纳入；与每种其他挥发剂分别计量。

- 选定流：地氟烷液体
- 流属性/单位：质量 / kg
- 数量规则：仅在所声明地区和时期实际使用时纳入；与每种其他挥发剂分别计量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 异氟烷液体（`isoflurane`）

仅适用异氟烷路线；采用其独立交付及库存平衡。

- 选定流：异氟烷液体
- 流属性/单位：质量 / kg
- 数量规则：仅适用异氟烷路线；采用其独立交付及库存平衡。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 丙泊酚注射乳剂（`propofol`）

使用时，分别记录制剂质量、浓度、给药量和未用余液；不得把制剂质量当作活性成分质量。

- 选定流：丙泊酚注射乳剂
- 流属性/单位：质量 / kg
- 数量规则：使用时，分别记录制剂质量、浓度、给药量和未用余液；不得把制剂质量当作活性成分质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_medicine`

###### 布比卡因注射液（`bupivacaine`）

区域或局部麻醉路线实际使用时，记录具体制剂和剂量；不假定与全身麻醉临床等效。

- 选定流：布比卡因注射液
- 流属性/单位：质量 / kg
- 数量规则：区域或局部麻醉路线实际使用时，记录具体制剂和剂量；不假定与全身麻醉临床等效。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_medicine`

###### 氯化钠冲洗液（`saline_irrigation`）

使用时，计量所供溶液和浓度；区分交付液体、剩余产品及排出废水。

- 选定流：氯化钠冲洗液
- 流属性/单位：质量 / kg
- 数量规则：使用时，计量所供溶液和浓度；区分交付液体、剩余产品及排出废水。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`cabg-lca-2025`

###### 聚丙烯手术铺单（`drape`）

仅适用一次性聚丙烯铺单；称量实际拆封与废弃铺单，包括拆封未用品。

- 选定流：聚丙烯手术铺单
- 流属性/单位：质量 / kg
- 数量规则：仅适用一次性聚丙烯铺单；称量实际拆封与废弃铺单，包括拆封未用品。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`cabg-lca-2025`

###### 丁腈外科手套（`glove`）

使用时记录手套组成与质量；乳胶及其他材质产品另设流。

- 选定流：丁腈外科手套
- 流属性/单位：质量 / kg
- 数量规则：使用时记录手套组成与质量；乳胶及其他材质产品另设流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`cabg-lca-2025`

###### 可复用不锈钢手术刀柄（`scalpel_share`）

复用时，按有证据的实际使用次数分配制造和报废；灭菌单独记账，但供应的每次使用数据已含灭菌时不重复计入。

- 选定流：可复用不锈钢手术刀柄
- 流属性/单位：物品数量 / Item(s)
- 数量规则：复用时，按有证据的实际使用次数分配制造和报废；灭菌单独记账，但供应的每次使用数据已含灭菌时不重复计入。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`cabg-lca-2025`

###### 钛合金股骨髋关节柄（`implant`）

仅在使用该具体植入物时纳入；记录设计、材料、包装和植入质量。其他植入物及器械分别列项。

- 选定流：钛合金股骨髋关节柄
- 流属性/单位：质量 / kg
- 数量规则：仅在使用该具体植入物时纳入；记录设计、材料、包装和植入质量。其他植入物及器械分别列项。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

#### 输出

##### 产品流

###### 已完成的住院外科服务病例（`episode`）

1 Item(s)；固定病例层内的一次住院病例，从入院至出院、转院或死亡，注明实际终点和结局。

- 选定流：已完成的住院外科服务病例
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_episode`
- 来源：`un-cpc-2025`

##### 基本流

###### 充气排放的化石二氧化碳，排入空气（`insufflation_fossil_co2_air`）

仅记录来源已核实的化石充气CO2实际非燃烧排放。用cp_gas及cp_release核对同病例组供给质量、留存、捕集、回收和其他去向，最后仅归一一次；不自动采用全部排放比例，也不重复锅炉排放。来源不明保持未解决，证据须区分化石和生物来源量。

- 选定流：充气排放的化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录来源已核实的化石充气CO2实际非燃烧排放。用cp_gas及cp_release核对同病例组供给质量、留存、捕集、回收和其他去向，最后仅归一一次；不自动采用全部排放比例，也不重复锅炉排放。来源不明保持未解决，证据须区分化石和生物来源量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`

###### 充气排放的生物二氧化碳，排入空气（`insufflation_biogenic_co2_air`）

仅记录来源已核实的生物充气CO2实际非燃烧排放。用cp_gas及cp_release核对同病例组供给质量、留存、捕集、回收和其他去向，最后仅归一一次；不自动采用全部排放比例，也不重复锅炉排放。来源不明保持未解决，证据须区分化石和生物来源量。

- 选定流：充气排放的生物二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录来源已核实的生物充气CO2实际非燃烧排放。用cp_gas及cp_release核对同病例组供给质量、留存、捕集、回收和其他去向，最后仅归一一次；不自动采用全部排放比例，也不重复锅炉排放。来源不明保持未解决，证据须区分化石和生物来源量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`

###### 氧化亚氮，排入空气（`n2o_air`）

存在排放时，依据实际交付、泄漏、销毁及留存证据计量或核算氧化亚氮排放；总NOx测量不得替代氧化亚氮。仅排至室外的废气抽除不等于销毁。

- 选定流：氧化亚氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：存在排放时，依据实际交付、泄漏、销毁及留存证据计量或核算氧化亚氮排放；总NOx测量不得替代氧化亚氮。仅排至室外的废气抽除不等于销毁。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`
- 来源：`cabg-lca-2025`

###### 七氟烷，排入空气（`sevo_air`）

仅记录七氟烷实际排放；用有记录的物种平衡核对呼出、泄漏与液体溢出；不采用通用排放比例。

- 选定流：七氟烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录七氟烷实际排放；用有记录的物种平衡核对呼出、泄漏与液体溢出；不采用通用排放比例。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`
- 来源：`cabg-lca-2025`

###### 地氟烷，排入空气（`des_air`）

仅记录实测路线的地氟烷排放；区分回收质量和销毁质量。

- 选定流：地氟烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录实测路线的地氟烷排放；区分回收质量和销毁质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`
- 来源：`cabg-lca-2025`

###### 异氟烷，排入空气（`iso_air`）

仅记录实测路线的异氟烷排放；不得套用另一麻醉剂的排放因子。

- 选定流：异氟烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录实测路线的异氟烷排放；不得套用另一麻醉剂的排放因子。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`
- 来源：`cabg-lca-2025`

### 过程：器械清洗及灭菌（`reprocess`）

#### 输入

##### 产品流

###### 聚丙烯灭菌包布（`wrap_input`）

采用该包装路线时，计量每批实际聚丙烯包布并分配至病例载荷；复用容器为独立寿命资产。

- 选定流：聚丙烯灭菌包布
- 流属性/单位：质量 / kg
- 数量规则：采用该包装路线时，计量每批实际聚丙烯包布并分配至病例载荷；复用容器为独立寿命资产。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material_reprocess`
- 来源：`cdc-sterilization-2023`

###### 电力，交流电（`sterile_power`）

将清洗机、干燥机与灭菌器批次实测电量分配给病例实际载荷，包括失败循环和归属闲置能耗。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：将清洗机、干燥机与灭菌器批次实测电量分配给病例实际载荷，包括失败循环和归属闲置能耗。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

###### 外购饱和蒸汽（`steam`）

外购蒸汽时，记录交付能量与压力或品质；现场制汽时，改记实际燃料、水和锅炉排放，不叠加外购蒸汽上游。

- 选定流：外购饱和蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：外购蒸汽时，记录交付能量与压力或品质；现场制汽时，改记实际燃料、水和锅炉排放，不叠加外购蒸汽上游。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

###### 器械再处理用纯化水（`wash_water`）

计量实际清洗、漂洗以及边界内制汽用水；注明上游纯化，避免将外购蒸汽冷凝水再次算作新供水。

- 选定流：器械再处理用纯化水
- 流属性/单位：体积 / m3
- 数量规则：计量实际清洗、漂洗以及边界内制汽用水；注明上游纯化，避免将外购蒸汽冷凝水再次算作新供水。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

###### 蛋白酶器械清洗剂（`enzyme_detergent`）

使用时记录该单一供应清洗剂制剂、浓度及实测用量；其他清洗剂另设产品交换。

- 选定流：蛋白酶器械清洗剂
- 流属性/单位：质量 / kg
- 数量规则：使用时记录该单一供应清洗剂制剂、浓度及实测用量；其他清洗剂另设产品交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

###### 过氧化氢水溶液灭菌剂（`h2o2`）

仅适用实际低温过氧化氢路线；记录浓度、消耗质量及残留去向；不假定所有器械均采用此路线。

- 选定流：过氧化氢水溶液灭菌剂
- 流属性/单位：质量 / kg
- 数量规则：仅适用实际低温过氧化氢路线；记录浓度、消耗质量及残留去向；不假定所有器械均采用此路线。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

###### 环氧乙烷灭菌剂（`eto`）

仅在实际使用时纳入；记录批次用量、治理与转移；记录适用的器械处理说明。

- 选定流：环氧乙烷灭菌剂
- 流属性/单位：质量 / kg
- 数量规则：仅在实际使用时纳入；记录批次用量、治理与转移；记录适用的器械处理说明。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sterile`
- 来源：`cdc-sterilization-2023`

#### 输出

##### 基本流

###### 环氧乙烷，排入空气（`eto_air`）

仅记录实际治理后未受控的环氧乙烷排放；不得将全部购入灭菌剂等同于空气排放。

- 选定流：环氧乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅记录实际治理后未受控的环氧乙烷排放；不得将全部购入灭菌剂等同于空气排放。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release_reprocess`
- 来源：`cdc-sterilization-2023`

### 过程：归属病房及重症护理（`ward`）

#### 输入

##### 产品流

###### 住院护理用自来水（`ward_water`）

计量或按因果关系归属病房及患者护理实际用水，排除另记的复用处理水和蒸汽供给；核对废水及其他真实去向。

- 选定流：住院护理用自来水
- 流属性/单位：体积 / m3
- 数量规则：计量或按因果关系归属病房及患者护理实际用水，排除另记的复用处理水和蒸汽供给；核对废水及其他真实去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material_ward`
- 来源：`cabg-lca-2025`

###### 已制备住院患者膳食（`meal`）

本次住院实际提供时，按明确菜单、份量及膳食要求计数，并关联真实制备清单；剩食、餐盘及包装分别记录；不假定跨病例固定菜单。

- 选定流：已制备住院患者膳食
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本次住院实际提供时，按明确菜单、份量及膳食要求计数，并关联真实制备清单；剩食、餐盘及包装分别记录；不假定跨病例固定菜单。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material_ward`
- 来源：`ghg-product-2011`

###### 电力，交流电（`ward_power`）

计量或按因果关系归属术前、术后及相关重症监护电量，与手术室和灭菌用电区分。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：计量或按因果关系归属术前、术后及相关重症监护电量，与手术室和灭菌用电区分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy_ward`
- 来源：`cabg-lca-2025`

###### 头孢唑林注射制剂（`cefazolin`）

使用时记录实际制剂、活性成分、给药与未用余药；其他药品分别建行。

- 选定流：头孢唑林注射制剂
- 流属性/单位：质量 / kg
- 数量规则：使用时记录实际制剂、活性成分、给药与未用余药；其他药品分别建行。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_medicine_ward`

###### 可复用棉床单（`linen`）

使用时按有证据的次数分配制造负荷，洗涤能量、水与化学品另计；外供洗涤数据仅替代其已覆盖操作。

- 选定流：可复用棉床单
- 流属性/单位：质量 / kg
- 数量规则：使用时按有证据的次数分配制造负荷，洗涤能量、水与化学品另计；外供洗涤数据仅替代其已覆盖操作。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset_ward`
- 来源：`cabg-lca-2025`

### 过程：共享设施、资产及废物交接（`facility`）

#### 输入

##### 产品流

###### 次氯酸钠消毒液（`hypochlorite`）

仅在实际采用该表面消毒剂时纳入；记录产品浓度、稀释水和消耗质量，并匹配既定清洁路线；其他消毒剂分别建卡。

- 选定流：次氯酸钠消毒液
- 流属性/单位：质量 / kg
- 数量规则：仅在实际采用该表面消毒剂时纳入；记录产品浓度、稀释水和消耗质量，并匹配既定清洁路线；其他消毒剂分别建卡。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material_facility`
- 来源：`cdc-sterilization-2023`

###### 医疗住院建筑（`building`）

按有证据的全寿命占用面积时间归属实际建造、维护和报废份额；不得逐年重置整栋建筑清单。

- 选定流：医疗住院建筑
- 流属性/单位：面积 / m2
- 数量规则：按有证据的全寿命占用面积时间归属实际建造、维护和报废份额；不得逐年重置整栋建筑清单。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset_facility`
- 来源：`ghg-product-2011`

###### 麻醉工作站（`anaesthesia_machine`）

使用时，按有证据的寿命期使用分配实际制造与报废清单；运行能耗另计。

- 选定流：麻醉工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：使用时，按有证据的寿命期使用分配实际制造与报废清单；运行能耗另计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset_facility`
- 来源：`cabg-lca-2025`

###### 现场锅炉用天然气（`natural_gas`）

仅在现场燃烧供应所分配热量或蒸汽时纳入；采用燃料计量和实测热值，不重复计入外购蒸汽上游。本行保留全部净耗用的供应责任，燃烧排放计算仅采用燃烧端投入。

- 选定流：现场锅炉用天然气
- 流属性/单位：能量 / MJ
- 数量规则：仅在现场燃烧供应所分配热量或蒸汽时纳入；采用燃料计量和实测热值，不重复计入外购蒸汽上游。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy_facility`
- 来源：`ghg-product-2011`

#### 输出

##### 废物流

###### 血液污染的棉外科纱布（`swabs`）

分别称量并记录接收方与实际感染性废物处理；关联处理数据已含排放时，不再重复计入。

- 选定流：血液污染的棉外科纱布
- 流属性/单位：质量 / kg
- 数量规则：分别称量并记录接收方与实际感染性废物处理；关联处理数据已含排放时，不再重复计入。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

###### 废不锈钢皮下注射针（`needle_waste`）

产生时，对锐器单独称量并扣除容器皮重，追踪实际安全处理；塑料注射器与容器为不同物料流。

- 选定流：废不锈钢皮下注射针
- 流属性/单位：质量 / kg
- 数量规则：产生时，对锐器单独称量并扣除容器皮重，追踪实际安全处理；塑料注射器与容器为不同物料流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

###### 待处置切除人体组织（`tissue`）

仅在弃置时纳入；记录病理性废物去向；仍在检验中的临床标本不作为最终处置。

- 选定流：待处置切除人体组织
- 流属性/单位：质量 / kg
- 数量规则：仅在弃置时纳入；记录病理性废物去向；仍在检验中的临床标本不作为最终处置。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

###### 未用丙泊酚注射乳剂（`propofol_waste`）

弃置时保留具体药品身份、制剂和收集路线；不得假定排入普通下水道。

- 选定流：未用丙泊酚注射乳剂
- 流属性/单位：质量 / kg
- 数量规则：弃置时保留具体药品身份、制剂和收集路线；不得假定排入普通下水道。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

###### 未污染聚丙烯灭菌包布（`wrap_waste`）

产生时称量并追踪实际回收或处置接收方；不自动赋予避免生产抵扣。

- 选定流：未污染聚丙烯灭菌包布
- 流属性/单位：质量 / kg
- 数量规则：产生时称量并追踪实际回收或处置接收方；不自动赋予避免生产抵扣。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

###### 待处理医院废水（`wastewater`）

计量实际混合医院废水，保留血液、药品、化学污染及处理去向信息；分流危险液体另计。

- 选定流：待处理医院废水
- 流属性/单位：体积 / m3
- 数量规则：计量实际混合医院废水，保留血液、药品、化学污染及处理去向信息；分流危险液体另计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`who-healthcare-waste-2024`

##### 基本流

###### 化石二氧化碳，排入空气（`co2_air`）

仅适用现场实际化石燃料燃烧；采用实测排放或经审查的燃料碳平衡；实际存在的其他燃烧物种分别建行。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅适用现场实际化石燃料燃烧；采用实测排放或经审查的燃料碳平衡；实际存在的其他燃烧物种分别建行。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release_facility`
- 来源：`ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_causal | 先用分表、逐病例发料及操作记录细分。不可细分的手术室负荷采用实测负荷时间及归属待机；病房或重症按同区实测占用床小时及强度；灭菌按实际批次载荷与运行参数。分配前说明因果关系；床日不是手术耗材的默认驱动。 | ghg-product-2011 |
| allocation_denominator | 每个病例层的分母为正的实际病例数。失败操作、返台、取消但已消耗的材料、闲置与等待必须归属或另作透明残余账户，并核对总量；不得删除或分给不存在的服务。 | ghg-product-2011 |
| allocation_lifetime | 复用品和资本按有证据的全寿命使用量归属，保留跨病例、用户、时期的累计份额台账，不超过一；维修、初始制造、报废、灭菌与洗涤边界互不重叠。寿命分母未知须披露并做敏感性分析。 | cabg-lca-2025 |
| allocation_bundle | 本病例相关护理不是共产品；独立服务或其他患者共享资源先按实际组件细分。不可因果分配时，说明替代依据并比较结果，收费不得自动取代物理驱动。废物回收抵扣需独立方法和去向证据。 | ghg-product-2011; who-healthcare-waste-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | surgery | episode | 病例及阶段台账 | 病例标识；层；适应证；严重度；急诊属性；方式；手术次数；各阶段时间戳；病房和重症占用小时；终点；结局 | 用临床管理记录核实入院及终点，匿名化个人身份；区分病例、手术及阶段计时。 | Item(s); h | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_energy | surgery | or_power | 计量与负荷时间台账 | 表计；kWh；供应地域、组合及电压；阶段；负荷时间；待机；区域；全部用户分母 | 分阶段计量，区分燃气或热量与电力；核对总用量、待机和上游范围。仅采集 surgery 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kWh | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_energy_ward | ward | ward_power | 计量与负荷时间台账 | 表计；kWh；供应地域、组合及电压；阶段；负荷时间；待机；区域；全部用户分母 | 分阶段计量，区分燃气或热量与电力；核对总用量、待机和上游范围。仅采集 ward 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kWh | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_energy_facility | facility | natural_gas | 计量与负荷时间台账 | 表计；kWh；燃料MJ；热值；供应地域、组合及电压；阶段；负荷时间；待机；区域；全部用户分母。记录计量点、燃料牌号、同期库存期初期末、外部收货及未用转出、燃烧端读数、损失和非燃烧用途去向、密度、低位热值及证据。 | 分阶段计量，区分燃气或热量与电力；核对总用量、待机和上游范围。仅采集 facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kWh; MJ | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_gas | surgery | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; insufflation_co2 | 逐化学品库存及交付台账 | 药剂；质量或体积；温度；压力；密度；麻醉机记录；钢瓶及药瓶库存；退回；溢出；泄漏；回收；销毁 | 逐化学品核对，包括管道损失与回收；保留有记录的转化及不确定性。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_medicine | surgery | red_cells; propofol; bupivacaine | 逐制剂药品台账 | 产品/制剂/浓度/活性成分；选择逐病例或跨期库存边界及时段；毛发出/可用退回/已净耗用状态；药房病区期初期末未耗用库存，含未实际退回的可用留存及待确定去向隔离未用产品；外部收货/互斥未用外退转出；内部药房病区领退；给药/拆封未用/过期/废弃/溢出质量及去向；包装 | 按medicine_balance互斥选择逐病例实物记录或同边界跨期库存核对。逐病例须排除全部未耗用可用留存，不只扣实际退回；已净值不再次扣退。跨期同边界内部领退抵消，损耗及废物去向保留且仅计一次；称量或用可追溯体积密度，分开制剂及包装。仅采集 surgery 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_medicine_ward | ward | cefazolin | 逐制剂药品台账 | 产品/制剂/浓度/活性成分；选择逐病例或跨期库存边界及时段；毛发出/可用退回/已净耗用状态；药房病区期初期末未耗用库存，含未实际退回的可用留存及待确定去向隔离未用产品；外部收货/互斥未用外退转出；内部药房病区领退；给药/拆封未用/过期/废弃/溢出质量及去向；包装 | 按medicine_balance互斥选择逐病例实物记录或同边界跨期库存核对。逐病例须排除全部未耗用可用留存，不只扣实际退回；已净值不再次扣退。跨期同边界内部领退抵消，损耗及废物去向保留且仅计一次；称量或用可追溯体积密度，分开制剂及包装。仅采集 ward 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_material | surgery | swab_input; needle_input; saline_irrigation; drape; glove; implant | 具体材料及植入物台账 | 单一材料或产品；组成；质量；拆封未用量；植入量；批次；包装 | 观察称量每项实物，包括拆封未用损耗；记录植入物及操作适用性，不推定通用套装。仅采集 surgery 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; m3; Item(s) | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_material_reprocess | reprocess | wrap_input | 具体材料及植入物台账 | 单一材料或产品；组成；质量；拆封未用量；植入量；批次；包装 | 观察称量每项实物，包括拆封未用损耗；记录植入物及操作适用性，不推定通用套装。仅采集 reprocess 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; m3; Item(s) | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_material_ward | ward | ward_water; meal | 具体材料及植入物台账 | 单一材料或产品；组成；质量；拆封未用量；植入量；批次；包装 | 观察称量每项实物，包括拆封未用损耗；记录植入物及操作适用性，不推定通用套装。仅采集 ward 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; m3; Item(s) | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_material_facility | facility | hypochlorite | 具体材料及植入物台账 | 单一材料或产品；组成；质量；拆封未用量；植入量；批次；包装 | 观察称量每项实物，包括拆封未用损耗；记录植入物及操作适用性，不推定通用套装。仅采集 facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; m3; Item(s) | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_sterile | reprocess | sterile_power; steam; wash_water; enzyme_detergent; h2o2; eto | 逐批复用处理台账 | 批次；器械说明；路线；载荷；成功及失败循环；kWh；蒸汽MJ；水立方米；各化学品千克；外包范围 | 核读完整循环记录及表计，保留实际器械路线、装载及失败工作；用有证据的物理载荷驱动一次分配。 | kWh; MJ; m3; kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_asset | surgery | scalpel_share | 持续全寿命资产台账 | 实际整资产量Q_whole及实体设计配置；换为选定行Item(s)、kg或m2的实测物理规格，含真实单件/组组成、干质量或覆盖楼面面积；制造维修报废阶段；全寿命驱动L及全部N病例匹配驱动；历史全用户累计份额/闲置预留责任；实际有限正供应参考量R及单位实体功能配置和阶段；兼容行单位至供应单位桥接；整资产或已按寿命分摊每用服务表示；洗涤再处理报废覆盖 | 独立核对整资产身份和物理规格，不以供应R替代，记录每次实际换算和阶段范围。按asset_native及lifetime_attribution形成原始病例组物理量，仅归属未分配池，执行一次匹配q_supplier/R供应向量缩放及唯一病例归一。同覆盖阶段每用服务与物理寿命展开互斥，缺参考/规格/桥接阻止供应数值链接；保留跨用户时期历史份额及互斥制造维修再处理报废。仅采集 surgery 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_asset_ward | ward | linen | 持续全寿命资产台账 | 实际整资产量Q_whole及实体设计配置；换为选定行Item(s)、kg或m2的实测物理规格，含真实单件/组组成、干质量或覆盖楼面面积；制造维修报废阶段；全寿命驱动L及全部N病例匹配驱动；历史全用户累计份额/闲置预留责任；实际有限正供应参考量R及单位实体功能配置和阶段；兼容行单位至供应单位桥接；整资产或已按寿命分摊每用服务表示；洗涤再处理报废覆盖 | 独立核对整资产身份和物理规格，不以供应R替代，记录每次实际换算和阶段范围。按asset_native及lifetime_attribution形成原始病例组物理量，仅归属未分配池，执行一次匹配q_supplier/R供应向量缩放及唯一病例归一。同覆盖阶段每用服务与物理寿命展开互斥，缺参考/规格/桥接阻止供应数值链接；保留跨用户时期历史份额及互斥制造维修再处理报废。仅采集 ward 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_asset_facility | facility | building; anaesthesia_machine | 持续全寿命资产台账 | 实际整资产量Q_whole及实体设计配置；换为选定行Item(s)、kg或m2的实测物理规格，含真实单件/组组成、干质量或覆盖楼面面积；制造维修报废阶段；全寿命驱动L及全部N病例匹配驱动；历史全用户累计份额/闲置预留责任；实际有限正供应参考量R及单位实体功能配置和阶段；兼容行单位至供应单位桥接；整资产或已按寿命分摊每用服务表示；洗涤再处理报废覆盖 | 独立核对整资产身份和物理规格，不以供应R替代，记录每次实际换算和阶段范围。按asset_native及lifetime_attribution形成原始病例组物理量，仅归属未分配池，执行一次匹配q_supplier/R供应向量缩放及唯一病例归一。同覆盖阶段每用服务与物理寿命展开互斥，缺参考/规格/桥接阻止供应数值链接；保留跨用户时期历史份额及互斥制造维修再处理报废。仅采集 facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_release | surgery | insufflation_fossil_co2_air; insufflation_biogenic_co2_air; n2o_air; sevo_air; des_air; iso_air | 逐物种及环境介质排放台账 | 物种；CO2化石或生物来源及供应方证据；来源分账的原始病例组投入；留存、代谢、回收及销毁质量；排放千克；环境介质；治理；方法；不确定性 | 实测或采用经审查的路线和物种特定平衡；区分工作场所转移、室外排放和实际销毁；不使用通用排放比例。仅采集 surgery 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_release_reprocess | reprocess | eto_air | 逐物种及环境介质排放台账 | 物种；CO2化石或生物来源及供应方证据；来源分账的原始病例组投入；留存、代谢、回收及销毁质量；排放千克；环境介质；治理；方法；不确定性 | 实测或采用经审查的路线和物种特定平衡；区分工作场所转移、室外排放和实际销毁；不使用通用排放比例。仅采集 reprocess 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_release_facility | facility | co2_air | 逐物种及环境介质排放台账 | 物种；CO2化石或生物来源及供应方证据；来源分账的原始病例组投入；留存、代谢、回收及销毁质量；排放千克；环境介质；治理；方法；不确定性。记录计量点、燃料牌号、同期库存期初期末、外部收货及未用转出、燃烧端读数、损失和非燃烧用途去向、密度、低位热值及证据。 | 实测或采用经审查的路线和物种特定平衡；区分工作场所转移、室外排放和实际销毁；不使用通用排放比例。仅采集 facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |
| cp_waste | facility | swabs; needle_waste; tissue; propofol_waste; wrap_waste; wastewater | 分流废物及接收方台账 | 具体流；组成及污染；千克或立方米；容器皮重；来源阶段；接收方；运输；处理；最终残留；上游覆盖 | 称量分流固液废物、计量混合废水并核对接收票据；保留危险废物及药物身份与处理路线。 | kg; m3 | 每病例、每批次或表计时段 | 完整住院及归属支持时期 | 实际机构及分包范围 | 每参考流 | 原始账目、校准、收支平衡、完整分母及审计记录 |

### 计算规则

以下原生单位换算与归属公式是本PCR作者提出的前景方法，必须用实际记录验证，不是临床源文献给出的行业参数。直接实测值保留原记录；卡中的计算值由所链采集协议及本节方法产生。

所有非episode卡均采用同一管线：所链采集协议的原始记录按同层全部N病例汇总，适用的gas_mass、medicine_balance、batch_attribution、asset_native或release_native仅产生原始病例组原生量；native_pool归属并核对A，episode_normalization最后仅计算A / N一次。资产行使用asset_native，排放行使用release_native；药品行使用medicine_balance，气体投入使用gas_mass，复用处理行使用batch_attribution，其他行使用直接实测病例组量。任何已按单病例归一的外部数据须先乘匹配病例数还原同层总量，或作为单病例N = 1单独建模，不能再除病例组N。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| episode_normalization | all inventory rows | 对每个非参考行，仅将已归属的病例组原生单位总量A除以同层正的实际病例数N一次；其他规则不执行除以N。原始服务产出为N Item(s)，参考产出为1 Item(s)，不可再次除字面值1。病例组原始量及已归一值必须标明且不可混合。保留失败及闲置工作并核对所有层和残余。 | cp_episode; attributed raw cohort native totals; N | 每参考流交换量 | ghg-product-2011 |
| batch_attribution | sterile_power; steam; wash_water; enzyme_detergent; h2o2; eto; wrap_input | 对每个成功或失败批次的每一原生资源，先追溯可直接归属的病例量。只把剩余共享量按有据批次驱动分给全部实际装载和受益者，包括目标手术分层以外的装载。仅汇总目标队列份额和直接归属量得到A。直接领用的包装不得再次分配。核对全部归属量与剩余量之和等于批次实测总量。A作为已归属量传递，共享池不得重复覆盖。仅执行一次episode_normalization。 | cp_sterile; cp_episode | 原始病例组复用处理原生单位总量 | cdc-sterilization-2023 |
| lifetime_attribution | scalpel_share; linen; building; anaesthesia_machine | 用asset_native从全部N个匹配病例形成原始病例组选定行资产量q_row；native_pool将已归属量作直接A且重叠P=0。引入供应清单向量V_R时，按有证物理规格将A仅一次换到其真实相容原生单位q_supplier；原始病例组上游清单 = (q_supplier / R) × V_R，R须真实有限正，实体配置功能质量及阶段匹配。R不是资产量且不默认1。整建筑按Item(s)供数而行按m2时须匹配建筑实测面积，kg/item或组/item同样须实际组成质量。原生资产交换为A/N，各原始上游向量仅由episode_normalization除N；此缩放不是第二次归属或除寿命。完整生命周期或互不重叠阶段互斥，去除已含报废再处理。已按寿命分配每用服务须以自身精确服务交换及真实原生需求/R替换覆盖物理资产阶段，不直接作Item(s)、kg或m2物理清单，也不再除资产寿命。缺供应R、物理桥接或实体阶段匹配时保留未解并阻止数值引入。同范围采用带上游链接的资产交换或匹配展开清单之一，不把两者当独立负担叠加。核对历史份额及外包覆盖。 | cp_asset; cp_asset_ward; cp_asset_facility; cp_episode; asset_native; A; q_supplier; R; V_R; physical unit bridge | 原始病例组资产量 | cabg-lca-2025 |
| species_balance | n2o_air; sevo_air; des_air; iso_air; eto_air; co2_air; insufflation_fossil_co2_air; insufflation_biogenic_co2_air | 用release_native为每种实际物质建立同一边界的原始病例组平衡，分别保留投入、留存、代谢或转化、回收、销毁及非空气残留；缺项保持缺口。这些原始质量总量进入native_pool时不得另加重叠共享池，且仅由episode_normalization除以N。 | cp_gas; cp_release; cp_release_reprocess; cp_release_facility; cp_sterile | 原始病例组逐物种排放质量 | cabg-lca-2025 |
| native_pool | all inventory rows except episode | 对每项资源及同层病例组，A = 直接归属的原始病例组原生单位总量 + 共享池P × 病例组驱动量D / 全用户驱动量T。D为全部N个病例匹配驱动量之和；T覆盖同一共享池、地点和时期所有用户及归属闲置或取消工作责任。先从P扣除直接归属量。已归属病例组的资产或排放总量作为直接总量进入，重叠P = 0且直接取A为直接总量，不计算D / T。原生项须有限，N > 0；分配P时T > 0、0 <= D <= T，并满足分配与残余守恒。本规则仅产生原始病例组A；仅episode_normalization计算A / N。 | cp_episode; cp_energy; cp_energy_ward; cp_energy_facility; cp_material; cp_material_reprocess; cp_material_ward; cp_material_facility; cp_sterile; cp_asset; cp_asset_ward; cp_asset_facility; cp_release; cp_release_reprocess; cp_release_facility; raw cohort direct total; P; D; T | 已归属原始病例组原生单位总量A | ghg-product-2011 |
| gas_mass | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; insufflation_co2 | 气体实测体积用相同所述温度和压力下有证据的密度换成质量；液体体积用批次液体密度。单位兼容，密度、绝对温度和压力为正，各项有限非负，保留化学品及CO2来源身份。将匹配病例记录加总为原始病例组质量并保留库存、交付和损失边界；原始总量先进入native_pool，再经episode_normalization仅归一一次。不可将已归一气体量与原始平衡项混用。 | cp_gas; volume; density; temperature; pressure; episode cohort | 原始病例组药剂质量 |  |
| medicine_balance | propofol; bupivacaine; cefazolin; red_cells | 每制剂及边界互斥选择一条实物采集路线。(1)逐病例记录：原始净投入 = 病例特定毛发出质量 - 全部仍未耗用产品库存量（可用/可复用实际退回、超过终点留存结转未用量及去向待定隔离未用产品）+ 未含于发出量的另行归属真实供给损失。仅有证所有仍未耗用产品库存量（含未退可用留存）已排除才接受，已净耗用记录不再次扣退。(2)跨期药房病区库存账：原始边界净耗用 = 期初未耗用产品库存 + 外部收货 - 期末未耗用产品库存 - 互斥未用外退/转出。期初期末覆盖相同地点产品时段，含病区未退可用库存及实际去向待定的隔离未用产品。同边界内地点间领退抵消；若边界仅病区，药房流入作为外收一次，不再算第二份全院耗用。连续期账一致衔接，包含期初库存被使用。本平衡包含实际已从产品库存移出的拆封未用、过期、溢出或废弃物，保留实测损失/废物去向，不再加已含损失。未用产品仍留存不因无退货记录就被当耗用或废物。相同范围不叠加(1)(2)。制剂质量核对至给药、真实损失废物及其他有证去向；追踪全部用户/其他病例和剩余，仅native_pool归属未分配池后由episode_normalization唯一归一。负数不明残差或库存边界未知保持未解不截零。活性成分仅由实测制剂质量×有证质量分数，或实测溶液体积×有证质量体积浓度求得，单位基准兼容且分数0–1。完整制剂与互不重叠成分/制剂加工上游清单互斥，退回/留存未用产品不记耗用或处置。 | cp_medicine; cp_medicine_ward; chosen boundary/route; stock/issues/returns/losses; formulation/concentration; all-user destinations | 原始病例组制剂投入及独立活性成分数量，尚未归一 |  |
| asset_native | scalpel_share; linen; building; anaesthesia_machine | 物理寿命展开表示先用实测配置特定物理规格，将实际整资产量Q_whole换为选定行单位Q_row；按适用真实单件/组、干kg/item或m2/建筑，不默认件数=kg=m2。Q_row是实际整资产在该行单位表达的量，不是供应参考R。原始病例组q_row = Q_row × 全部N匹配病例寿命利用驱动量之和 / 有证全寿命驱动L。L >0，驱动单位兼容，各量有限非负，跨全部用户时期累计份额 <=1。建筑用占用面积时间，器械复用品用有证实际循环或运行时间，保留容量、闲置预留责任、历史及未来利用不确定性。本规则仅产生原始病例组物理q_row；native_pool以无重叠池直接A接收，lifetime_attribution作有证行至供应单位桥接和一次q_supplier/R向量缩放，仅episode_normalization将各自原始量/向量除N一次。每用或已覆盖制造再处理报废阶段互斥，不二次寿命分配或逐病例加病例组重归一。物理规格或单位桥接未知是缺证，不默认质量面积或R。 | cp_asset; cp_asset_ward; cp_asset_facility; Q_whole; measured physical specifications; Q_row; all N episode drivers; L; historical fractions | 原始病例组资产原生单位量 |  |
| release_native | n2o_air; sevo_air; des_air; iso_air; eto_air; co2_air; insufflation_fossil_co2_air; insufflation_biogenic_co2_air | 现场锅炉分配前按牌号对账。燃料净供给量 = 未用期初库存 + 外部收货 - 未用期末库存 - 互斥的未用退回及外转，内部转移抵消。同一质量基准下，consumed_kg = burned_kg + precombustion_loss_kg + other_nonburn_use_kg。净耗用全部承担供应负担。采用燃烧器入口实测量时不再扣损失，或从净耗用扣除有据且互斥的燃烧前损耗和其他非燃烧用途。泄漏、溢洒及放空按实际物种与去向另记，不混入烟囱排放。体积按同状态密度换算，能量按同含湿基准的正低位热值换算。各项须有限非负，缺证或不闭合时复核，不默认零损失。 以下物种收支式仅适用于非燃烧流。对每种化学品、CO2来源及边界，所有项均为同一完整N病例组在归一前归属的原始质量：排放质量 = 病例组投入 + 期初留存 - 期末留存 - 有证据代谢或转化质量 - 外部回收质量 - 实际销毁质量 - 转出的非空气残留。各项有限非负，结果须独立核对且非负；平衡项缺证据时应实测。抽除后排至室外仍为空气排放。充气CO2投入及排放按有证据的化石及生物来源分账；来源不明保持未解决，混合来源比例须有证据且总和为一，不将充气CO2归入现场燃烧。仅对co2_air，实测化石燃烧CO2，或用burned_kg × 有证据的化石碳质量分数 × 有证据氧化分数 × 44/12；分数在0–1内，燃料能量转换需有证据的正热值。避免外购热量锅炉重复。每项原始排放总量进入native_pool时重叠P = 0，仅由episode_normalization除一次。 | cp_gas; cp_release; cp_release_reprocess; cp_release_facility; cp_sterile; cp_energy_facility; same raw cohort; chemical/fuel/CO2-origin evidence; 燃料平衡和燃烧端记录 | 原始病例组逐物种及来源特定排放质量 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case | episode | 使用匿名化病例级原始记录，完整保留排除理由、病例层、终点、结局及分母。不得以费用或混合床日替代服务。 | cp_episode |
| quality_route | all inventory rows | 所有路径条件须与实际临床记录一致；数据采集不构成治疗建议或对不同路线临床等效的认定。 | cp_episode; cp_sterile |
| quality_scope | all inventory rows | 优先同期实测，说明机构、地域、时期、技术和样本；上游补足逐项匹配功能与边界。GHG方法来源不建立全部环境影响因子。 | ghg-product-2011; cabg-lca-2025 |
| quality_gaps | all inventory rows | 明确UUID、范围、排放比例、寿命、药品上游及废物去向缺口；缺失不记为零，不用单中心研究构造全行业范围。 | cp_release; cp_release_reprocess; cp_release_facility; cp_asset; cp_asset_ward; cp_asset_facility; cp_waste |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_identity | 核实属于外科住院而非门诊、牙科、妇产科或精神科类别；必需限定信息齐全，唯一episode产品产出为1 Item(s)，各层病例分母为正。 | un-cpc-2025 |
| validate_drivers | 病例、手术、床小时和操作时长分账核对；拒绝异质病例未经分层合并、零分母及用收费换算参考量。分配与未分配残余须对总量守恒。 | ghg-product-2011 |
| validate_route_balance | 逐麻醉剂及灭菌剂核对供应、残留、回收、销毁和排放；治理前后的同一量不能重复排放。化石及生物来源非燃烧充气CO2分别核算，并与来源有证据的供给核对；两者均非现场燃料CO2，来源不明为证据缺失。复用品制造、洗涤及灭菌不重复，失败循环不遗漏。 核验medicine_balance所选实物路线及同边界药房病区期初期末留存，包含未退可用库存、内部转移抵消、真实损耗及制剂/活性成分/废物去向；拒绝领退法叠加库存法、重扣退回/损耗或库存边界不明，仅归属未分配池并归一一次。 | cdc-sterilization-2023; cabg-lca-2025 |
| validate_waste_assets | 逐废物流核实污染、质量或体积、接收方和处理；核实资本及复用品寿命分母和累计份额。未验证UUID或缺少上游证据不能宣称完整或已获方法批准。 逐资产核实整资产物理规格至行Item(s)/kg/m2及供应单位、有限正R/实体配置阶段匹配和一次q_supplier/R向量缩放后唯一N归一。无有证桥接/R则拒绝数值链接，拒绝每用服务叠加重叠物理寿命制造再处理报废。 | who-healthcare-waste-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 有明确病例层与边界的前景服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在临床功能、病例层、质量、终点及供给边界相符时作为路径组件 |
| excluded_use | 作为全部外科或全部医院的无条件代理；临床治疗优劣判定；无审查宣称发布 |
| required_metadata | 病例层、机构及地区时期、全部限定项、过程、分配驱动、上游版本及边界 |
| required_quality_disclosure | 实测覆盖、缺失与排除、UUID状态、范围及因子证据、复用和资本寿命、治疗去向、敏感性与不确定性 |
| update_trigger | 病例组合、临床路径、麻醉或灭菌技术、能源、器械、资产利用及处理去向发生实质变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 类别边界及相邻服务；非数值因子 |
| ghg-product-2011 | official_guidance | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位及共享负荷归属原则；是GHG方法，不是全影响LCA因子源；资本纳入为本PCR明确选择 |
| cdc-sterilization-2023 | official_guidance | CDC, Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), recommendations 2, 3, 14–16. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html (retrieved 2026-12-09) | 清洗、蒸汽与低温器械处理及批次证据；不转作本研究临床参数 |
| who-healthcare-waste-2024 | official_guidance | WHO, Health-care waste (24 October 2024), Types of waste; Environmental and climate impact; The way forward. https://www.who.int/news-room/fact-sheets/detail/health-care-waste (retrieved 2026-12-09) | 废物分流、污染和实际处理去向；不移植机构废物均值 |
| cabg-lca-2025 | literature | van Bree et al., Assessing the environmental impact of coronary artery bypass grafting to decrease its footprint. European Journal of Cardio-Thoracic Surgery (2025), Methods: Study design, Subject and setting, Data collection, Data analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC11879344/ (retrieved 2026-12-09) | 原始研究的病例分层与资源采集方法；单中心孤立体外循环搭桥，仅支持过程及采集方法；具体药品和植入物为作者初始化候选，须由实际记录和直读身份确认；不外推研究排放、范围或排除项 |
