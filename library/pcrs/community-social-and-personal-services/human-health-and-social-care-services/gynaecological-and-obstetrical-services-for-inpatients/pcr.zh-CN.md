---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.gynaecological-and-obstetrical-services-for-inpatients
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 住院妇科与产科服务

## 1. 范围与适用性

本PCR覆盖在医生指导下为住院患者提供的完整医院妇科与产科服务类别，跨机构、品牌及临床路径。包括实际提供的住院妇科诊断与保守治疗、妇科手术、产前并发症处理、产程与阴道或剖宫产分娩，以及住院产后照护。住院不以分娩、活产或手术为必要条件。任何特定手术、医院、临床剂量或技术均不作为类别默认值。来源：`un-cpc-2025`；产科资源背景：`who-maternal-2016`。

按实际服务输出分类。仅使用手术室不应把妇科或产科住院过程改归一般外科服务93111；独立的非妇科、非产科外科服务不在本类。其他住院服务93119及独立提供的新生儿住院是不同输出；其归属母体照护的贡献可以作为投入，但不得再作为完整额外输出重复计数。门诊专科咨询为93122。由非医生合格从业人员提供的分娩及相关服务为93191；若医院团队在明确的医生指导住院安排下包含助产士，不得仅因某项操作由助产士完成而排除。依据实际责任及入院记录应用上述PCR边界解释；分类不确定时应审查（`un-cpc-2025`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.gynaecological-and-obstetrical-services-for-inpatients |
| classification_refs | CPC 3.0五级：9 社区、社会及个人服务 → 93 人类健康与社会照护服务 → 931 人类健康服务 → 9311 住院服务 → 93112 住院妇科与产科服务。语义范围对应；映射接受属于独立治理。 |
| covered_products | 完整医生指导的住院妇科与产科类别；内科治疗、手术、产前、分娩及产后分层保留可区分性。 |
| excluded_products | 门诊93122；独立非医生分娩93191；非妇科外科93111；独立其他住院或新生儿住院输出93119；独立救护运输、实验室及影像输出。 |
| representative_product | 明确病例组合分层内的一例已闭合母体或妇科住院过程，包括实际结局及关联组件范围。 |
| production_route | 入院及评估 → 实际诊疗及条件适用手术或分娩 → 病区、恢复或产后照护 → 出院、转院或死亡；含公用工程、无菌供应、营养及废物支持。 |
| market_state | 已提供的住院服务，不是实体婴儿、手术设备、成功分娩或避免疾病。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供所声明的妇产科住院过程及实际相关支持和结局。 |
| How much | 1例住院过程服务项。Q为同一明确可比层内唯一且已闭合的住院过程数量，Q > 0。 |
| How well | 声明诊断与病例组合、入院紧急程度、医生指导责任、治疗路径、严重程度、并发症、结局及母婴组件范围；数量相同不推定临床等价。 |
| How long or cycle | 一个按实际入院至出院、转院或死亡时间戳界定的住院段；该段全部实际住院时长归属该例；跨期在院病例须衔接核对。 |
| reference_flow_link | episode_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 妇科与产科住院过程服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 入院与闭合时间戳; 机构及地理范围; 病例组合及诊断; 医生指导; 妇产科路径及紧急程度; 手术及麻醉路径; 实际住院时长和重症使用; 分娩事件及胎数; 母婴关联组件边界; 包括死亡的并发症及结局; 转院及再入院; 观察期与在院衔接; 供应商及资本范围 |

前景数据包应声明全部限定信息。数量属性与单位支持仅证明计数维度，不识别服务流，也不把床日、手术、分娩事件或新生儿换算为住院过程。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| episode_count | episode_output | 物品数量 | Item(s) | 采用cp_episode。一例唯一闭合住院段为一项，不依分娩数、手术数、存活或时长改变。Q > 0；临床失败仍消耗资源。 |
| native_dimensions | 所有清单行 | 原生交换维度 | 原生单位 | 采集完整住院过程归属数量后只除以Q一次。保留kg、L、m3、MJ、面积时间和项的维度；记录原生维度内供应商参考数量R > 0。床日、手术室分钟及分娩事件仅作分配驱动或补充强度；无通用换算。 |
| drug_and_gas | saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; cyclophosphamide; oxygen; nitrous_input; sevo_input; co2_input; nitrous_air; sevo_air; co2_air; r134a_input; r134a_air | 制剂质量与物质质量 | kg | 区分有效成分与制剂质量；浓度、密度及包装另记。气体体积转质量需明确组成、温度和压力。逐物质记录回收、销毁及释放，且只计一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 患者带有有据基线病情、既往治疗及住院标识进入明确医院服务；声明期初库存、资本及在院病例衔接账。 |
| starting_condition_role | 住院服务入口；不是妊娠、婴儿或既往健康负荷的产生。 |
| product_classification_scope | 完整CPC 93112功能；进行分层而非缩减为单项手术或机构。 |
| recursive_input_rule | 转入或分包同类别照护为一个互不重叠的原生服务投入，带有供应商范围及R > 0；不得同时加入完整供应商住院过程及其重复自营活动。 |
| upstream_dataset_requirement | 各实际药品、气体、一次性用品、食物、公用工程及设备采购的摇篮至交付数据；无重叠地纳入责任范围内建筑及资本制造、维护和寿命终结，复用品处理及下游废物处理。 |
| disclosure | 报告供应商边界、纳入的母婴组件、排除项、转院、资本寿命、辅助服务责任、在院病例衔接及数据缺项。缺失数据不等于零。 |

纳入入院及诊断、用药与血液供给、实际产程及手术和麻醉、病区及恢复、感染控制、灭菌、洗涤、营养、医疗记录与信息技术、设施、资本及废物处理。对于同一活动，采购完整服务和自营公用工程及耗材属于替代边界。纳入提供方控制的转运及必要服务物流；独立患者出行、门诊随访和无关家庭活动不在核心住院边界内，除非明确扩展并单独报告。来源背景：`ghg-product-2011`；`who-maternal-2016`；`who-waste-2024`。

分娩病例应关联母婴标识。即使多胎，输出分母也只计一次母体住院过程。声明是否将出生即刻常规新生儿支持作为关联组件纳入，并保留其拆分账。另行入院的新生儿或新生儿重症过程属于独立服务输出，保留直接负荷。不得把同一病区或手术室共享资源全额分配给母婴双方。仅比较相同的母体单独边界或明确关联服务包边界。妇科住院不默认附加新生儿组件。

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_category | 全住院类别 | 保留完整医生指导的妇科与产科住院功能；区分门诊、其他住院、非妇科外科及非医生分娩服务。 | un-cpc-2025 |
| b_lifecycle | 全部过程 | 纳入实际临床及支持供应链、无重叠资本复用及实际下游处理；缺失供应商组件为缺项。 | ghg-product-2011; who-maternal-2016; who-waste-2024 |
| b_mother_newborn | 母体住院及关联新生儿组件 | 区分患者记录及病例分母；实际共享资源分配无重叠，另行入院的新生儿照护保持独立。 | un-cpc-2025; who-maternal-2016; ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_care | 入院、诊断及住院照护 | required | 全部住院过程；每项交换按实际发生适用 | 前景服务及归属支持 | 1 Item(s) |
| p_intervention | 妇科或产科干预 | conditional | 实际产程镇痛、手术、分娩或其他干预 | 前景服务及归属支持 | 1 Item(s) |
| p_support | 共享临床支持及设施 | required | 服务实际承担的支持责任 | 前景服务及归属支持 | 1 Item(s) |
| p_waste | 分类下游废物处理 | required | 实际废物及废水；逐流记录不发生依据 | 前景服务及归属支持 | 1 Item(s) |

以下卡片为具体候选交换，既非完整物料表，也非强制临床治疗。声称完整之前，须为每项实际未列药品、麻醉物质、试剂、设备、材料、食材、燃料、制冷剂、包装组件、废物流、外包服务及排放增加单独原子卡片和协议。诊断检测、肿瘤治疗、重症照护、血库处理及运输须有各自完整原生供应商边界或拆分交换。不得采用复数占位流或无据零值。不提供行业数量范围。

### 过程：入院、诊断及住院照护（`p_care`）

#### 输入

##### 产品流

###### 医用氧气（`oxygen`）

实际给氧时；核对气瓶质量或带压力、温度、纯度及换算依据的计量体积；病区和手术供给只计一次。

- 选定流：医用氧气
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际给氧时；核对气瓶质量或带压力、温度、纯度及换算依据的计量体积；病区和手术供给只计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 0.9%氯化钠静脉输注液（`saline`）

实际使用时；按实际袋数及制剂质量计量，并纳入归属本服务的未使用液体。

- 选定流：0.9%氯化钠静脉输注液
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；按实际袋数及制剂质量计量，并纳入归属本服务的未使用液体。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 缩宫素注射液（`oxytocin`）

产科实际使用时；记录制剂、浓度、给药及弃置的产品量，区别于有效成分量。

- 选定流：缩宫素注射液
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；产科实际使用时；记录制剂、浓度、给药及弃置的产品量，区别于有效成分量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 硫酸镁注射液（`magnesium`）

实际使用时；记录浓度、制剂质量及剩余量；本规则不规定临床剂量。

- 选定流：硫酸镁注射液
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录浓度、制剂质量及剩余量；本规则不规定临床剂量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 注射用头孢曲松粉剂（`ceftriaxone`）

实际使用时；记录产品质量，另列稀释液，并记录供应商边界及报废库存。

- 选定流：注射用头孢曲松粉剂
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录产品质量，另列稀释液，并记录供应商边界及报废库存。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 丙泊酚注射乳剂（`propofol`）

采用静脉麻醉时；记录制剂及实际给药量和归属本服务的弃置质量。

- 选定流：丙泊酚注射乳剂
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；采用静脉麻醉时；记录制剂及实际给药量和归属本服务的弃置质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 盐酸布比卡因注射液（`bupivacaine`）

采用区域镇痛或麻醉时；记录制剂及实际用量。

- 选定流：盐酸布比卡因注射液
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；采用区域镇痛或麻醉时；记录制剂及实际用量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 输血用人浓缩红细胞（`blood`）

实施输血时；记录供应输注体积、冷链和血库数据集边界、退回及处置。

- 选定流：输血用人浓缩红细胞
- 流属性/单位：体积 / L
- 数量规则：完整病例队列归属原生数量 / Q；实施输血时；记录供应输注体积、冷链和血库数据集边界、退回及处置。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 一次性丁腈检查手套（`glove`）

实际使用时；用可追溯称量或供应商单只质量换算实际数量，不得将一双当一只。

- 选定流：一次性丁腈检查手套
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；用可追溯称量或供应商单只质量换算实际数量，不得将一双当一只。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 无菌棉纱布块（`gauze`）

实际使用时；记录供给干质量，排除另列包装。

- 选定流：无菌棉纱布块
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录供给干质量，排除另列包装。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 不带针头的一次性聚丙烯注射器（`syringe`）

实际使用时；记录注射器本体质量；钢针头单列交换。

- 选定流：不带针头的一次性聚丙烯注射器
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录注射器本体质量；钢针头单列交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 不锈钢皮下注射针（`needle`）

实际使用时；记录供给针头质量；不得重复注射器质量。

- 选定流：不锈钢皮下注射针
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录供给针头质量；不得重复注射器质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 一次性硅胶导尿管（`catheter`）

实施导尿时；记录产品质量；尿袋和包装另列实际交换。

- 选定流：一次性硅胶导尿管
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实施导尿时；记录产品质量；尿袋和包装另列实际交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 注射用环磷酰胺粉剂（`cyclophosphamide`）

仅在住院妇科肿瘤病例实际使用时适用；此处不构成临床处方。

- 选定流：注射用环磷酰胺粉剂
- 流属性/单位：质量 / kg
- 数量规则：归属本服务的实际制剂质量（含报废库存） / Q；给药浓度与稀释另记。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

##### 废物流

所声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应另加原子交换。

#### 输出

##### 产品流

###### 妇科与产科住院过程服务（`episode_output`）

每参考流1 Item(s)；采用cp_episode。

- 选定流：妇科与产科住院过程服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_episode`
- 来源：`un-cpc-2025`；`ghg-product-2011`

##### 废物流

##### 基本流

### 过程：妇科或产科干预（`p_intervention`）

#### 输入

##### 产品流

###### 医用氧化亚氮（`nitrous_input`）

分娩镇痛或麻醉实际使用该气体时；按cp_gas核对采购质量、库存、退回、临床计量供气及管网损失。

- 选定流：医用氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；分娩镇痛或麻醉实际使用该气体时；按cp_gas核对采购质量、库存、退回、临床计量供气及管网损失。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 七氟烷液体麻醉剂（`sevo_input`）

实施吸入麻醉时；核对瓶装质量、库存、退回及实际气体供给；不假定挥发系数。

- 选定流：七氟烷液体麻醉剂
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实施吸入麻醉时；核对瓶装质量、库存、退回及实际气体供给；不假定挥发系数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 医用二氧化碳（`co2_input`）

实施腹腔镜充气时；记录实际供给质量并另记滞留或回收部分。

- 选定流：医用二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实施腹腔镜充气时；记录实际供给质量并另记滞留或回收部分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 可吸收聚乙交酯-丙交酯910手术缝合线（`suture`）

妇产科干预实际使用时；记录产品质量并将针及包装分开。

- 选定流：可吸收聚乙交酯-丙交酯910手术缝合线
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；妇产科干预实际使用时；记录产品质量并将针及包装分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical_intervention`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 一次性聚丙烯手术铺单（`drape`）

实际使用时；记录聚合物铺单质量；不得同时计入已包含该铺单的整套手术包供应商清单。

- 选定流：一次性聚丙烯手术铺单
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录聚合物铺单质量；不得同时计入已包含该铺单的整套手术包供应商清单。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical_intervention`
- 来源：`ghg-product-2011`; `who-maternal-2016`

##### 废物流

所声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应另加原子交换。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属episode_output一次。

##### 废物流

##### 基本流

###### 向空气排放的氧化亚氮（`nitrous_air`）

实际释放时；采用分物质气体质量平衡，包含归属本服务的管道泄漏、呼出及收集后排放并扣除核实销毁量；废气收集本身不等于销毁。

- 选定流：向空气排放的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际释放时；采用分物质气体质量平衡，包含归属本服务的管道泄漏、呼出及收集后排放并扣除核实销毁量；废气收集本身不等于销毁。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 向空气排放的七氟烷（`sevo_air`）

实际释放时；核对供给、回收、销毁及滞留质量；不得以二氧化碳当量替代基本物质。

- 选定流：向空气排放的七氟烷
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际释放时；核对供给、回收、销毁及滞留质量；不得以二氧化碳当量替代基本物质。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 向空气排放的化石源二氧化碳（`co2_air`）

化石来源充气二氧化碳排放时；记录来源及释放质量。

- 选定流：向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；化石来源充气二氧化碳排放时；记录来源及释放质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`; `who-maternal-2016`

### 过程：共享临床支持及设施（`p_support`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`electricity`）

仅适用于已核实的低于1千伏终端交流供电；计量kWh乘3.6换算为原生MJ；排除自产及供应商数据集中已含电力。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：完整病例队列归属原生数量 / Q；仅适用于已核实的低于1千伏终端交流供电；计量kWh乘3.6换算为原生MJ；排除自产及供应商数据集中已含电力。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 外购饱和蒸汽（`steam`）

外供供热或灭菌时；记录交付热量及凝结水回收边界。

- 选定流：外购饱和蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：完整病例队列归属原生数量 / Q；外供供热或灭菌时；记录交付热量及凝结水回收边界。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 市政饮用水（`water`）

适用于场址实际临床、清洁、洗涤及营养用水；核对水表，避免与承包服务重复。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：完整病例队列归属原生数量 / Q；适用于场址实际临床、清洁、洗涤及营养用水；核对水表，避免与承包服务重复。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 医院锅炉用天然气（`natural_gas`）

自有锅炉燃气时；采用实测燃料和有据热值基准；不得再计入等量外购蒸汽。

- 选定流：医院锅炉用天然气
- 流属性/单位：能量 / MJ
- 数量规则：完整病例队列归属原生数量 / Q；自有锅炉燃气时；采用实测燃料和有据热值基准；不得再计入等量外购蒸汽。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 备用发电机柴油（`diesel`）

发电机运行及测试时；按实际负荷、待机及测试燃料分配给受益服务；自产电力为内部流，不再作为外购投入。

- 选定流：备用发电机柴油
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；发电机运行及测试时；按实际负荷、待机及测试燃料分配给受益服务；自产电力为内部流，不再作为外购投入。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 可重复使用棉质床单（`linen`）

按经核实的全寿命使用次数分配制造、维修和寿命终结负荷；洗涤另计；无通用复用次数。

- 选定流：可重复使用棉质床单
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；按经核实的全寿命使用次数分配制造、维修和寿命终结负荷；洗涤另计；无通用复用次数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 十二烷基苯磺酸钠洗涤剂（`detergent`）

自营洗涤或清洁实际使用该剂时；声明实际配方及浓度。

- 选定流：十二烷基苯磺酸钠洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；自营洗涤或清洁实际使用该剂时；声明实际配方及浓度。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 次氯酸钠消毒液（`hypochlorite`）

实际使用时；记录采购制剂及浓度，稀释用水另计。

- 选定流：次氯酸钠消毒液
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际使用时；记录采购制剂及浓度，稀释用水另计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 单个器械托盘的蒸汽灭菌服务（`sterilization`）

仅外购时；供应商参考明确托盘、装载及循环；排除供应商清单已包含的自有公用工程量。

- 选定流：单个器械托盘的蒸汽灭菌服务
- 流属性/单位：托盘数量 / Item(s)
- 数量规则：完整病例队列归属原生数量 / Q；仅外购时；供应商参考明确托盘、装载及循环；排除供应商清单已包含的自有公用工程量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 可重复使用医院病床（`bed`）

按有据的全寿命服务量及实际占用和归属本服务的备用时间分配制造、维护及寿命终结负荷。

- 选定流：可重复使用医院病床
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整病例队列归属原生数量 / Q；按有据的全寿命服务量及实际占用和归属本服务的备用时间分配制造、维护及寿命终结负荷。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 产科超声扫描仪（`scanner`）

实际开展超声检查时；以实际使用量及有据寿命分母分配制造、维护和处置。

- 选定流：产科超声扫描仪
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整病例队列归属原生数量 / Q；实际开展超声检查时；以实际使用量及有据寿命分母分配制造、维护和处置。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 医院病区空间使用服务（`building`）

分配明确病区面积时间份额，包含建筑建造、维护及寿命终结；避免与自有计量公用工程重复。

- 选定流：医院病区空间使用服务
- 流属性/单位：面积时间 / m2 year
- 数量规则：完整病例队列归属原生数量 / Q；分配明确病区面积时间份额，包含建筑建造、维护及寿命终结；避免与自有计量公用工程重复。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 住院营养用熟白米饭（`rice`）

实际供应时；食物供给可食质量与废物分开称量；其他实际食材另列交换。

- 选定流：住院营养用熟白米饭
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际供应时；食物供给可食质量与废物分开称量；其他实际食材另列交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 瓦楞纸板包装（`cardboard`）

为本服务拆封时；核对上游供应商是否已包含该包装。

- 选定流：瓦楞纸板包装
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；为本服务拆封时；核对上游供应商是否已包含该包装。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### R134a制冷剂（`r134a_input`）

归属本服务的制冷系统使用该制冷剂时；记录充注、回收及库存；其他制冷剂单列。

- 选定流：R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：本期外供来源批次耗用 = 未用外供批次期初kg + 外购P_new kg - 未用外供批次期末kg - 互斥未用退回kg - 互斥未用外转kg。内部回收气不算新采购；耗用kg及归属损失只分配一次给同系统、同期间受益对象，再只除以Q一次。未来用库存不作为本期住院投入。剔除设备或建筑清单已含初装制造负荷而保留完整实体数量；另列初装制造按资本寿命只分配一次。缺失、负或无法解释批次残差须审查。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

##### 废物流

所声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应另加原子交换。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属episode_output一次。

##### 废物流

##### 基本流

###### 向空气排放的化石源二氧化碳（`combustion_co2`）

自有锅炉或发电机燃烧时；采用场址燃料组成及碳平衡或有据适用因子；各项实际污染物另列。

- 选定流：向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；自有锅炉或发电机燃烧时；采用场址燃料组成及碳平衡或有据适用因子；各项实际污染物另列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

###### 向空气排放的R134a（`r134a_air`）

归属本服务的核实泄漏；核对补充量、库存变化、回收及系统维护记录。

- 选定流：向空气排放的R134a
- 流属性/单位：质量 / kg
- 数量规则：仅采用完整且无重叠储存加安装充注平衡所佐证的大气释放kg，与外供批次耗用使用同一声明期间及受益对象并只除以Q一次；缺失、负或无法解释残差须审查，不得置零或默认补充量等于泄漏。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas_support`
- 来源：`ghg-product-2011`; `who-maternal-2016`

### 过程：分类下游废物处理（`p_waste`）

#### 输入

##### 产品流

##### 废物流

所声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应另加原子交换。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属episode_output一次。

##### 废物流

###### 血液污染棉纱布废物（`infectious_gauze`）

实际弃置时；称量该分拣感染性废物流并保留实际处理路线。

- 选定流：血液污染棉纱布废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际弃置时；称量该分拣感染性废物流并保留实际处理路线。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 使用后不锈钢皮下注射针废物（`sharps`）

实际弃置时；称量分类针头废物流，扣除容器皮重。

- 选定流：使用后不锈钢皮下注射针废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际弃置时；称量分类针头废物流，扣除容器皮重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 人体胎盘病理性废物（`placenta`）

依当地制度作为废物处理时；记录质量及允许路线；不得假定每次分娩都形成医院持有的废物输出。

- 选定流：人体胎盘病理性废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；依当地制度作为废物处理时；记录质量及允许路线；不得假定每次分娩都形成医院持有的废物输出。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 未使用头孢曲松药物废物（`drug_waste`）

实际弃置时；将有效产品、稀释液及容器分开；不得重复计入笼统危险废物行。

- 选定流：未使用头孢曲松药物废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际弃置时；将有效产品、稀释液及容器分开；不得重复计入笼统危险废物行。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 环磷酰胺污染玻璃药瓶废物（`cytotoxic`）

住院妇科肿瘤路径实际使用时；单独采集并核实细胞毒性废物路线；核对另列环磷酰胺投入及其弃置制剂。

- 选定流：环磷酰胺污染玻璃药瓶废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；住院妇科肿瘤路径实际使用时；单独采集并核实细胞毒性废物路线；核对另列环磷酰胺投入及其弃置制剂。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 熟米饭餐厨废物（`food_waste`）

实际产生时；与食用量及其他食物种类分开称量。

- 选定流：熟米饭餐厨废物
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际产生时；与食用量及其他食物种类分开称量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 废弃瓦楞纸板（`cardboard_waste`）

实际弃置时；记录实际回收或处置；无明确方法时不得给予避免产品抵扣。

- 选定流：废弃瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：完整病例队列归属原生数量 / Q；实际弃置时；记录实际回收或处置；无明确方法时不得给予避免产品抵扣。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 送处理的医院废水（`wastewater`）

记录跨边界送处理废水的实测体积及水质；处理后排放污染物须分别列基本流；不得重复计算处理。

- 选定流：送处理的医院废水
- 流属性/单位：体积 / m3
- 数量规则：完整病例队列归属原生数量 / Q；记录跨边界送处理废水的实测体积及水质；处理后排放污染物须分别列基本流；不得重复计算处理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

##### 基本流

## 7. 分配与共产品处理

先将患者专用药品、耗材及设备或操作用量直接归属；尽可能拆分计量区域及支持科室。不可避免的共享负荷须采用已证明的物理驱动：公用工程用计量能耗及负荷，无菌供应用灭菌器装载及循环，洗涤用实测织物质量，营养用实际食物量，手术用手术室占用及设备时间，病区及资本用占用和归属备用的面积时间。GHG分配层级支持该通用方法；具体驱动为需验证的前景协议选择，不是WHO规定的医院系数（`ghg-product-2011`）。

每个共享池保留总负荷B、各受益对象非负权重w、W = sum(w) > 0及份额B × w/W；份额须覆盖完整共享池，包括范围外受益对象、备用、取消工作及损失。仅在无法建立合理物理关系时，将经济分配作为披露的敏感性方案；收入、手术数、分娩数或床日均不自动构成物理关系。资本按核实全寿命服务量、实际利用及归属备用分配；不得假定固定复用次数或折旧年限。

母亲和新生儿是患者，不是可销售共产品。直接资源归各自记录；公共资源按有据驱动仅拆分一次，或报告明确的关联服务包。不得把母体住院过程、分娩事件及新生儿作为三个相同参考输出。失败操作、并发症、死产及死亡留在其实际队列内；不得删除相关负荷以改善表观效率。比较路径前须报告队列组成。

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_hierarchy | 全部共享池 | 先直接归属及拆分以避免分配；选择驱动前须证明物理关系。 | ghg-product-2011 |
| a_validation | 支持及母婴共享池 | 验证协议特定驱动、正的完整共享池分母及无重叠份额；无通用床日、手术或分娩因子。 | ghg-product-2011; who-maternal-2016 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | p_care | episode_output | 入院台账 | 去标识住院标识；入院闭合时间；医生指导；诊断；严重度；路径；手术；分娩事件；胎数；结局；母婴关联；转院；在院衔接 | 核对入院、出院、转院、死亡与计费及临床记录；计唯一闭合住院段；不暴露个人数据 | Item(s) | 逐例 | 完整住院队列并衔接跨期在院病例 | 明确机构及可比层 | 每参考流 | 去重；时间戳；病例组合；母婴关联核对 |
| cp_clinical | p_care | oxygen; saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; blood; glove; gauze; syringe; needle; catheter; cyclophosphamide | 用药及手术室记录 | 住院标识；产品及制剂；浓度；密度；实际体积及容器净质量；批号；给药发出退回弃置质量；数量质量换算证据；设备；供应商R；病区stock_open和stock_close；含转入的收货；退回及转出；产品净装量及单位；体积或计数；同批密度及温度；浓度的质量或体积基准；单件质量或毛皮重；换算证据；| 核对药房、血库、耗材领用及患者操作日志；逐产品记录。仅采集 p_care 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 原生单位 | 逐次领用及操作 | 完整实际住院过程 | 全部涉及科室 | 每参考流 | 库存平衡；制剂；供应商原生分母 |
| cp_clinical_intervention | p_intervention | suture; drape | 用药及手术室记录 | 住院标识；产品及制剂；浓度；密度；实际体积及容器净质量；批号；给药发出退回弃置质量；数量质量换算证据；设备；供应商R；病区stock_open和stock_close；含转入的收货；退回及转出；产品净装量及单位；体积或计数；同批密度及温度；浓度的质量或体积基准；单件质量或毛皮重；换算证据；| 核对药房、血库、耗材领用及患者操作日志；逐产品记录。仅采集 p_intervention 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 原生单位 | 逐次领用及操作 | 完整实际住院过程 | 全部涉及科室 | 每参考流 | 库存平衡；制剂；供应商原生分母 |
| cp_gas | p_intervention | nitrous_input; sevo_input; co2_input; nitrous_air; sevo_air; co2_air | 质量平衡 | 物种、系统、期间与边界、期初末库存和其他留存、收货退回、供气质量、体积单位、T_K、P_abs、相态、含湿、组成及密度来源、泄漏证据、回收、销毁、转化、CO2来源及全部受益者 | 依据 calc_gas 逐项核对临床气体，内部回收不得重复扣除。仅采集 p_intervention 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 逐次补充维护及报告期 | 住院队列及完整共享气体系统期间 | 临床供给及归属共享管网 | 每参考流 | 储存及充注双账闭合；互斥边界流；缺项及残差审查； |
| cp_gas_support | p_support | r134a_input; r134a_air | 质量平衡 | 物质及系统标识；同边界期间；S_open和S_close储存kg（含回收气瓶）；C_open和C_close安装充注kg；P_new外购游离气；T_in其他流入及设备附带充注；互斥O_return/O_export/O_other；边界内D_inside及销毁证据；内部补充回收转移；体积单位、T_K、P_abs、相态、含湿、组成、密度及来源；泄漏佐证；受益分配；  外供批次标识；B_ext_open和B_ext_close未用外供来源库存；P_new外购；互斥U_return与U_transfer_out；内部回收来源分账；本期领用及归属损失；同系统同期间受益对象；设备建筑初装充注制造已含范围及重叠剔除证据； | 核对供给、储存及安装系统记录，逐物质闭合；内部转移不作外部收发；负或无法解释残差必须审查，不得置零。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 逐次补充维护及报告期 | 住院队列及完整共享气体系统期间 | 临床供给及归属共享管网 | 每参考流 | 储存及充注双账闭合；互斥边界流；缺项及残差审查； |
| cp_support | p_support | 公用工程、资本及支持原子流 | 表计及供应商资产记录 | 表计；时间面积负荷；受益对象；循环；织物质量；食物质量；资产制造维护寿命终结；全寿命服务量；R；原生单位；kWh及期间；床单标识、干质量、队列及全寿命使用次数；床和扫描仪标识、投用报废时间、同单位队列及全寿命驱动；累计份额及剩余分配；病区m2、起止秒数及供应商年秒数；全寿命面积时间；各供应商R及原生单位和已含组件；燃料kg或MJ、匹配NCV、化石碳与氧化分数或有据EF及适用性、摩尔质量；；燃料牌号及期间、计量点、库存变化、燃烧器或发动机入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 尽可能分表；核对账单与自营外包边界；验证物理驱动及寿命账；逐行由有量纲原始记录推出数量，核对全寿命及各期份额守恒； | 原生单位 | 表计间隔及每次资产服务事件 | 完整住院支持期间并核对年度池和在院衔接 | 全部支持及范围外共享池受益对象 | 每参考流 | 表计校准；池总和；供应商重叠；资本敏感性 |
| cp_waste | p_waste | 各废物与废水输出 | 分类称量与转移记录 | 住院或区域；材料危害；皮重；净kg或m3；储存；转移；实际去向处理；出水水质 | 分类称量；核对转移单及处理接收；供应商处理仅计一次 | kg；m3 | 每次收集或排放间隔 | 同队列并纳入滞后废物处置 | 全部实际废物路线 | 每参考流 | 路线及危害证明；核对；无笼统废物因子 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | 所有清单行 | A = 完整住院过程直接数量 + 无重叠分配支持；I = A / Q；Q > 0。仅除一次；不用于固定为1 Item(s)的参考输出。 | A; Q; cp_episode | 每参考流原生数量 | ghg-product-2011 |
| calc_pool | p_support | A_j = B × w_j / W；B为一个带单一明确单位的完整原生交换数量；W = sum(w_j) > 0；全部w_j >= 0；sum(A_j) = B。逐池验证物理关系。 | B; w_j; W; cp_support | 无重叠归属负荷 | ghg-product-2011 |
| calc_gas | nitrous_air; sevo_air; co2_air | 仅对这些临床物质（R134a采用其独立储存及安装充注规则），释放 = 期初库存 + 收货 - 期末库存 - 退回 - 核实回收外运质量 - 核实销毁转化质量 + 期初其他留存量 - 期末其他留存量。闭合全部路径；退回库存已含回收时不得再次扣除。共享泄漏仅分配一次后除以Q。 期末库存与其他留存量分列。其他留存物质跨期时，加期初留存量并扣期末留存量。每项实物库存只进一个账，区分实际转化量和未转化的留存量。 | cp_gas; 逐物质质量记录 | 每参考流释放kg | ghg-product-2011 |
| calc_intensity | 仅补充报告 | 仅在D > 0且A为同一队列边界时报告A / D。D可为实际床日、手术数或分娩事件，各自分开命名。不得用此强度替代I，或将多胎当多例母体住院。 | A; 实际D; cp_episode | 独立补充强度 | ghg-product-2011 |
| calc_formulation | saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; cyclophosphamide; glove; gauze; syringe; needle; catheter; suture; drape | 液体制剂：m_form_kg = V_L × rho_kg_per_L，或先用V_L = n × v_container_L。计数干产品：m_form_kg = n × m_unit_kg；也可直接称毛重减皮重。采用实际制剂及批次的密度、装量或单件质量，保留明确单位换算及供应商证据；n和V_L为有限非负值，密度及单件质量为有限正值。有效成分换算为m_active_kg = c × m_form_kg，其中有据质量分数0 <= c <= 1；反向m_form_kg = m_active_kg / c要求c > 0且为同一制剂。体积浓度须有其有量纲桥接，不得假定为质量分数。排除容器包装质量。在同一病区库存边界，m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out；外部收发类别互不重叠。其已含给药及弃置制剂，应核对这些组件而不再次叠加废弃量。由给药加弃置记录重建仅可作为替代完整路线，不作为额外投入。全部库存及转移项采用同一制剂kg。所得归属kg只除以Q一次。 | cp_clinical; cp_clinical_intervention; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | 每参考流制剂或产品kg | ghg-product-2011 |
| calc_energy | electricity | 对已核实电力身份，E_MJ = E_kWh × 3.6。E_kWh为有限非负计量原生数量；保留表计期间及供给范围。按一个完整物理驱动共享池分配MJ后只除以Q一次。此为单位换算，不是供电排放因子。 | cp_support; E_kWh | 每参考流MJ | ghg-product-2011 |
| calc_gas_volume | oxygen; nitrous_input; sevo_input; co2_input | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition)，气体密度须对应相同实际或声明参考温度、绝对压力、相态、含湿量及组成。若采用混合气密度，须再乘有据物质质量分数。记录体积单位换算、密度来源及表计参考条件；T_K、P_abs和密度为有限正值，体积及分数为有限非负值，各分数与完整混合物核对。不得将标准体积密度用于未校正实际体积，也不得将液体麻醉剂密度用于气体体积。归属kg仅除以Q一次。 | cp_clinical; cp_gas; 体积; 温度; 绝对压力; 组成; 密度 | 每参考流物质kg | ghg-product-2011 |
| calc_linen | linen | 对每条有标识床单，f_linen = n_cohort_uses / n_lifetime_uses；归属新床单当量质量a_linen_kg = dry_sheet_mass_kg × f_linen。两端计数采用同一使用或循环定义，保留有据寿命及累计资产账。n_lifetime_uses和dry_sheet_mass_kg为有限正值，队列使用次数为有限非负值。逐床单求和，按相同kg维度缩放供应商清单后，只除以Q一次。制造及供应商已含维修和寿命终结按此份额分配；自营洗涤另计。提前报废、更换及未使用或浪费库存须核对寿命及库存分配，不得编造复用次数或采用零分母。 | cp_support; 床单标识; dry_sheet_mass_kg; n_cohort_uses; n_lifetime_uses | 每参考流新床单当量kg | ghg-product-2011 |
| calc_assets | bed; scanner | 对每项实体资产a，f_a = u_a_cohort / u_a_lifetime；a_asset_items = f_a × 1 Item(s)。两项u采用同一有据物理驱动及单位，例如病床占用加归属备用小时，或扫描仪经验证的利用加归属备用小时。u_a_lifetime为有限正值，u_a_cohort为有限非负值。逐资产按 a_asset_items / R_items 缩放各自匹配的供应商清单向量。仅当供应清单、参考量及覆盖阶段相同时才合并项数量。汇总缩放后的清单向量，再将队列总量除以Q一次。该供应商清单已含制造、维护及寿命终结不得另行叠加。保留资产标识、投用报废日期、实际使用、受益份额、寿命依据及剩余分配账。 | cp_support; 资产标识; u_a_cohort; u_a_lifetime; 供应商R | 每参考流资产Item(s)分数 | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year)，覆盖互不重叠的明确病区及期间，含归属备用。面积及时长为有限非负值；seconds_per_supplier_year为有限正的供应商声明时间约定。同一面积时间维度的供应商参考R_m2year须为有限正值，并覆盖按有据全寿命服务分母分摊的明确建筑建造、维护及寿命终结。缩放 = A_service_m2year / R_m2year；服务数量只除以Q一次。不得逐年收取完整建筑建造负荷。按一栋建筑、一年或其他维度引用的供应商数据，须先有单独证实的面积及寿命桥接。记录并剔除已在其他处计量的供应商内含公用工程。 | cp_support; 区域面积; 时间戳; seconds_per_supplier_year; R_m2year; 全寿命面积时间分母 | 每参考流m2 year；无量纲供应商缩放 | ghg-product-2011 |
| calc_supplier | 所有清单行 | 对各供应商数据集，乘数 = attributable_native_quantity / R_native，分子与参考R_native须为相同声明维度及范围。R_native须为有限正值，原生数量为有限非负值。按此无量纲乘数缩放供应商清单向量，且仅按Q归一化一次。共享池B为一个带明确单位的完整计量原生交换数量，不得把kg、MJ、项及面积时间相加；权重仅拆分该项B。同一负荷的完整生命周期数据集与单列制造、维护、寿命终结组件互斥。 | cp_clinical; cp_clinical_intervention; cp_support; cp_waste; 原生数量; R_native | 无量纲乘数；每参考流原生交换 | ghg-product-2011 |
| calc_combustion | combustion_co2 | 对锅炉天然气和备用发电机柴油逐燃料、逐期在分配前对账。统一质量基准后，consumed_kg = burned_kg + noncombustion_loss_kg。全部净耗用量承担燃料供应负担。燃烧器或发动机入口实测量不再扣减损耗，也可从净耗用量中扣除有据且互斥的燃烧前损耗求 burned_kg。先在库存账内核清转移及可复用退回量。泄漏、溢洒和放空按实际物种与去向分别记录回收、处理或释放，各计一次。各项须有限非负。证据不足或不闭合时标记复核，不能默认零损耗或把不明差额当作燃烧量。 碳路线和因子路线均采用 m_fuel_kg = burned_kg，E_fuel_MJ 仅取对应的实际燃烧能量。逐燃料选一种有据路线。碳路线：按能量计量燃料时，m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg，采用匹配低位热值及含湿基准；按质量计量时直接采用实测燃烧质量。m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C)。也可采用已验证适用的EF_kgCO2_per_MJ × E_fuel_MJ，或EF_kgCO2_per_kg × m_fuel_kg，保持原生基准匹配。替代路线不得相加。燃料量及因子为有限非负值，NCV及摩尔质量为有限正值，化石碳与氧化分数位于零至一。保留组成或因子来源、技术、地理年份、捕集边界及不确定性；不提供默认碳分数或因子。碳路线所得生成CO2减去核实捕集外运或滞留CO2，才得到大气释放；若因子已含捕集净释放，不得再次扣减。捕集去向及负或无法解释平衡须核对。生物源CO2另列，并避免上游供应商燃烧重复。实际自营燃烧kg池分配后只除以Q一次。 | cp_support; 净耗用量; 燃烧前损耗及去向; 实际燃烧质量或对应能量; NCV; 化石碳; 氧化; 摩尔质量或适用因子 | 每参考流化石源CO2 kg | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | 对储存S及安装系统充注C采用同一闭合边界及期间，全部以kg记录。E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside。P_new为外购游离制冷剂；T_in为其他外部流入，含随设备入场的充注量。外部流出O_return、O_export及O_other为互斥发运类别；回收外运只计一次。D_inside仅为边界内已核实销毁或转化；外运后在外部销毁的气体只列一次外部流出，不得再次扣减D_inside。储存向设备补充及设备回收至场内储存均为内部转移，既不是P_new也不是外部流出。新安装充注留在C_close；场内保留回收气留在S_close。安装、更换及退役采用相同条款记录。全部质量为有限非负值；缺项、负残差或任何无法解释的残差须审查，不得截为零或仅从补充量推断泄漏。仅将已核对且有佐证的大气释放一次分配给明确受益对象后除以Q。对独立r134a_input上游数量，采用外供来源批次耗用桥接：B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg。B_ext_open和B_ext_close为可供未来领用的未使用外供批次库存，与内部回收制冷剂分别识别。U_return及U_transfer_out为互不重叠的未用退回及外转，不得已在B_ext_close中重复扣除。内部回收与再充注不形成新采购，绝不计入P_new。按批次标识及库存流动与实体S+C账核对，但不得用此耗用桥接替代释放平衡。仅将所得本期外供耗用（含归属损失）分配给同系统、同期间的受益对象，再只除以Q一次；仍在库的采购量归属未来耗用，不归本期闭合病例队列。缺失、负或无法解释的批次残差须审查。设备或建筑供应商清单已含初装充注制造负荷时，本投入剔除该重叠上游负荷，同时保留完整实体批次及S+C数量账；若初装制造单独建模，按有据资本寿命只分配一次。 | cp_gas_support; S_open; C_open; P_new; T_in; S_close; C_close; 互斥外部流出; D_inside; 资产及维护账  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg | 分别为每参考流外供耗用kg与核实大气释放kg | ghg-product-2011 |

以下为本PCR声明的前景计算协议，并非WHO临床参数或行业默认因子。全部量、换算及分母须有限，分母及密度须为正；有据不发生可为零，缺失值不作为零。资产寿命驱动、床单使用及建筑面积时间采用互不重叠的累计账：各受益对象及期间的份额非负、累计不超过1，完整实际寿命结账时含备用、损失及提前退役的全部归属份额合计为1。采用预测寿命时须标为情景并保留剩余份额；实际更换或提前报废时更新有据分母并核对前期及剩余归属，不得重复分配完整制造。缺乏可靠寿命或发生超额分配须审查，不得强制取1或设零。数量桥接、供应商缩放、共享分配及按Q归一化各只做一次；若原始记录已经归一化，先还原其原生范围或停止再次归一化。

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 整体数据集 | 核实医院住院及医生指导功能；保留完整类别及病例组合分层，不采用单机构默认值。 | un-cpc-2025; cp_episode |
| dq_coverage | 所有清单行 | 各条件交换具有发生或有据不发生记录；补充全部未列实际交换。未计量用量为缺项。 | cp_clinical; cp_clinical_intervention; cp_gas; cp_gas_support; cp_support; cp_waste |
| dq_context | 全部供应商数据集 | 记录地理年份、技术、制剂、原生R > 0、生命周期边界及重叠表；披露代理差异与不确定性。 | ghg-product-2011 |
| dq_privacy | 住院记录 | 采用去标识关联并汇总公开数据；保留实际结局与转院但不含个人标识。本PCR不证明临床安全性。 | cp_episode; who-maternal-2016 |
| dq_dimension_lifetime | 数量换算、供应商及资本 | 密度、单位桥接、原生R及全寿命分母均有据且有限正；逐资产累计分配和全寿命结账守恒；制冷剂含储存和安装充注双账；负或无法解释残差审查而不置零。 | cp_clinical; cp_clinical_intervention; cp_support; cp_gas; cp_gas_support; ghg-product-2011 |

## 9. 校验规则

Q、供应商R或分配W缺失、为零或负数时，拒绝归一化；核对唯一住院段、有限数量及完整住院覆盖。检查全部必要限定信息、服务方向、原子流名称、原生维度及单次分配。核对库存、母婴关联、资本寿命份额和各废物及气体平衡。明确标记未解决数据库身份及不完整供应商或临床范围；语法或计量检查通过不代表临床、科学或方法学批准。

分别核查无分娩、阴道分娩、剖宫产及非产科妇科路径，并披露实际严重度及重症使用；不假定各机构均存在所有分层。病例、床日、手术及分娩分母分开声明，多胎保留为一次母体分娩事件。按实际提供的治疗建模，不以降低环境影响为目的选择治疗。来源：`un-cpc-2025`；`ghg-product-2011`；`who-maternal-2016`；`who-waste-2024`。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 同一限定范围内的住院服务LCA及透明路径分析。 |
| allowed_use | 住院过程、病例组合、地理年份及母婴服务包边界相符的原生数量复用。 |
| excluded_use | 临床建议；由未调整强度得出的医院排名或结局等价结论；替代门诊或非医生照护。 |
| required_metadata | 必要限定信息；Q；补充分母；过程及供应商边界；分配；资本；直接气体释放；来源及数据年份。 |
| required_quality_disclosure | 身份缺项；缺失或代理清单；在院衔接；不确定性；病例组合；结局；新生儿边界；无自动科学批准。 |
| update_trigger | 临床路径及病例组合、设施、气体供给、供应商、资本复用、废物路线或已核实来源变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–508; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅类别身份及相邻排除项；不是LCA因子。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, especially printed pp. 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 通用功能单位、生命周期边界、数据及分配层级；本PCR队列、驱动及质量平衡协议为声明的前景方法，不是临床或通用医院默认值。 |
| who-maternal-2016 | official_guidance | WHO, Standards for improving quality of maternal and newborn care in health facilities (2016), ISBN 9789241511216, standards 1–3 and 8, printed pp. 2–4, 8, 19–21, 58–61; https://www.who.int/publications/i/item/9789241511216 | 产科过程、母婴记录、设施及条件资源背景；不支持非产科妇科剂量或LCI因子。 |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 仅危害分类及实际处理路线背景；全球床日均值及废物百分比不作为清单默认值。 |
