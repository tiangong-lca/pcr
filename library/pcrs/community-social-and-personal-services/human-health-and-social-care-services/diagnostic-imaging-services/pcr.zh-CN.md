---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.diagnostic-imaging-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 诊断影像服务

## 1. 范围与适用性

本PCR覆盖不含分析或解释的诊断影像采集，适用于实际不同机构、品牌及技术。产出是规定的已采集影像包及其技术交付终点，不是医师诊断意见/报告。医学影像的专门分析和解释另属93122，完整医师咨询/治疗不是影像采集产出。住院服务9311包括整合的放射技术组件：单独供应的采集组件可作为投入并替换已覆盖资源，但不能产生第二次完整住院或重复父系统影像。牙科93123、医学实验室分析/检验93195、治疗性照射/介入及独立临床解释保持各自实际类别/功能。[un-cpc-2025]

技术采集设置、校准/质控、影像技术重建、技术伪影检查及必要影像传输/保存，仅在声明的采集功能内纳入。临床阅片、诊断量化/分析、解释或报告即使用同一工作站也在本产品之外。记录接口，并按实际范围拆分混合合同，不把完整诊断包默认为仅采集。影像引导介入中的采集组件不是完整介入。

| modality_route | 实际功能及区分 |
| --- | --- |
| projection_ct_fluoroscopy | 实际X射线摄影/乳腺摄影、CT或诊断透视；部位/投照方向/阶段/重建/质量。X射线源、曝光与剂量指标区别于电量，不默认纳入整个介入。 |
| mr | 实际磁场/射频/线圈/序列包、部位、造影及质量；没有电离X射线或自动放射性废物。氦/冷却机适用性取决于实际架构。 |
| ultrasound | 实际探头/部位/范围/模式、凝胶及兼容清洁/再处理、技术交付物；没有电离辐射，不与其他模态任意等价。 |
| nuclear_hybrid | 实际诊断PET/SPECT/伽马相机或混合组合、示踪剂/配方/活度时间、阶段/重建/质量及患者交接；治疗给药和临床解释分开。混合整机与独立模块表示互斥。 |

模态表对官方功能内其他实际诊断采集技术开放，须核实其自身具体资源。FDA及NIBIB描述支持技术区别、技术重建和有条件造影/示踪剂背景，不把所有临床用途归入此CPC产品。MR/超声不是电离X射线路径，核素示踪剂活度不是患者吸收剂量、质量或实测电能。[fda-imaging; fda-mri; fda-ultrasound; nibib-nuclear]

每层按实际模态/混合组合、部位/侧别/覆盖范围、请求的采集序列/方向/阶段及技术重建范围、患者体型/协助/支撑需求、造影/示踪剂路径、实际技术质量/验收和交付终点定义。声明单次采集或明确有界的多阶段采集包，每次到场/时间/阶段及必要保存区间。不同影像功能、模态、患者需求或范围不能无条件等价。检查、预约、曝光、影像、序列、系列、注射活度和设备小时分别观察。重复、质控失败、准备损失、闲置支撑及已耗资源的取消工作保留责任，未完成包不能作为完整产出；已完成有界部分采集须另有明确功能/终点层。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.diagnostic-imaging-services |
| classification_refs | CPC 3.0 93196; exact |
| covered_products | 实际不同模态及供应方完整诊断影像采集功能，不含分析/解释 |
| excluded_products | 独立临床解释/诊断报告、完整医疗/牙科/住院、实验室检验、完整治疗/介入、单独设备销售及重复父系统组件 |
| representative_product | 模态/部位/范围/患者需求/技术质量/交付范围固定的一个已完成采集包 |
| production_route | 规定采集需求→准备/设置→实际采集阶段→技术重建/质控→影像交付/声明保存 |
| market_state | 不含临床分析或解释的已交付规定采集服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 采集并技术交付诊断影像，不含临床分析或解释 |
| How much | 一个已完成的规定单次或有界多阶段采集包 |
| How well | 实际请求部位覆盖、采集/技术重建范围、患者需求、技术验收及影像交付终点 |
| How long or cycle | 实际准备/采集/重复/质控/交付时间、全部阶段/到场及声明保存期 |
| reference_flow_link | `acquisition_case` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的规定诊断影像采集服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 仅采集范围/接口; 模态/混合/配置; 部位/侧别/范围; 序列/投照/阶段/技术重建包; 患者体型/支撑/协助需求; 实际造影/示踪剂身份/路径/活度时间; 技术质量/验收/交付终点; 单次/有界阶段范围/全部到场/时长/重复; 交付数据/保存; 地理/时期; 实际供应商R/阶段; 资产/冷却账及分配缺项 |

所有限定符均须在元数据中声明。数量属性/单位组只支持量纲，不提供服务产品身份；参考产品UUID在取得兼容直接证据前保持未解决。没有通用影像/曝光/序列/分钟数可把异质功能转换为一个等效采集包。[ghg-product-2011]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| case_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case验证匹配已完成采集包N >0；原始产出N归一为1，不再次除字面量1。 |
| native_separation | acquisition_case | 实际范围/时间 | 声明原生单位 | 分别保留服务包、阶段/系列/序列/方向/影像/曝光、采集/待机及重建时间；不任意等价或把患者剂量转换为电量。 |
| native_units | all inventory rows | 实际量纲 | 声明行单位 | 匹配交流边界kWh仅以3.6转换为MJ一次；质量/数量/体积须实际单件质量/密度/浓度。Bq须核素/时间；GB/GiB/核心时钟/月惯例匹配供应商。Gy/Sv患者剂量不是Bq或电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 规定采集需求及患者支撑接口，不把整个新供应患者/住院当作投入 |
| starting_condition_role | foreground_start |
| product_classification_scope | 完整93196采集且不含分析/解释，不是完整诊断/治疗 |
| recursive_input_rule | 同范围供应模块仅替换已覆盖资源一次；临床解释在本产品外 |
| upstream_dataset_requirement | 实际材料/示踪剂、设备/用房生命周期、公用工程/冷却/再处理、技术数字与废物处理供应 |
| disclosure | 模态/部位/采集范围、患者需求、技术质量/终点、实际阶段/重复/保存、核素时间/去向、供应覆盖/分配/寿命缺项 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_function | 纳入采集设置、技术重建/质控及影像交付；独立临床分析/解释/报告及治疗保持独立边界。混合合同须明确接口并移除重复住院/牙科/医疗组件资源。 | un-cpc-2025; fda-imaging; nibib-nuclear |
| boundary_stages | 全部声明准备、采集阶段、重复、质控、交付/保存及支撑纳入。已耗资源取消/失败与待机保留责任；技术验收不证明诊断或临床成功。 | ghg-product-2011 |
| boundary_resources | 纳入实际设备/探头/用房生命周期、屏蔽/支撑、冷却、再处理及兼容材料。MR/超声不自动产生电离/放射性流。实际镇静/麻醉/支撑、运输/移动场所迁移或其他化学品/设备须逐项清单或被精确范围模块替换，不假定通用药剂包。 | fda-mri; fda-ultrasound; cdc-reprocessing |
| boundary_nuclear | 分别跟踪诊断示踪剂生产/供应、实际给药/准备损失、患者管理/持有/交接及废物。管理中采集边界内给药是内部转移，不是环境释放。治疗给药/临床分析在外；不从已衰变处置活度推断供应生产需求。 | nibib-nuclear; who-healthcare-waste-2024 |
| boundary_digital | 技术处理、一个规范传输边界和实际保存是不同阶段；完整模块替换重复硬件/电力/网络/存储。不通过泛化影像处理模块纳入解释。 | ghg-product-2011 |

## 6. 过程清单结构

这些是最小有用的有条件原子示例，不是通用扫描配方、型号边界或已核验处方集。具体材料、药剂、设备和数字服务是作者初始化候选，须实际组成/配置/功能、供应商及直接身份确认。背景来源不验证碘海醇、钆布醇、具体扫描设备或通用用量。其他所有实际具体设备/探头/附件、再处理剂、造影/示踪剂、燃料、屏蔽/包装、运输方式、污染物及废物均须另行增补。证实不存在不同于缺失适用数据；适用未计量资源保留缺项。不提供临床剂量、默认寿命、运行强度或泄漏比例。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| acquisition | 规定诊断影像采集 | required | 实际采集功能及每行条件 | foreground_production | 每参考流 |
| assets | 实际影像和支撑资产 | conditional | 实际配置和寿命表示 | foreground_production | 每参考流 |
| cooling | 实际物质特定冷却回路 | conditional | 实际氦或HFC-134a路径，非全部设备 | foreground_production | 每参考流 |
| digital | 技术影像处理和交付 | conditional | 实际独立供应阶段 | foreground_production | 每参考流 |
| waste | 实际具体废物和释放路径 | conditional | 实际组成、活度/时间及去向 | foreground_production | 每参考流 |

### 过程：规定诊断影像采集（`acquisition`）

#### 输入

##### 产品流

###### 电力，交流电（`electricity`）

仅实际采集、准备、技术重建、质控、冷却、清洁和归属待机的使用点交流电；剔除供应商已覆盖阶段，实测kWh仅转换为MJ一次。不推断电压、供应方或电力组合。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utility`

###### 影像场所使用的自来水（`water`）

仅实际供应的清洁或冷却补充水；循环总流量不是新供水。其他水质须独立实际交换。

- 选定流：影像场所使用的自来水
- 流属性/单位：体积 / m3
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 水基超声耦合凝胶（`gel`）

仅超声实际使用该配方时适用；记录组成、库存耗用和残余去向。不设通用凝胶剂量或所有超声必用要求。

- 选定流：水基超声耦合凝胶
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 碘海醇造影溶液（`iohexol`）

有条件的实际含碘造影配方、浓度和给药路径；整液质量与碘海醇有效物/碘含量、包装及未用残余分开，不是CT或X射线通用必需物。

- 选定流：碘海醇造影溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 钆布醇造影溶液（`gadobutrol`）

仅实际适用的MR造影配方；实际记录须确认身份、浓度与数量。FDA造影背景不验证这个具体候选。

- 选定流：钆布醇造影溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 氟-18氟代脱氧葡萄糖注射溶液（`fdg18`）

仅实际F-18 FDG诊断采集适用；声明化学/放射化学配方、证书活度及时间、供应商活度参考时点、批次份额、质量/体积及实际损失与去向。不得代理其他PET/SPECT示踪剂或治疗。

- 选定流：氟-18氟代脱氧葡萄糖注射溶液
- 流属性/单位：放射性活度 / Bq
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_radionuclide`

###### 聚丙烯影像注射器（`syringe`）

仅实际聚丙烯注射器设计；不同高压注射/示踪剂配置及针具、管路须具体增补。区分一次用品与实际复用设备，不按每张影像推断新注射器。

- 选定流：聚丙烯影像注射器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 乙醇表面消毒溶液（`ethanol`）

仅实际设备兼容的表面配方及记录，非通用探头消毒剂。关键/半关键探头及附件须按实际验证的再处理资源和周期逐项增补。

- 选定流：乙醇表面消毒溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 聚丙烯清洁擦拭布（`wipe`）

区分实际干聚合物质量和携带清洁液；若用预湿成品供应，则替换其已覆盖的干擦拭布/配方，避免重复供应。

- 选定流：聚丙烯清洁擦拭布
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

#### 输出

##### 产品流

###### 已完成的规定诊断影像采集服务（`acquisition_case`）

一个已完成且模态、部位、采集范围、患者需求、技术质量及影像交付终点匹配的采集包，不含临床分析或解释。队列原始产出为N，本归一化产出保持1。

- 选定流：已完成的规定诊断影像采集服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`

### 过程：实际影像与支撑资产（`assets`）

#### 输入

##### 产品流

###### 诊断摄影X射线装置（`xray`）

实际投影摄影/乳腺摄影/诊断透视配置、探测器与支撑；不包括完整治疗性介入。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：诊断摄影X射线装置
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 计算机断层扫描设备（`ct`）

实际CT配置及实际采集/重建组件；混合设备共用模块仅计一次。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：计算机断层扫描设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 磁共振成像设备（`mri`）

实际磁场/射频/线圈/支撑配置；低温或无液氦架构决定氦的实际适用性，不假定所有MR耗氦。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：磁共振成像设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 诊断超声成像设备（`ultrasound`）

实际超声主机/探头配置；跟踪探头寿命、损坏更换、清洁及实际再处理。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：诊断超声成像设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### PET/CT成像设备（`petct`）

仅实际一体PET/CT；整机生命周期或互不重叠模块二选一。独立PET/SPECT/伽马相机或PET/MR须具体身份，不用PET/CT代理。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：PET/CT成像设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 影像重建工作站（`workstation`）

实际本地技术重建/质控/交付工作站，不含诊断解释；剔除扫描设备或数字模块已覆盖的硬件/阶段。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：影像重建工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 诊断影像服务用房（`premises`）

实际房间/面积及相关屏蔽与专用支撑，按有依据的面积时间/使用分配，不是每次采集新建整栋楼。采用实际供应商R、互斥寿命表示和持续账簿。

- 选定流：诊断影像服务用房
- 流属性/单位：面积 / m2
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

### 过程：实际物质特定冷却回路（`cooling`）

#### 输入

##### 产品流

###### 液氦（`helium`）

仅实际氦冷却配置适用，完整保留外部未用批次首次耗用及全部U/H/C物理质量。所报上游供给当量按circuit_native分开初充制造与运行补充损失：资产包已含初充阶段去重，未覆盖初充制造按同资产全寿命队列份额/历史/剩余账分配一次，不全部除首次期间服务数。实际运行供给及物理排放各保留真实期间归属，内部回收再充不产生新上游制造，未用采购留待未来耗用。

- 选定流：液氦
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

###### HFC-134a制冷剂（`hfc134a`）

仅实际HFC-134a回路适用，完整保留外部批次及储存安装物理账。按circuit_native将未覆盖初充制造作为匹配资产全寿命分配组成，移除资产包已含阶段；实际运行补充损失与物理释放按真实期间责任，不将物理排放乘寿命份额。内部回收再充不重新制造供给，未用采购仍为未来耗用。

- 选定流：HFC-134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

#### 输出

##### 基本流

###### 排入空气的氦（`helium_air`）

仅实际边界经复核的氦物理释放；实际回收/外运/设备充装分别处理。不把补充量自动视为排放。

- 选定流：排入空气的氦
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

###### 排入空气的HFC-134a（`hfc134a_air`）

仅实际来源特定并经复核的HFC-134a释放，非泛化制冷剂排放或默认系数。

- 选定流：排入空气的HFC-134a
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

### 过程：技术影像处理与交付（`digital`）

#### 输入

##### 产品流

###### 技术影像重建处理服务（`processing`）

仅实际外供技术计算且采用实测处理器核心时及匹配供应方容量/质量/参考量；实际墙钟或GPU服务须独立匹配身份。此服务不含临床分析/解释。

- 选定流：技术影像重建处理服务
- 流属性/单位：时间 / core-h
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### IP影像数据传输服务（`network`）

以一个规范观察边界记录实际交付影像/质控数据流量，声明字节惯例、方向/重传和覆盖阶段；不累加多个端点重复观察。

- 选定流：IP影像数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 影像数据存储服务（`storage`）

采集产出及必要技术记录实际字节时间保存积分，声明供应方月/字节惯例及保存/删除责任，不假定免费归档寿命。

- 选定流：影像数据存储服务
- 流属性/单位：数据存储 / GB-month
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

### 过程：实际具体废物与释放路径（`waste`）

#### 输出

##### 废物流

###### 送处理的未用碘海醇造影溶液（`iohexol_waste`）

实际分流未用/残余碘海醇配方，与已给药物、包装、混合废水分别计量；受纳处理替换已覆盖排放。

- 选定流：送处理的未用碘海醇造影溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 送处理的未用钆布醇造影溶液（`gadobutrol_waste`）

实际分流未用钆布醇配方和受纳方，不设泛化钆释放比例或整份给药量入废水假定。

- 选定流：送处理的未用钆布醇造影溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 使用后的非放射性聚丙烯影像注射器（`used_syringe`）

仅实际非放射性注射器材料/污染状态及具体受纳方；液体残余和其他聚合物/针具组件分别提供证据，不是混合器材包流。

- 选定流：使用后的非放射性聚丙烯影像注射器
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 送处理的氟-18污染聚丙烯注射器（`fdg_syringe`）

仅声明时点的实际F-18污染PP注射器流，附干聚合物及残液质量、暂存/监测/处理记录。采用一个匹配处理参考表示，不再按质量参考重复应用完整处理清单。

- 选定流：送处理的氟-18污染聚丙烯注射器
- 流属性/单位：放射性活度 / Bq
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_radionuclide_waste`

###### 使用后的聚丙烯清洁擦拭布（`used_wipe`）

实际非放射性干聚合物及有依据的携带配方/污染状态和去向；放射性擦拭物须另有实际核素特定行。

- 选定流：使用后的聚丙烯清洁擦拭布
- 流属性/单位：质量 / kg
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 送处理的影像场所清洁废水（`wastewater`）

实际归属水/清洁物或凝胶残余及受纳方；实际含造影剂或核素排水须具体组成/活度/时间跟踪。下水道交接是处理转移，不自动成为环境释放。

- 选定流：送处理的影像场所清洁废水
- 流属性/单位：体积 / m3
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

##### 基本流

###### 排入水体的氟-18（`f18_water`）

仅本责任边界有证据的实际直接水环境释放，注明时间/环境介质。给药、患者离开、下水道/废物转移或下游处理释放不是本现场基本流。不从剂量或数据缺失推断释放。

- 选定流：排入水体的氟-18
- 流属性/单位：放射性活度 / Bq
- 数量规则：从匹配服务原始记录产生原生队列总量，仅分配未归属池；供应清单按实际q/R缩放，最后仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_radionuclide_waste`

## 7. 分配与联产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_shared | 直接物料/设备/技术工作先归属，仅以有依据的负荷时间/使用/面积时间驱动分配未归属池，覆盖全部用户、质控/待机/失败/取消及剩余责任。不同模态/患者/质量层不任意等分。 | ghg-product-2011 |
| allocation_lifetime | 制造当量不同于采购、期初在用存量及当前物理报废。持续账覆盖所有用户/时期、闲置/保留/提前退役责任、原始及修订分母/账入和剩余份额；完整寿命闭账为1。原生已分摊寿命服务与物理展开互斥。 | ghg-product-2011 |
| allocation_scope | 混合整机/拆分模块、完整供应/展开资源及核素质量/活度处理参考表示按相同范围互斥。制冷供应与释放独立归属，不因回收自动抵扣；临床解释和父系统覆盖资源不重复。 | ghg-product-2011; who-healthcare-waste-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | acquisition | acquisition_case | 采集包/阶段账 | 匿名患者/需求/体型/支撑；模态/混合/部位/侧别/覆盖；序列/方向/阶段/重建范围；实际技术质量/验收/交付；完成/未完成/重复/失败/取消；起止/接触/待机；保存；全部N及其他层 | 核实实际完成请求采集及技术影像交接，区别医师分析/报告；分别保留全部阶段/到场/影像/曝光/设备时间观察，不任意换算。 | Item(s); min; h; 实际原生范围 | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_utility | acquisition | electricity | 交流供应计量账 | 原始交流kWh；场所/来源/电压/组合；设备/冷却/重建/质控/清洁/待机负荷；直接/共享驱动；实际供应R及覆盖阶段 | 计量实际供应边界和时间/负荷状态，不采用患者剂量或铭牌功率默认值；去重完整公用工程/设备/数字模块。 | kWh | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_material | acquisition | water; gel; iohexol; gadobutrol; syringe; ethanol; wipe | 具体库存/配方/设备再处理账 | 实际配方/组成/浓度；质量/体积/数量/单件质量/密度；期初/外收/期末未用库存/互斥退还或领退；交付/给药/损失/残余；一次/复用周期；兼容探头风险类别/清洁/消毒/灭菌；实际包装；供应R/阶段 | 核对物理耗用而非采购；保留清洁批次负载/周期/共享受益者及实际兼容验证过程。其他具体探头/药剂/针具/管路/包装分别增补。 | kg; m3; Item(s); 实际周期 | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_circuit | cooling | helium; helium_air; hfc134a; hfc134a_air | 单物质未用批次及U/H/C账 | 物质/配置/时期；外供来源未用批次谱系/期初/外收/期末/互斥退还；首次设备使用/损失/处置；未用U、现场回收H、安装C；初装/内部回收/再充/移除；设备进出充装；散装进出；互斥外移/内部销毁；残差复核；队列/全部用户；实际R/阶段/初装覆盖 按资产阶段分开初充供给制造组成，含实际调试边界及另证调试损耗；资产包重叠/未覆盖供给阶段质量；匹配资产全寿命驱动L、全用户时期、已入账剩余份额和注明日期修订；实际期间运行补充操作弃置另列； | 分别核对外供首次耗用及完整储存加安装物理平衡；内部回收再充不是新供应或释放。仅实际适用时分别用于氦及HFC-134a。不从采购/补充推断排放。 对每种物质按circuit_native/lifetime_close同资产寿命账分配未覆盖初充制造需求，不全部归首次耗用；完整首次耗用及U/H/C物理账不乘寿命份额，运行供给及实际排放保留期间归属。 | kg | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_digital | digital | processing; network; storage | 技术数字阶段使用账 | 技术/临床范围接口；实际核心时/容量/质量；规范传输字节/方向/重传/GB惯例；保留字节轨迹/月惯例/保存/删除；全部用户；本地/托管阶段覆盖；供应R/版本 | 实测原生计算时钟、字节和字节时间，采集时间/影像数不推断CPU/GB；排除临床解释和重复硬件/电力/网络/归档。 | core-h; GB; GB-month | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_radionuclide | acquisition | fdg18 | 核素/配方/活度时间与去向账 | 实际核素/配方/供应参考活度/时点；证书活度/t0；物理半衰期证据/时间单位；批次/份额；质量/体积；期初/外收/给药/未用/损失/期末；每个持有/废物/释放/患者离开时点；实际管理排泄物/暂存/监测/受纳；子体证据；物理废物附属质量；供应R/阶段 | 保留供应生产参考时点和实际采购份额，独立完成共同时点同核素去向平衡。采集内给药是内部转移；须互斥终端去向及实际释放介质，不猜测活度至质量/剂量/电量。仅采集 acquisition 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 声明时点Bq; kg; m3; 实际时间单位 | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_radionuclide_waste | waste | fdg_syringe; f18_water | 核素/配方/活度时间与去向账 | 实际核素/配方/供应参考活度/时点；证书活度/t0；物理半衰期证据/时间单位；批次/份额；质量/体积；期初/外收/给药/未用/损失/期末；每个持有/废物/释放/患者离开时点；实际管理排泄物/暂存/监测/受纳；子体证据；物理废物附属质量；供应R/阶段 | 保留供应生产参考时点和实际采购份额，独立完成共同时点同核素去向平衡。采集内给药是内部转移；须互斥终端去向及实际释放介质，不猜测活度至质量/剂量/电量。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 声明时点Bq; kg; m3; 实际时间单位 | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_waste | waste | iohexol_waste; gadobutrol_waste; used_syringe; used_wipe; wastewater | 具体废物/受纳方账 | 具体组成/污染/扣皮质量/体积；未用库存/退还/已给药/保留残余；放射/非放射分流；受纳/暂存/运输/处理；实际处理供应R/阶段 | 核对干材料、残液与清洁废水，不重复流；外移不是现场释放。实际资产报废区别于制造当量和已覆盖生命周期阶段。 | kg; m3 | 每包/阶段/批次/仪表或保存区间 | 完整匹配队列及归属支撑/保存期 | 实际场所/设备/供应责任边界 | 每参考流 | 原始专业/测量/组成/质量记录、完整分母及守恒证据 |
| cp_supplier | acquisition | 本过程有供应商数据的交换 acquisition | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 acquisition 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_assets | assets | 本过程有供应商数据的交换 assets | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_cooling | cooling | 本过程有供应商数据的交换 cooling | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 cooling 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_digital | digital | 本过程有供应商数据的交换 digital | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 digital 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_waste | waste | 本过程有供应商数据的交换 waste | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_asset_acquisition | acquisition | 资产使用与共享寿命分配依据 acquisition | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始氦/HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 acquisition 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset | assets | xray; ct; mri; ultrasound; petct; workstation; premises | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始氦/HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_cooling | cooling | 资产使用与共享寿命分配依据 cooling | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始氦/HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 cooling 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_digital | digital | 资产使用与共享寿命分配依据 digital | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始氦/HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 digital 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_waste | waste | 资产使用与共享寿命分配依据 waste | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始氦/HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |

### 计算规则

以下为作者操作方法，不是文献临床参数或强度默认值。所有非acquisition_case行先产生全部N个匹配完成采集包的原生原始队列总量。冷却供给由circuit_native产生分开的资本寿命初充制造当量及实际路径运行需求，物理首次耗用/U/H/C保持独立台账。native_pool仅归属未分配共享池；supplier_native以实际正R和匹配阶段缩放已归属A；service_normalization单独对A及原始供应向量各除N一次。已逐包归一的数据须恢复匹配原始队列或独立N=1，不能两者并用。关联供应或展开其已覆盖清单二选一。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | 每个非参考行归一交换=A/N，有限A >=0且N为同模态/功能/范围/需求/技术质量层实际正完成包数。原始服务产出N Item(s)，归一产出1 Item(s)，不再除字面量1。这里是唯一除N。 | cp_case; A; N | 每参考流交换 | ghg-product-2011 |
| native_pool | all inventory rows except acquisition_case | A=原始直接队列总量+未归属池P×队列驱动D/全部用户驱动T；D汇总N包工作量，T覆盖同地同时全部用户及已赋责闲置/质控/失败/取消。先从P剔除直接赋值；所有项有限非负，T >0且0 <=D <=T。无重叠池时P=0，A=直接总量且不求D/T。分配加剩余守恒，此处不归一。 | cp_case; applicable native protocols; P; D; T | 已归属原始队列A | ghg-product-2011 |
| supplier_native | all inventory rows | 引入供应商清单向量V_R时，记录其真实有限正参考量R、单位及属性、参考流及功能、原生范围、质量状态、技术配置、地域时期版本及覆盖寿命阶段。与有限非负的原始组原生需求q_native匹配；q_native为native_pool已归属原始原生量A，经有记录的兼容单位换算后，原始组清单 = (q_native / R) × V_R。不得默认R=1，不用收费或异功能替代。这是上游向量缩放，不是除服务数N；仅service_normalization把所得原始组清单除以N。所声明范围采用完整生命周期供应清单，或覆盖互斥且合并范围有记录的分阶段清单，移除重复显式阶段和流。同一范围选择native_service原生服务表示（真实服务流、数量及已分配寿命覆盖），或asset_native的expanded_lifetime物理资产表示，两者互斥：每次使用服务数据不再除寿命，服务参考量不得用于物理资产卡。原生服务替换须有自身精确服务交换并移除覆盖资产或资源。R、单位功能质量或阶段覆盖未知时，供应输入保持未解决。 | cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; applicable native protocols; q_native; R; V_R | 原始组供应商清单向量 |  |
| asset_native | xray; ct; mri; ultrasound; petct; workstation; premises | 仅在expanded_lifetime表示下，原始组物理资产量q_asset = 实际资产量Q_asset × 全N单位匹配寿命利用驱动之和 / 有证据全寿命驱动L。Q_asset为真实资产量，与供应商参考量R不同。各数量有限非负，L >0，配置及驱动单位匹配，跨受益者份额 <=1。建筑采用占用面积时间，器械用有证据运行或循环驱动，记录闲置或预留责任及未来利用不确定性。q_asset先作为无重叠资产共享池的直接原生量进入native_pool；归属后，supplier_native按所得A / R缩放匹配的物理资产供应向量，不直接乘资产量，除非R=1已有记录。选择完整生命周期或互不重叠阶段覆盖，不与同范围已按寿命分配的原生服务叠加。本规则仅产出尚未归一的物理q_asset，不是已缩放供应向量；归属、供应向量缩放后，仅service_normalization对各自原始量除N一次。 | cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | 原始组物理资产量及匹配缩放清单 |  |
| lifetime_close | xray; ct; mri; ultrasound; petct; workstation; premises; helium; hfc134a | 逐资产及清单范围台账，每次修订核对全部已入账受益者份额之和 + 明确剩余份额 =1。纳入所有用户时期、闲置或预留容量责任、提前报废或未实现使用责任；未被完成服务取得的份额不可删除。保留原分母、假设、注明日期修订、此前已入账份额及关联调整，不默改历史或重置资产。实际寿命闭账时，仅在按一致有记录方法将剩余归属真实责任受益者或残余账户、无重叠且闭合总数为1后，剩余份额才为零；此前保留剩余份额，不宣称寿命分配完整。寿命估计修订须核对既有入账和未来或剩余责任，不隐性重缩历史。 氦/HFC-134a仅将circuit_native关联资本初充制造组成纳入此寿命账，运行供给及物理释放保留实际有据路径/期间责任。 | cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | 可审计寿命闭账或明确剩余份额 |  |
| circuit_native | helium; hfc134a | 逐实际氦或HFC-134a回路及外部来源未用批次，物理首次耗用供给 = 期初仍未用批次质量 + 外部收货 - 期末仍未用质量 - 互斥未用外退/出口，核对真实首次设备使用、操作损失及未用弃置；未用采购和内部库存转移不作新耗用。现场回收及内部再充不新制造外部供给，外购再生物料用实际来源处理清单。保留完整物理账，制造分配不改circuit_physical。按各匹配资产及声明供给阶段/调试范围另识别真实初充供给制造质量M_init，调试损耗仅在实际有证属于该范围时纳入；运行补充操作弃置量互斥另列。匹配资产生命周期供应包已覆盖的初充阶段不再独立计制造，全部物理装量仍保留。对未覆盖初充阶段，原始队列制造当量需求q_init = 实际M_init × f_asset，f_asset = 实际匹配队列寿命驱动之和 / 同资产有证全寿命驱动L。须L >0，资产配置及驱动单位匹配，各量有限非负，按lifetime_close守恒全部用户时期历史份额及明确剩余份额。初充制造跨这些受益者时期入账一次，含闲置预留提前退役责任，不全部集中首次期间服务，也不再加共享或寿命份额。运行补充及真实操作弃置供给按真实期间全受益者责任归属。供给行上游当量为互斥寿命分配q_init加已归属运行需求，分别标明两组成及物理首次耗用总量。已归属组成作native_pool无重叠池直接量，各实际供应阶段按兼容q_native/R仅缩放一次，R须真实有限正且原生单位功能阶段匹配，最后service_normalization归一一次。初充量/资产寿命/覆盖缺证保持未解，不默认充装量寿命或R。物理库存、安装装量、回收及真实释放均不乘f_asset。 | cp_circuit; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; lifetime_close; M_init; associated asset all-user/period drivers; L; actual operational supply/handling route; physical first-use lineage | 原始队列寿命分配初充制造及实际路径运行供给当量，物理质量另账 |  |
| circuit_physical | helium; helium_air; hfc134a; hfc134a_air | 逐物质及物理边界，总保有质量T = 未用库存U + 现场回收库存H + 已安装装量C。所有质量项须有限非负且边界、物质、时期一致；独立核对释放 = 期初T + 外部散装流入 + 带装量设备流入 - 期末T - 互斥外部流出 - 边界内实际销毁。带装量设备跨边界进入的初始充装只计一次，不再作为同一散装流入。外部流出分别记录互斥的未用退货或出口、散装回收或废物转移、带装量设备出口或移出；外转后销毁属于接收方，不再作为现场销毁扣减。分别保留设备初始装量、新供给及内部回收补充、内部回收移出、直接外部移出和设备进出装量。安装子平衡为期末C = 期初C + 入场设备装量 + 新供给加入 + 回收再充装 - 内部回收 - 直接外部散装移出 - 出场设备装量 - 设备释放 - 设备内实际销毁，各通道互斥。U/H/C之间内部回收再充装在总平衡抵消，不是外部供给或释放。氦及HFC-134a均用实际适用记录，不假定销毁或默认损失。负值或不明残差须调查审查并保持未解决，不截为零、不判不存在，也不从补充量推断释放。经审查物理释放按匹配用户时期归属，原始组总量最后仅归一一次。 | cp_circuit; U; H; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | 经审查原始组物种物理释放，或未解决残差 |  |
| stock_formulation | water; gel; iohexol; gadobutrol; syringe; ethanol; wipe | 逐具体产品原始组耗用 = 归属期初库存 + 外部实际收货 - 期末可用库存 - 对外可用退货或外转；内部退回已在期末库存体现，不再次扣减。也可采用核对发出减退回同一库存的可用量，两种方法不相加。耗用须核对至给药或采集使用、拆封未用损耗、废物和其他有证据去向。体积乘匹配正密度得质量；成分或溶质质量为制剂质量乘有证据质量分数，或体积乘兼容质量体积浓度，分数在0–1内。完整制剂包装与显式容器或包装行不重复。 | cp_material; stock/issue/destination records | 原始组产品耗用及独立成分量 |  |
| activity_native | fdg18; fdg_syringe; f18_water | 活度与配方/载体质量分开。共同时点t的活度=证书活度(t0)×exp(-ln(2)×(t-t0)/有依据的物理半衰期)，时间单位匹配、半衰期为正；不提供默认半衰期。所有同核素期初/外收/持有/转移/释放项独立衰变校正到声明共同时点后核对。供应清单缩放另须匹配供应商实际R的核素/配方及其活度参考时点/生产交付阶段：用批次采购份额回溯至该参考时点，而非把衰变后的给药或处置Bq直接代替生产需求。未用/过期衰变份额仍保留采购生产责任，不因当前活度低而归零。管理中采集内给药是内部转移，追踪实际患者持有、边界内管理排泄物、暂存/处理和释放；不把给药当终端产出后又计其排泄。若组件边界止于给药，声明给父系统的外部转移并排除后续管理。共同时点外部平衡为期初保有+外收=期末边界内保有+离开患者携带+互斥外部回收/处理转移+实际环境释放；每份活度仅一个终端去向。衰变不是环境排放，子体适用时另跟踪，不采用无证处置/零释放。保留物理废物质量与活度伴随记录；对同一完整处理范围只采用一个相容原生参考量。按唯一N归一。 | cp_radionuclide; cp_radionuclide_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; batch/activity/time/half-life/destination originals | 原始队列活度时间/供应量和去向 |  |
| digital_native | processing; network; storage | 计算采用匹配实测核心时，不从采集时间/影像数推断CPU；实际墙钟/GPU需其自身原生流。网络按一个规范边界字节及供应GB惯例、方向/重传计量，不叠加相同数据多端点观察。存储为实际保存字节对时间积分，匹配供应方字节/月惯例及实际保存/删除/未来未观测责任，不默认30天月或零保存。匹配R/质量/容量/覆盖阶段，剔除完整托管/扫描设备已覆盖硬件/电力/网络/存储，仅分配未归属池并归一一次。 | cp_digital; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; actual clock/bytes/retention | 阶段原生队列数量/向量 |  |
| reprocessing_native | water; ethanol; wipe; electricity; wastewater | 实际复用品/探头按生命周期驱动计设备制造当量，按实际清洁/消毒/灭菌批次资源记录水、电、具体配方与废物。共用批次只分配未归属负载，覆盖全批所有受益者/失败周期/剩余；不把整批重复加到每个探头，不从接触患者数假定消毒周期或配方。设备供应已含再处理时移除重叠。 | cp_material; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_utility; cp_waste; actual batch records | 原始队列再处理资源 | cdc-reprocessing |
| waste_native | iohexol_waste; gadobutrol_waste; used_syringe; used_wipe; wastewater | 核对实际扣皮质量/体积、干材料/残液、可用退还、给药/患者保留及受纳票据。分流液不再作为同份混合废水，放射性注射器不再进入非放射行，处理模块排放不重复为现场释放；造影剂/核素患者去向按实际边界和物质记录，不自动把全部给药量视为废水。回收不自动产生替代生产信用。 | cp_waste; cp_material; cp_radionuclide; cp_radionuclide_waste; actual recipients | 原始队列具体废物 | who-healthcare-waste-2024 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | acquisition_case | 核实仅采集接口、实际模态/部位/序列阶段/患者需求/技术质量/终点/全部N，区分临床解释及未完成工作。 | cp_case; un-cpc-2025 |
| quality_native | all inventory rows | 保留原生→仅归属未分配池→实际q/R→唯一归一；设备寿命闭账、冷却双账、核素时间/去向及数字单位均有原始证据。 | cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_circuit; cp_radionuclide; cp_radionuclide_waste; cp_digital |
| quality_gaps | all inventory rows | 实际适用性、身份/属性/单位、组成/污染/受纳和完整阶段分别确认；缺项/未来未知明确，不设通用强度或临床默认。 | actual supplier/site records |

## 9. 验证规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_scope | 核实完整93196仅采集功能；临床分析/解释/报告、完整住院/牙科/治疗及实验室检验排除或明确拆分。技术重建/质控不能成为隐含诊断解释。 | un-cpc-2025 |
| validate_reference | 全部限定符、唯一acquisition_case产出1 Item(s)、正匹配N；序列/曝光/影像/设备小时不任意等价，失败/取消责任未删除。 | ghg-product-2011 |
| validate_conservation | 直接量不再分配共享比例；所有池/残余守恒、实际正R/功能/质量/阶段匹配，完整/拆分及服务/物理寿命互斥，唯一归一；寿命历史/剩余/闭账和冷却供应/物理双账完备。 核验未覆盖氦/HFC-134a初装制造按同关联资本全用户全时期驱动、已入账/剩余份额及寿命闭账分配一次，移除供应包已含阶段，须真实有限正原生R且单位功能阶段匹配。物理外供批次/U/H/C及实际释放不乘寿命份额，运行补充/操作/维护供给按自身有据路径期间归属；充装量寿命覆盖或R缺证不默认或数值链接。 | ghg-product-2011 |
| validate_nuclear | 核素/时间/供应R参考时点/采购份额明确；Bq非质量/剂量/电量，内部给药及外部患者/废物/环境去向互斥，衰变不是释放；MR/超声不自动放射性。 | nibib-nuclear; fda-ultrasound; fda-mri |
| validate_gaps | 每行实际适用及身份/属性/单位、再处理、数字阶段和废物去向须验证；未核实UUID或适用未测量保持缺项，不能声称科学批准、实际清单完整或发布。 | cdc-reprocessing; who-healthcare-waste-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 功能/患者需求/范围/技术质量明确的诊断影像采集前景清单，不含临床分析或解释 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅匹配采集功能和阶段/质量的服务/组件，父系统剔除已覆盖资源 |
| excluded_use | 通用检查代理、影像数/设备小时等价、隐含诊断报告、治疗代理、无证剂量/强度/释放或重复生命周期阶段 |
| required_metadata | 全部限定符、患者/模态/采集阶段/质量/交付记录，供应R/阶段、核素时间/去向、数字保存及寿命/冷却账 |
| required_quality_disclosure | 实测/缺失/未来责任、UUID属性单位状态、共享分配、寿命修订/剩余、核素/废物去向及不确定性 |
| update_trigger | 功能/模态/患者需求/范围/技术质量、设备配置、冷却/示踪剂、数字保存或处理责任实质变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508;9311/93122/93123/93195/93196. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅分类范围/相邻边界；参考量/方程是作者方法 |
| fda-imaging | official_guidance | FDA Medical X-ray Imaging, Description. https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging (retrieved 2026-12-09 via retained official snapshot) | 投影/CT/透视和技术重建背景，无通用剂量/强度 |
| fda-ultrasound | official_guidance | FDA Ultrasound Imaging, Description/Uses/Benefits-Risks. https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging (retrieved 2026-12-09) | 声学/凝胶/技术质量背景，不含具体凝胶身份/用量 |
| fda-mri | official_guidance | FDA MRI (Magnetic Resonance Imaging), main description. https://www.fda.gov/radiation-emitting-products/medical-imaging/mri-magnetic-resonance-imaging (retrieved 2026-12-09) | 磁场/射频/有条件造影背景；不验证钆布醇、不采用时长范围 |
| nibib-nuclear | official_guidance | NIH NIBIB Nuclear Medicine (reviewed September 2025), What is nuclear medicine/tracers/SPECT/PET/scans/therapy. https://www.nibib.nih.gov/science-education/science-topics/nuclear-medicine (retrieved 2026-12-09) | 诊断示踪剂/PET/SPECT/混合技术及治疗区分，无通用配方/活度/半衰期 |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务/共享归属原则，仅GHG；原生/供应/寿命/冷却/数字/活度公式为作者方法，非全影响系数 |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | 实际兼容清洁及风险分类，不是通用探头药剂/周期/浓度 |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 实际污染/受纳处理背景，无废物比例或核素释放系数 |
