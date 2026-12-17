---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-health-care-services-other-than-by-hospitals
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 医院以外的住宿医疗服务

## 1. 范围与适用性

本PCR覆盖无位于场所内医生监督的完整组合住宿与医疗服务类别，不限某疾病、年龄、机构名称、供应方、品牌、设备或国家机构类型。须核实实际住宿、医疗功能、居民需求、交付质量及监督安排。住宿名称或孤立任务不能确立这个组合产品。[un-cpc-2025]

区分医生指导下医院住院住宿医疗（9311）、老人/残障青年/残障成人普通全天候个人住宿照护（93221–93223）及专列精神健康/物质滥用/其他社会住宿服务（93301–93304）。日常协助服药本身不把个人/社会住宿照护改归本组合医疗产品。纯住宿及没有组合住宿医疗功能的门诊/来访医疗咨询为独立服务。按实际混合功能及接口分类，不把所有有诊断的居民归入93210。[un-cpc-2025]

采集医生实际所在位置、实际监督/指导责任及时间、非医生从业者范围、处方/转诊、来访/远程接触及供应方责任。UN没有规定来访频率、远程医疗或待召阈值，不得虚构；仅远程/来访医生标签既不能确立也不能否定此类别。现场医生监督、混合安排或责任不清须有记录的分类复核，不能悄然切割时间以制造适用性或把整个住院改作93210。

实际医疗功能可包括居民有据护理/监测、病情管理、药物或伤口/设备支撑及供应者范围内适当连续/恢复需要。住宿支撑可含个人协助、膳食、清洁、洗涤及辅助具。须声明实际组合及质量，既不是必需临床包，也不保证健康结果。NHS照护机构描述只支持不同个人/护理需求及日常支撑示例，不是全球CPC等价、最低人员数、年龄限制或英国权益规则。[nhs-carehomes]

按实际居民医疗/功能需求、协助/依赖程度、医疗任务/可用性/监测、住宿支撑范围、交付安全/质量、饮食/喂养路径、实际隔离/再处理、设备/辅助具所有权及时期分层。医疗/支撑功能或质量变化另立层，组合汇总须显式权重和分层结果。居民小时、入住、已占床、可用/空置/保留床、人员小时、临床任务数、夜数及日历收费日不是等价产出。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-health-care-services-other-than-by-hospitals |
| classification_refs | CPC 3.0 93210; exact |
| covered_products | 不同实际居民/供应方/路径无现场医生监督的完整组合住宿医疗服务 |
| excluded_products | 医生指导医院住院、普通个人/社会住宿照护本身、单独纯住宿或门诊、单独设备销售及重复父系统/组件服务 |
| representative_product | 医疗/支撑需求、组合功能、质量及监督范围固定的一名居民实际一小时 |
| production_route | 核实组合功能/监督→居民时间与照护支撑交付→实际住宿/医疗任务/饮食/清洁/洗涤/辅助具使用→记录服务区间及去向 |
| market_state | 实际交付的规定组合住宿医疗，不是预约、仅已占床数或任意人员/任务小时 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供组合住宿及规定医疗/支撑服务且无位于场所内医生监督 |
| How much | 同需求/功能/质量层一名居民的规定服务实际一小时 |
| How well | 实际医疗/协助需要、从业范围、交付可用性/任务/监测、住宿/饮食/支撑及质量证据 |
| How long or cycle | 实际适用起止与变化/转移/部分区间，含声明连续可用性及支撑，不假定完整收费日 |
| reference_flow_link | `resident_hour` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 规定的一名居民住宿医疗服务 |
| 参考流属性 | 时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` |
| 参考单位组 | 时间单位 `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| 参考单位 | h |
| 必需限定信息 | 组合住宿/医疗功能; 现场医生位置/监督证据及模糊分类复核; 实际居民健康/功能/协助需求; 医疗任务/可用性/监测及从业范围; 住宿/个人支撑/饮食/喂养/质量; 实际居民起止/在场/离场/转移/部分区间; 人员/任务/占用/保留/空置账; 辅助具所有权; 地域/时期; 供应R/阶段; 寿命/分配/剩余责任 |

所有限定符须在元数据声明。技术时长属性仅在一名居民及其功能/质量固定后计量服务时间，不是住宿服务产品身份，参考产品UUID保持未解决。物理一天等于24 h仅为单位换算，不规定照护日，也不把收费日、人员班次或可用床转换为等效居民照护。使用实际经过时间戳，含时钟/时区变化。[ghg-product-2011]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| resident_time | reference product | 时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` | h | cp_resident验证实际交付匹配居民服务时长总H >0，原始产出H h归一为1 h，不再除字面量1。 |
| native_separation | resident_hour | 实际居民时长 | h | 适用居民时间区别入住/床位/人员/任务/日历数；睡眠区间可交付声明连续照护可用性，不要求每小时一次临床任务。临时离场/保留容量不自动成为占用居民产出。 |
| native_units | all inventory rows | 实际量纲 | 声明行单位 | 匹配实际正单件质量/密度/浓度、干湿床单/食品/废物和热品质；匹配交流边界kWh仅以3.6转换为MJ一次。不设每居民小时通用膳食、人员时或洗涤kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际居民区间从组合住宿医疗需求及已核监督接口开始；居民/既有辅助具不是每区间新制造 |
| starting_condition_role | foreground_start |
| product_classification_scope | 完整93210组合产品，无现场医生监督，按实际功能与事实分类 |
| recursive_input_rule | 精确范围外购医疗/支撑模块仅替换已覆盖原生资源一次，不产生第二个完整住宿/住院产出 |
| upstream_dataset_requirement | 实际临床/支撑材料、食物、公用工程、复用床单/辅助具/设备/用房生命周期、实际洗涤/冷却及废物处理 |
| disclosure | 居民需求/功能/质量/监督、实际经过占用/离场/保留、支撑/任务/人员范围、来源库存、供应阶段、全寿命及未分配/剩余责任 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_function | 纳入实际组合住宿医疗/支撑功能及声明可用性，不只一项护理任务或客房。医院/普通个人/社会照护/门诊接口按实际责任区分，监督不清保留复核。 | un-cpc-2025; nhs-carehomes |
| boundary_support | 纳入实际饮食/喂养、洗浴/如厕/个人协助、清洁、洗涤、协调/医疗用品和相关辅助具/建筑/公用工程。下文未表示的实际临床配方、氧及其他气体、肠内营养、防护/锐器、燃料/运输/数字服务及排放须各自具体增补，不设通用配方或默认人员/剂量。 | nhs-carehomes; cdc-reprocessing; cdc-environment |
| boundary_interval | 入住/离场准备、周转/清洁、共享/待机/保留及已耗失败支撑按有据责任纳入，适用产出按实际居民功能/时间。转院/离场不自动产生本处同时完整产出，保留留床/空置容量资源责任。 | ghg-product-2011 |
| boundary_supply | 同范围完整外购洗涤/餐食/热/医疗模块与自营展开资源互斥。区分食物/床单、复用设备、未用库存、内部退回/复用及实际报废，不使既有资产自动免费或每次洗涤/居民重新制造。 | ghg-product-2011; cdc-environment |
| boundary_destinations | 跟踪实际配方/体内保留/排泄、食物残余、污染材料及受纳方。废物/下水道转移不是现场环境释放，不设默认感染性、回收信用或医院废物比例。 | who-healthcare-waste-2024 |

## 6. 过程清单结构

这些有条件具体原子候选是最小有用清单示例，不是完整药品/菜单或规定住宿照护包。须确认每个实际产品/功能/组成/配置及供应身份；UN/NHS/CDC/WHO背景不验证候选数据集身份或通用数量。所有其他实际具体药物/气体/喂养产品/设备、食物原料/包装、自营洗涤/清洁资源、燃料/制冷剂/运输/数字阶段、物种释放及废物须增补。物理证实不存在路径为不适用，适用未计量资源保持缺项。不以示例米饭菜单、轮椅或制冷剂代替异质实际功能。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| care | 规定组合住宿医疗 | required | 实际功能及各行条件 | foreground_production | 每参考流 |
| food | 实际居民备餐 | conditional | 实际原料路径，非通用膳食 | foreground_production | 每参考流 |
| laundry | 实际外购床单洗涤 | conditional | 仅完整供应棉床单路径 | foreground_production | 每参考流 |
| assets | 实际复用照护支撑资产 | conditional | 实际所有权/配置和寿命表示 | foreground_production | 每参考流 |
| cooling | 实际物质特定冷却回路 | conditional | 仅实际HFC-134a设备 | foreground_production | 每参考流 |
| waste | 实际具体废物交接 | conditional | 实际材料/污染及受纳方 | foreground_production | 每参考流 |

### 过程：规定组合住宿医疗（`care`）

#### 输入

##### 产品流

###### 电力，交流电（`electricity`）

仅实际居民医疗/支撑设备、房间、烹饪、清洁及归属共享/待机使用点交流电；实测kWh只转换一次，移除供应已覆盖阶段，不推断电压、供应方或组合。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utility`

###### 区域供热（`heat`）

仅实际外部交付且在供应接口计量的热量，实际温度/质量和R须匹配。现场锅炉/加热运行改用具体燃料/公用工程/资产及逐物种释放，不再加完整外购热模块。

- 选定流：区域供热
- 流属性/单位：能量 / MJ
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utility`

###### 住宿医疗使用的自来水（`water`）

实际个人照护、清洁、备餐及自营公用工程供水；循环不是新供应。其他医疗/饮用/纯化水质须具体实际身份。

- 选定流：住宿医疗使用的自来水
- 流属性/单位：体积 / m3
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 乙醇手消毒溶液（`handrub`）

仅实际手卫生配方及浓度，不是通用居民剂量，也不替代所有表面/设备清洁剂。

- 选定流：乙醇手消毒溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 次氯酸钠表面消毒溶液（`surface_disinfectant`）

仅声明表面实际兼容配方；记录浓度、稀释液与采购产品基准及去向。不要求所有设备或机构使用该物质。

- 选定流：次氯酸钠表面消毒溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 无菌棉纱布敷料（`gauze`）

仅规定医疗任务实际棉敷料；配方/包装/无菌范围由实际记录确认，不要求每位居民或每次伤口照护使用。

- 选定流：无菌棉纱布敷料
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 氯化钠冲洗溶液（`saline`）

有条件的实际冲洗配方/浓度和任务，不假定静脉给药或通用浓度；整液、盐成分、容器和未用残余分开。

- 选定流：氯化钠冲洗溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 丁腈检查手套（`glove`）

仅实际丁腈手套设计/尺寸/污染路径；双、单只及盒不能默换。其他防护用品须实际增补。

- 选定流：丁腈检查手套
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 纤维素-聚丙烯酸盐失禁护理垫（`pad`）

一个实际规定复合护理垫产品；记录尺寸、干组成/单件质量及使用/退回/废物，不是全部失禁用品类别或必需照护包。

- 选定流：纤维素-聚丙烯酸盐失禁护理垫
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

#### 输出

##### 产品流

###### 规定的一名居民住宿医疗服务（`resident_hour`）

一名需求/质量/功能匹配居民实际交付组合住宿医疗的一小时实际经过时间，且无位于场所内医生监督。原始队列产出H h，归一产出1 h；人员/任务/床位小时不是此产出。

- 选定流：规定的一名居民住宿医疗服务
- 流属性/单位：时间 / 持续时间 / h
- 数量规则：1 h
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_resident`

### 过程：实际居民备餐（`food`）

#### 输入

##### 产品流

###### 精米（`rice`）

仅有证居民菜单实际干精米原料；生/熟质量及烹饪水不同。其他膳食/原料/肠内营养须实际独立行。

- 选定流：精米
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_food`

###### 鲜胡萝卜（`carrot`）

仅实际收取鲜胡萝卜原料；核对可食部分、备餐残余及与人员/访客共享食物，不设通用菜单。

- 选定流：鲜胡萝卜
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_food`

###### 葵花籽油（`oil`）

仅实际具体食用油，记录库存耗用和包装范围；不代理全部油脂/食物，不叠加完整外购餐已覆盖原料。

- 选定流：葵花籽油
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_food`

### 过程：实际外购床单洗涤（`laundry`）

#### 输入

##### 产品流

###### 棉床单洗涤服务（`laundry_service`）

仅声明棉床单功能、卫生质量和干污输入参考的完整外购洗涤服务，匹配实际R/阶段/运输；不重加已覆盖洗涤/干燥公用工程、化学品或机器。实际现场运行须以其具体资源替换此服务。

- 选定流：棉床单洗涤服务
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_laundry`

### 过程：实际复用照护支撑资产（`assets`）

#### 输入

##### 产品流

###### 可重复使用棉床单（`sheet`）

实际棉床单配置/使用周期、干质量、修补/丢失/报废及全寿命驱动；洗涤返还为复用，不是新制造。须实际供应R及互斥的原生服务或寿命展开阶段。

- 选定流：可重复使用棉床单
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 电动可调照护床（`bed`）

仅实际照护床配置及已覆盖组件，不按每个居民区间计整张新床；实际运行能耗独立，供应已覆盖除外。须实际供应R及互斥的原生服务或寿命展开阶段。

- 选定流：电动可调照护床
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 手动轮椅（`wheelchair`）

仅实际手动轮椅使用/供应与所有权：机构复用/借用资产区别于新转移用户产品及居民既有辅助具。须实际供应R及互斥的原生服务或寿命展开阶段。

- 选定流：手动轮椅
- 流属性/单位：物品数量 / Item(s)
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 住宿医疗用房（`premises`）

实际房间/共享支撑面积、改造及全寿命面积时间账，保留占用、保留和空置容量责任。须实际供应R及互斥的原生服务或寿命展开阶段。

- 选定流：住宿医疗用房
- 流属性/单位：面积 / m2
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

### 过程：实际物质特定冷却回路（`cooling`）

#### 输入

##### 产品流

###### HFC-134a制冷剂（`hfc134a`）

仅实际HFC-134a回路适用，完整保留外部批次及储存安装物理账。按circuit_native将未覆盖初充制造作为匹配资产全寿命分配组成，移除资产包已含阶段；实际运行补充损失与物理释放按真实期间责任，不将物理排放乘寿命份额。内部回收再充不重新制造供给，未用采购仍为未来耗用。

- 选定流：HFC-134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

#### 输出

##### 基本流

###### 排入空气的HFC-134a（`hfc134a_air`）

仅经复核实际HFC-134a物理释放；未用库存、现场回收库存和安装装量与互斥设备/外移及实际内部销毁核对。补充量不是排放。

- 选定流：排入空气的HFC-134a
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_circuit`

### 过程：实际具体废物交接（`waste`）

#### 输出

##### 废物流

###### 弃置熟米饭（`rice_waste`）

实际弃置米饭及含水状态、受纳方，不代理全部食物废物或采购干米固定比例。

- 选定流：弃置熟米饭
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 胡萝卜备餐残余（`carrot_residue`）

实际备餐残余及污染/受纳，区别保留可食胡萝卜及其他食物组分。

- 选定流：胡萝卜备餐残余
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 使用后的棉纱布敷料（`used_gauze`）

实际棉敷料及体液/化学污染；感染性分类/去向须证据，不把全部机构废物自动视为感染性。

- 选定流：使用后的棉纱布敷料
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 使用后的丁腈检查手套（`used_glove`）

实际丁腈材料/污染及受纳，其他防护流分开，不从照护小时猜测手套质量。

- 选定流：使用后的丁腈检查手套
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 使用后的纤维素-聚丙烯酸盐失禁护理垫（`used_pad`）

一个实际规定护理垫流及有据附着排泄物/液体质量和受纳；区分干产品与湿废物质量，同份排泄物不再入废水。

- 选定流：使用后的纤维素-聚丙烯酸盐失禁护理垫
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 送处理的未用氯化钠冲洗溶液（`saline_waste`）

实际分流未用溶液、浓度/容器及受纳；已用居民体内/清洁去向独立保留，不把同份液体重复作混合废水。

- 选定流：送处理的未用氯化钠冲洗溶液
- 流属性/单位：质量 / kg
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 送处理的住宿医疗废水（`wastewater`）

实际归属卫生/清洁/自营厨房或洗涤废水及组成/污染和去向；分流液及供应已覆盖洗涤不重复，处理转移不是现场环境释放。

- 选定流：送处理的住宿医疗废水
- 流属性/单位：体积 / m3
- 数量规则：从匹配居民区间原始记录产生原生队列总量，仅归属未分配池；按实际供应q/R缩放，最后仅按正H归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

## 7. 分配与联产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_direct | 居民/任务直接资源先赋责；只将未分配房间、公区、人员支撑、厨房/洗涤/公用工程池按实际因果负荷、占用面积时间或适当支撑驱动分配。全部居民、人员/访客、其他层、闲置/保留/周转/失败责任及剩余份额守恒。直接已归属量不再乘居民小时比例。 | ghg-product-2011 |
| allocation_capacity | 空置/留床不是已占居民产出；基荷和保留容量资源按支持的实际责任分给受益者/单列剩余账户并披露敏感性，不自动以零占用除法、所有可用床或收费入住数制造产出。质量/医疗范围不同时不以相同小时强制等分。 | ghg-product-2011 |
| allocation_lifetime | 制造当量不同于采购、期初在用存量或当前报废。资产全寿命跨用户/时期/闲置/预留/提前退役责任、历史修订及剩余份额守恒，闭账为1。原生已按寿命分摊服务与展开物理寿命、完整生命周期与拆分阶段按同范围互斥。 | ghg-product-2011 |
| allocation_scope | 外购洗涤、餐食、热和精确医疗模块按实际覆盖替换自营资源；借用/既有辅助具不同于新用户产品。内部洗回/回收再充不产生新供应或自动替代信用。 | ghg-product-2011; cdc-environment |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_resident | care | resident_hour | 居民功能/监督/时间账 | 匿名居民；住宿医疗组合功能/需求/协助/质量/监测；医生位置/监督责任及模糊分类复核；全部到离/医院转移/留床/空置/部分区间；实际经过时间/时区；可用性/任务交付及H；其他居民层 | 逐居民核实实际适用且交付功能/质量区间，按真实起止计算经过小时；服务对象和功能固定后才能求和。已占床数、预约/收费日、留床和人员/任务时不替代输出。 | h; Item(s); 实际任务单位 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_personnel | care | shared support drivers | 人员/临床任务/可用性伴随账 | 实际从业资格/职责；直接任务/共享支撑/交班/待机；人员时、居民接触时及同时多居民服务；所有受益者及未分配资源池；医生实际位置/监督 | 用真实人员/任务和质量记录证明功能及适用资源归属，不把人员时直接变成居民时，不为每小时推断任务或默认人员比。已直接资源从共享池剔除。 | 人员h; 接触min; 实际任务数 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_utility | care | electricity; heat | 场所/设备/热供应计量账 | 原始交流kWh/热MJ及温度品质；厨房/清洁/设备/房间/待机负荷；占用/空置/保留；直接/共享驱动；自营/完整供应选择；实际R/覆盖 | 实测边界和负荷状态，区分外购热和现场燃料/公用工程及逐物种排放；无铭牌或床日默认值；完整模块已含公用工程不再加入。 | kWh; MJ; 实际热品质 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_material | care | water; handrub; surface_disinfectant; gauze; saline; glove; pad | 具体产品/库存/临床和清洁账 | 实际配方/浓度/尺寸/组成；质量/体积/数量/单件质量/密度；期初/外收/期末未用库存/互斥外部退还或领退；居民任务/给用/残余/体内持有/废物；稀释水/容器/包装；实际R/阶段 | 核对耗用而非采购；具体药剂/设备/临床任务证据。完整配方与活性成分不重复，内部退回若已在期末库存不再次减去。清洁/再处理采用实际兼容工艺。 | kg; m3; Item(s) | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_food | food | rice; carrot; oil | 实际膳食/原料与去向账 | 居民膳食/质地/喂养功能质量；实际菜单/配方/原料状态；未用库存/采购/领退；原料/食用/备餐残余/未用弃置；烹饪水/蒸发/油残余；人员访客共享；自营/完整外购范围；R | 逐原料核对生干/熟湿状态及实际食用/损失去向；份/千卡/收费餐不自动换原料kg或等效医疗营养。自营和完整供餐互斥，其他实际食品/肠内营养逐项增补。 | kg; m3; 实际餐份/配方 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_laundry | laundry | laundry_service | 棉床单洗涤批次/供应账 | 实际床单组成/卫生质量；归属实际干污输入质量/湿干水分皮重证据；清洁/污物流；重洗/失败/内部返回；全部居民和其他受益者；外购/现场；实际R/阶段/运输/租赁床单覆盖 | 按真实供应干污基准计量，不以湿称或居民时猜干kg。完整外购洗涤去除同范围水/热/电/化学/机器/运输；现场改用其实际原子资源，内返不新制造。 | 干污kg; Item(s); 实际周期 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_circuit | cooling | hfc134a; hfc134a_air | 单物质未用批次及U/H/C账 | 实际物质/设备/时期；外供未用批次谱系及期初/收货/期末/互斥外退；首次设备用/操作损失/未用处置；未用U/现场回收H/安装C；初装/回收再充；设备进出充装、互斥外部散装进出/实际内部销毁；残差复核；实际R/阶段/初装覆盖 按资产阶段分开初充供给制造组成，含实际调试边界及另证调试损耗；资产包重叠/未覆盖供给阶段质量；匹配资产全寿命驱动L、全用户时期、已入账剩余份额和注明日期修订；实际期间运行补充操作弃置另列； | 分别核对外供首次耗用及储存加安装物理释放，内部回收再充不是新供给；设备充装/外移/销毁通道互斥，不从补充量推断排放，其他制冷物质须独立实际账。 对每种物质按circuit_native/lifetime_close同资产寿命账分配未覆盖初充制造需求，不全部归首次耗用；完整首次耗用及U/H/C物理账不乘寿命份额，运行供给及实际排放保留期间归属。 仅service_normalization将所得原始制造/运行量按实际正居民服务时长H归一一次。 | kg | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_waste | waste | rice_waste; carrot_residue; used_gauze; used_glove; used_pad; saline_waste; wastewater | 具体废物/受纳账 | 实际扣皮干湿质量/体积；材料/体液/化学/排泄污染；原料/产品领用与可用返还/体内持有/分流；受纳/运输/处理；实际R/阶段；资产物理报废 | 核对各实际分流，保留护理垫含液与干品差异，不重复同份排泄/残液入废水；外部处理不是现场释放，感染性/回收/处理须证据，不用医院比例。 | kg; m3 | 每居民区间/任务/批次/交接/表计周期 | 完整匹配居民时间队列及归属支持期 | 实际居民/机构/设备和供应责任边界 | 每参考流 | 原始照护/监督/测量/组成/质量记录、完整分母和守恒证据 |
| cp_supplier | care | 本过程有供应商数据的交换 care | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 care 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_food | food | 本过程有供应商数据的交换 food | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 food 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_laundry | laundry | 本过程有供应商数据的交换 laundry | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 laundry 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_assets | assets | 本过程有供应商数据的交换 assets | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_cooling | cooling | 本过程有供应商数据的交换 cooling | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 cooling 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_waste | waste | 本过程有供应商数据的交换 waste | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_asset_care | care | 资产使用与共享寿命分配依据 care | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 care 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_food | food | 资产使用与共享寿命分配依据 food | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 food 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_laundry | laundry | 资产使用与共享寿命分配依据 laundry | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 laundry 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset | assets | sheet; bed; wheelchair; premises | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_cooling | cooling | 资产使用与共享寿命分配依据 cooling | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 cooling 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_waste | waste | 资产使用与共享寿命分配依据 waste | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；实际全部匹配居民区间寿命驱动及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 初始HFC-134a充装组件链接其确切资产配置及供给阶段覆盖，实际初充供给质量和同资产全寿命驱动/历史已入账/剩余份额，运行补充另列； | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |

### 计算规则

以下为作者操作方法，不是临床配方/人员数量或文献强度默认值。每个非resident_hour行先产生匹配居民时间队列的原生原始总量；冷却供给由circuit_native分开资本寿命初充制造当量与实际路径运行需求，物理首次耗用及U/H/C保持独立且不乘寿命份额。native_pool仅归属未分配池，supplier_native按实际正R缩放已归属A，service_normalization独立把A和原始供应清单各除实际正H一次。已逐小时外部值须恢复匹配队列原始总量或独立H=1，不能再次除整个H。仅保留供应关联或展开其已覆盖清单，不重复。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| resident_native | resident_hour | H=同功能/需求/医疗支持/质量和监督层全部适用居民区间实际经过小时之和。逐居民记录起止/变层/离场/医院转移及交付证据，防止重叠区间/同时重复完整服务。可交付连续可用性的睡眠区间有实际功能支撑仍计，不从任务数反推。留床/空置、转出后仅保留责任与实际交付服务分开，不自动计入H；H >0才能归一。实际24小时同范围可按单位换算d，不把收费/日历日或部分日当完整照护日。 | cp_resident; actual timestamps/delivery/strata | 原始服务H h |  |
| service_normalization | all inventory rows | 每个非参考行归一交换=A/H，有限非负A与同层实际服务时长H >0。原始参考产出H h归一为1 h，不再除字面量1。此处唯一按H归一，不再按居民数、床数、人员时或日数除第二次。 | cp_resident; A; H | 每参考流交换 | ghg-product-2011 |
| native_pool | all inventory rows except resident_hour | A=原始直接队列总量+未分配共享池P×队列驱动D/全部受益者驱动T；所有项有限非负，T >0，0 <=D <=T。先从P剔除直接已赋责量。D为匹配居民时间队列实际适当驱动，T含所有用户/其他层及已赋责闲置/保留/周转/失败/取消；分配加剩余守恒。没有重叠池则P=0、A=直接量且不求D/T。不可从同小时假定同医疗负荷，此处不归一。 | cp_resident; cp_personnel; applicable native protocols; P; D; T | 已归属原始队列A | ghg-product-2011 |
| supplier_native | all inventory rows | 引入供应商清单向量V_R时，记录其真实有限正参考量R、单位及属性、参考流及功能、原生范围、质量状态、技术配置、地域时期版本及覆盖寿命阶段。与有限非负的原始组原生需求q_native匹配；q_native为native_pool已归属原始原生量A，经有记录的兼容单位换算后，原始组清单 = (q_native / R) × V_R。不得默认R=1，不用收费或异功能替代。这是上游向量缩放，不是除居民服务时长H；仅service_normalization把所得原始组清单除以H。所声明范围采用完整生命周期供应清单，或覆盖互斥且合并范围有记录的分阶段清单，移除重复显式阶段和流。同一范围选择native_service原生服务表示（真实服务流、数量及已分配寿命覆盖），或asset_native的expanded_lifetime物理资产表示，两者互斥：每次使用服务数据不再除寿命，服务参考量不得用于物理资产卡。原生服务替换须有自身精确服务交换并移除覆盖资产或资源。R、单位功能质量或阶段覆盖未知时，供应输入保持未解决。 | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; applicable native protocols; q_native; R; V_R | 原始组供应商清单向量 |  |
| asset_native | sheet; bed; wheelchair; premises | 仅在expanded_lifetime表示下，原始组物理资产量q_asset = 实际资产量Q_asset × 实际全部匹配居民区间寿命利用驱动之和 / 有证据全寿命驱动L。Q_asset为真实资产量，与供应商参考量R不同。各数量有限非负，L >0，配置及驱动单位匹配，跨受益者份额 <=1。建筑采用占用面积时间，器械用有证据运行或循环驱动，记录闲置或预留责任及未来利用不确定性。q_asset先作为无重叠资产共享池的直接原生量进入native_pool；归属后，supplier_native按所得A / R缩放匹配的物理资产供应向量，不直接乘资产量，除非R=1已有记录。选择完整生命周期或互不重叠阶段覆盖，不与同范围已按寿命分配的原生服务叠加。本规则仅产出尚未归一的物理q_asset，不是已缩放供应向量；归属、供应向量缩放后，仅service_normalization对各自原始量除H一次。 | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | 原始组物理资产量及匹配缩放清单 |  |
| lifetime_close | sheet; bed; wheelchair; premises; hfc134a | 逐资产及清单范围台账，每次修订核对全部已入账受益者份额之和 + 明确剩余份额 =1。纳入所有用户时期、闲置或预留容量责任、提前报废或未实现使用责任；未被完成服务取得的份额不可删除。保留原分母、假设、注明日期修订、此前已入账份额及关联调整，不默改历史或重置资产。实际寿命闭账时，仅在按一致有记录方法将剩余归属真实责任受益者或残余账户、无重叠且闭合总数为1后，剩余份额才为零；此前保留剩余份额，不宣称寿命分配完整。寿命估计修订须核对既有入账和未来或剩余责任，不隐性重缩历史。 HFC-134a仅将circuit_native关联资本初充制造组成纳入此寿命账，运行供给及物理释放保留实际有据路径/期间责任。 | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | 可审计寿命闭账或明确剩余份额 |  |
| circuit_native | hfc134a | 逐实际HFC-134a回路及外部来源未用批次，物理首次耗用供给 = 期初仍未用批次质量 + 外部收货 - 期末仍未用质量 - 互斥未用外退/出口，核对真实首次设备使用、操作损失及未用弃置；未用采购和内部库存转移不作新耗用。现场回收及内部再充不新制造外部供给，外购再生物料用实际来源处理清单。保留完整物理账，制造分配不改circuit_physical。按各匹配资产及声明供给阶段/调试范围另识别真实初充供给制造质量M_init，调试损耗仅在实际有证属于该范围时纳入；运行补充操作弃置量互斥另列。匹配资产生命周期供应包已覆盖的初充阶段不再独立计制造，全部物理装量仍保留。对未覆盖初充阶段，原始队列制造当量需求q_init = 实际M_init × f_asset，f_asset = 实际匹配队列寿命驱动之和 / 同资产有证全寿命驱动L。须L >0，资产配置及驱动单位匹配，各量有限非负，按lifetime_close守恒全部用户时期历史份额及明确剩余份额。初充制造跨这些受益者时期入账一次，含闲置预留提前退役责任，不全部集中首次期间服务，也不再加共享或寿命份额。运行补充及真实操作弃置供给按真实期间全受益者责任归属。供给行上游当量为互斥寿命分配q_init加已归属运行需求，分别标明两组成及物理首次耗用总量。已归属组成作native_pool无重叠池直接量，各实际供应阶段按兼容q_native/R仅缩放一次，R须真实有限正且原生单位功能阶段匹配；仅service_normalization将各自原始量/向量按实际正居民服务时长H归一一次。初充量/资产寿命/覆盖缺证保持未解，不默认充装量寿命或R。物理库存、安装装量、回收及真实释放均不乘f_asset。 | cp_circuit; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; lifetime_close; M_init; associated capital all-user/all-period and matched resident-interval drivers; L; actual operating supply/handling route; physical first-use lineage | 原始居民时间队列寿命分配初充制造及实际路径运行供给当量，物理质量另账 |  |
| circuit_physical | hfc134a; hfc134a_air | 逐物质及物理边界，总保有质量T = 未用库存U + 现场回收库存H + 已安装装量C。所有质量项须有限非负且边界、物质、时期一致；独立核对释放 = 期初T + 外部散装流入 + 带装量设备流入 - 期末T - 互斥外部流出 - 边界内实际销毁。带装量设备跨边界进入的初始充装只计一次，不再作为同一散装流入。外部流出分别记录互斥的未用退货或出口、散装回收或废物转移、带装量设备出口或移出；外转后销毁属于接收方，不再作为现场销毁扣减。分别保留设备初始装量、新供给及内部回收补充、内部回收移出、直接外部移出和设备进出装量。安装子平衡为期末C = 期初C + 入场设备装量 + 新供给加入 + 回收再充装 - 内部回收 - 直接外部散装移出 - 出场设备装量 - 设备释放 - 设备内实际销毁，各通道互斥。U/H/C之间内部回收再充装在总平衡抵消，不是外部供给或释放。HFC-134a用实际适用记录，不假定销毁或默认损失。负值或不明残差须调查审查并保持未解决，不截为零、不判不存在，也不从补充量推断释放。经审查物理释放按匹配用户时期归属，原始组总量最后仅归一一次。 | cp_circuit; U; H; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | 经审查原始组物种物理释放，或未解决残差 |  |
| stock_formulation | water; handrub; surface_disinfectant; gauze; saline; glove; pad; rice; carrot; oil | 逐具体产品原始组耗用 = 归属期初库存 + 外部实际收货 - 期末可用库存 - 对外可用退货或外转；内部退回已在期末库存体现，不再次扣减。也可采用核对发出减退回同一库存的可用量，两种方法不相加。耗用须核对至居民临床/支撑或饮食使用、拆封未用损耗、废物和其他有证据去向。体积乘匹配正密度得质量；成分或溶质质量为制剂质量乘有证据质量分数，或体积乘兼容质量体积浓度，分数在0–1内。完整制剂包装与显式容器或包装行不重复。 | cp_material; stock/issue/destination records | 原始组产品耗用及独立成分量 |  |
| food_native | rice; carrot; oil; rice_waste; carrot_residue | 逐实际原料用库存或领退法求原始队列耗用，区分干/生/熟湿及真实配方、烹饪吸水/蒸发/油残留和去向；核对供应原料、居民/人员/访客食用、未用/备餐残余、期末/退回，不以熟米饭质量直接代干米。只归属尚未分配厨房/损失池，实际饮食/喂养质量及全部受益者匹配。完整供餐须其自身具体功能、原生份/质量/品质、实际R及范围，并剔除已覆盖原料、烹饪、公用工程/包装/运输，不把所有饮食当示例米饭配方。 | cp_food; cp_material; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste | 原始队列具体膳食/去向量 |  |
| laundry_native | laundry_service; sheet | 洗涤原始队列量为实际归属干污棉床单输入kg，须匹配实际供应R、卫生质量/阶段，湿称须实测皮重/水分/干湿桥接；不以居民时或新购床单量推算。共享洗涤只分配未归属批次，含全用户、重洗/失败及剩余；内部回洗不新制造。外购完整洗涤去除已含能源/水/药剂/机器/运输；现场运行须具体原子输入/废物及机器寿命；若洗涤服务含租赁床单生命周期则移除重复sheet制造范围。sheet使用实际寿命账且与当前洗涤物理kg不同。 | cp_laundry; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; actual load/batch/dry mass | 原始队列洗涤量及互斥阶段 | cdc-environment |
| reprocessing_native | water; handrub; surface_disinfectant; electricity; wastewater | 临床设备、辅助具、房间及表面清洁/消毒/再处理按实际兼容工艺和负载记录具体水/电/配方/废物。实际共有批次覆盖全部受益者及失败/剩余，仅分配未归属池，不将整批重复加每个居民，不从居民小时猜配方/周期/温度。高风险设备须其自身实际路径，无通用居住照护参数。 | cp_material; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_utility; cp_waste | 原始队列实际清洁/再处理资源 | cdc-reprocessing; cdc-environment |
| waste_native | rice_waste; carrot_residue; used_gauze; used_glove; used_pad; saline_waste; wastewater | 逐实际物质核对干品/湿废物、附着液/排泄、未用可用退回、体内保留及受纳票据。护理垫含液与同份污水互斥，分流氯化钠液不再为混合废水，食品备餐残余与已食/库存分开。受纳运输/处理按实际匹配R与阶段，不能把下游处理排放再当现场释放或自动设回收信用；当前物理设备报废区别寿命制造当量，完整生命周期已含报废则不重复上游阶段。 | cp_waste; cp_material; cp_food; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; actual recipients | 原始队列具体废物/去向 | who-healthcare-waste-2024 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | resident_hour | 核实组合功能、现场医生位置/责任及分类复核，真实居民需求/质量、交付区间/全部H；NHS护理院名称或护士人数不定义全球适用。 | cp_resident; cp_personnel; un-cpc-2025 |
| quality_native | all inventory rows | 保留原始队列→仅未分配归属→实际q/R→唯一H归一；实际库存、干湿/配方桥接、膳食/洗涤完整范围、寿命历史/剩余闭账及冷却双账有原始证据。 | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; applicable native protocols |
| quality_gaps | all inventory rows | 所有实际适用物、身份/属性/单位、受纳/污染/供应覆盖逐项核实；缺项/未来责任明确，无默认配方、人员比、强度、寿命或排放率。 | actual records |

## 9. 验证规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_scope | 核实全93210组合住宿医疗及无现场医生监督事实；区别9311、93221–23、933、纯住宿及门诊，不从疾病/机构名称/远程或来访医生频率虚构分类规则。混合模糊保持复核。 | un-cpc-2025 |
| validate_reference | 全部限定符、唯一resident_hour产出1 h及同层真实正H；人员/任务/床位/收费日不能替代居民时间，转院/离场/空置/留床无重复完整产出，睡眠/可用性按实际服务功能核实。 | ghg-product-2011 |
| validate_conservation | 已直接量不再分配共享比例；所有池/剩余守恒、实际正R/功能/品质/阶段匹配，完整/拆分和服务/物理寿命互斥，仅H归一一次。床单洗回非制造，寿命历史/剩余/闭账与冷却外供耗用/物理账独立核对。 核验未覆盖HFC-134a初充制造按同关联资本全用户全时期驱动、已入账/剩余份额和寿命闭账分配一次，移除包内已含供给阶段，须真实有限正原生R且单位功能阶段匹配。物理外供批次/U/H/C和实际释放不乘寿命份额，后续补充/操作/维护供给按自身有据路径期间归属。供应q_native/R仅一次，唯一按实际居民服务时长H归一，不按件数；充装量寿命覆盖或R缺证阻止数值链接而非默认。 | ghg-product-2011; cdc-environment |
| validate_gaps | 核实实际临床/食物/洗涤/清洁/废物条件、组成干湿及受纳；完整模块不重复自身资源。每行未验证UUID/属性单位和适用未测量保留缺项，不声称科学批准、完整实际清单或发布。 | cdc-reprocessing; cdc-environment; who-healthcare-waste-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 固定居民需求/医疗支撑/住宿质量/监督范围的组合住宿医疗前景清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅匹配实际组合功能/居民需求/质量/时间的服务或精确组件，移除父系统已覆盖资源 |
| excluded_use | 普通个人/社会住宿或医院通用代理，床/人员/任务/日历数等价，无证现场监督判定、配方/人员比/强度或重复阶段 |
| required_metadata | 全部限定符、监督/组合功能/居民区间/医疗支撑/质量、库存/饮食/洗涤、供应R阶段、寿命及容量责任 |
| required_quality_disclosure | 实测/缺失/未决分类、UUID属性单位状态、分配/剩余、寿命历史、实际污染/受纳与不确定性 |
| update_trigger | 组合医疗功能/监督安排、居民需求/质量/支持、入住使用/配置、菜单喂养/洗涤供应或废物责任实质变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 354–356, 506–510;9311/93210/93221–23/93301–04. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整分类/相邻功能及现场医生监督措辞；不提供医生来访阈值、参考时长或数值强度 |
| nhs-carehomes | official_guidance | NHS Care homes, Understanding different types; How to decide/Signs of a good care home. https://www.nhs.uk/social-care-and-support/care-services-equipment-and-care-homes/care-homes/ (retrieved 2026-12-09) | 个人/护理需求、日常支撑和食品/质量背景；不将英国类型/护士最低数/支付/权益规则转全球CPC要求 |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务功能/质量/时长及共享归属背景，仅GHG；居民时间、原生R/寿命/库存/膳食/洗涤/冷却公式为作者方法，非全影响系数 |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | 实际兼容设备清洁/风险类别背景，无通用制剂/浓度/周期 |
| cdc-environment | official_guidance | CDC Environmental Infection Control, PartII Recommendations, G Laundry and Bedding sectionsII–VII. https://www.cdc.gov/infection-control/hcp/environmental-control/recommendations.html (retrieved 2026-12-09) | 实际床单洗涤、处理/储存及设备维护背景；不采用美国法规、通用温度时长或一次/复用优劣规则 |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 实际材料/污染/去向背景，无医院比例、所有住宿废物感染性或默认排放 |
