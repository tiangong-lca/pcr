---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-non-residential-property
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 自有或承租非住宅不动产租赁服务

## 1. 范围与适用性

本类别涵盖业主或承租人提供可使用的非住宅不动产租赁权利，跨供应商适用：工厂、办公楼和仓库；剧院、会议中心和展览馆；以非住宅用途为主的混用建筑；农业、林业及类似物业；以及按月或年出租的旅行拖车场地、封闭车库和其他车辆停放处。裸地、建筑主体及核心设施、装修物业和附带运营服务物业分别建层，不得将本类限缩为办公室出租。分类仅证明类别范围，不证明环境核算方法（`un-cpc3-2025`）。

排除住宅物业租赁、住宿或营地经营、建筑或土地的自营买卖、收费或合同制物业管理、估价及经纪、作为独立产品销售的建筑施工、融资租赁，以及作为另一种短时经营服务销售的车辆停放。为交付租赁而采购的物业管理或施工仍是投入。出租剧院不同于制作演出，出租农林地不同于承租人农业或林业生产，出租工厂不同于承租人工业生产。

以下为作者提出的归属型服务清单设计。GHG Protocol 支持功能、量级、质量、持续时间及透明的生命周期和分配推理；RICS 支持建成资产阶段与责任方的组织方式，尤其主体及核心设施和装修的区分。两者均针对碳，不提供本 PCR 的经验默认值、租赁分母、统一出租方边界，也不构成土地的完整全影响生命周期评价。研究须选择并披露适用的场址土地、生态及非温室气体方法和相容供应商清单；相关覆盖未解决时不得声称完整 LCA。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-non-residential-property |
| classification_refs | CPC 3.0 72112；范围对应类型为exact。映射接受状态以规范分类映射及其记录的决策为准，与方法学批准分开。 |
| covered_products | 本类别涵盖业主或承租人提供可使用的非住宅不动产租赁权利，跨供应商适用：工厂、办公楼和仓库；剧院、会议中心和展览馆；以非住宅用途为主的混用建筑；农业、林业及类似物业；以及按月或年出租的旅行拖车场地、封闭车库和其他车辆停放处。裸地、建筑主体及核心设施、装修物业和附带运营服务物业分别建层，不得将本类限缩为办公室出租。分类仅证明类别范围，不证明环境核算方法（`un-cpc3-2025`）。 |
| excluded_products | 排除住宅物业租赁、住宿或营地经营、建筑或土地的自营买卖、收费或合同制物业管理、估价及经纪、作为独立产品销售的建筑施工、融资租赁，以及作为另一种短时经营服务销售的车辆停放。为交付租赁而采购的物业管理或施工仍是投入。出租剧院不同于制作演出，出租农林地不同于承租人农业或林业生产，出租工厂不同于承租人工业生产。 |
| representative_product | 一个具有实测边界并规定准入、容量和状态的出租物业单元；不设代表性办公室默认值。 |
| production_route | 自有物业出租或总租约下转租；披露裸地、主体、装修或附带运营服务路线及完整责任矩阵。 |
| market_state | 随时间交付的使用权；分别核对已使用、已预留未使用、空置、维修和未交付状态。 |

## 3. 参考流

为保持机器解析，表中保留字段键：What（服务内容）、How much（数量）、How well（质量）、How long or cycle（期限或周期）、Inputs（计算输入）、Output（计算输出）、Requirement（要求）、Evidence（证据）、Source id（来源标识）、Type（来源类型）、Reference（文献引用）。采集协议字段依次为protocol_id（协议标识）、process_id（过程标识）、flow_role（流角色）、record_type（记录类型）、raw_fields（原始字段）、collection_method（采集方法）、unit（单位）、frequency（频次）、temporal_coverage（时间覆盖）、site_scope（场址范围）、aggregation_rule（汇总规则）、quality_evidence（质量证据）。这些字段键、规则标识、受控值和标准单位符号保留原样；下列说明及内容采用中文。

| Field | Value |
| --- | --- |
| What | 按固定承诺准入日程，为一个边界明确的非住宅物业单元交付满足规定用途、容量及质量的可用准入。 |
| How much | 一个完整限定物业准入服务对应一个规定的完整365经过日参考周期[r0,r1)，r1-r0=T_ref=31,536,000 s。展开该周期完整承诺日程S_ref，记录秒数A_ref=measure(S_ref)>0。全部日程交付为一个Item(s)；观察产出为已交付可用准入占A_ref的比例。T_ref仅定义周期，不再用作Q的额外除数。几何边界、使用土地面积及停车容量仍为固定限定信息，不能按计数直接互换。 |
| How well | 规定许可用途、结构服务状态、公用设施装修责任、容量、安全交接标准及完整承诺准入关闭日程。交付计量前固定已签认参考日程。约定关闭窗既非承诺准入也非失败，不创造已交付准入秒数。承诺准入期间运营关闭即为失败，即使运营方已计划关闭；不得追溯改称计划关闭。不同日程、A_ref值、容量或持续质量变化分别建层。已预留且可用准入即使承租人未行使也计为交付。 |
| How long or cycle | 声明完整参考周期恰为365个经过24小时日，不假定历年或每月30日。记录完整周期端点、时区名称版本及有歧义或不存在本地日程时刻的明确处理，展开为实际UTC区间并处理闰日及夏令时。已交付准入截取到合同权利及观察窗[start,end)，但完整周期分母A_ref不得截短或重设。观察跨周期时按参考周期边界拆分，保留各完整日程及A_ref并去重时间。仅在日程几何质量相容层内累加Q；日程或A_ref变化保持分层。截窗内没有承诺准入时无产出；完整周期A_ref=0时参考无效。 |
| reference_flow_link | rental_service |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 非住宅物业租赁服务，限定365日单元 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 物业功能层; 单元及场址唯一标识与几何边界; 适用的实测使用面积、土地面积和停车容量; 许可用途及混用拆分; 业主或承租人及总租约链; 裸地、主体、装修或附带运营状态; 完整参考准入关闭日程及A_ref和质量履约证据; 公用设施、维修、装修和寿命终结责任矩阵; 参考及观察端点与时区夏令时处理; Q与截窗; 空置及失约处理; 原始资产尺度及寿命台账; 供应商参考量与包含阶段; 土地利用及影响方法范围 |

所有必需限定信息须写入数据集元数据、产品描述、过程说明或等效字段；缺失则参考定义不完整。计数属性仅支持单位身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| mu_output | 参考产品 | 物品数量 | Item(s) | 一个Item(s)为一个固定限定365日参考准入日程的完整交付。每周期j，A_ref,j为完整参考周期承诺准入秒数，A_del,j为合同权利及截窗内真实可用的承诺准入秒数。仅对相容层计算Q=sum_j(A_del,j/A_ref,j)；0<=A_del,j<=A_ref,j，A_ref,j须为有限正值。Q不得再除T_ref、观察承诺小时或任何准入比例。每天8 h持续365日时A_ref=10,512,000 s；完整交付Q=1，漏一个承诺8小时区间Q=364/365，全部承诺准入失败Q=0。 |
| mu_area | 物业及资本行 | 面积及经过时间 | m2; s | 使用面积、建筑内部总面积、原始完整资产面积及土地面积为不同字段，须有测绘定义。没有同一原始几何边界、准入及时间基准不得换算面积时间与计数。车位和公顷不等价。 |
| mu_energy | 电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 计量kWh先按3.6 MJ/kWh换算一次再分配；已核实的电力身份不指定电网、电压、供应商或线损因子。 |
| mu_stages | 所有清单行 | 本征交换数量 | 按清单行 | 每个量仅有一个阶段所有者：原始记录->本征单位换算->互斥归属->期间本征量B_i->b_i=B_i/Q一次。已归属投入跳过再次分配。展开向量I不是本征B。Q缺失阻断归一化；Q=0保留未归一化负荷，不产生服务结果。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 在规定日期及测绘起始状态下的现有或新准备物业，披露先前资本入账、土地状态、公用设施及维修责任和材料期初库存。 |
| starting_condition_role | 物理清单截面与责任基线；购买价或签订租约不能证明上游负荷为零。 |
| product_classification_scope | 本类别涵盖业主或承租人提供可使用的非住宅不动产租赁权利，跨供应商适用：工厂、办公楼和仓库；剧院、会议中心和展览馆；以非住宅用途为主的混用建筑；农业、林业及类似物业；以及按月或年出租的旅行拖车场地、封闭车库和其他车辆停放处。裸地、建筑主体及核心设施、装修物业和附带运营服务物业分别建层，不得将本类限缩为办公室出租。分类仅证明类别范围，不证明环境核算方法（`un-cpc3-2025`）。 |
| recursive_input_rule | 转租采用一个相容总租约服务供应商数据集，核实实际单元、期间、物业范围与包含阶段，仅增加转租方增量，不再重复总出租方建筑及运营。范围不符的上游租赁不得自动替代。 |
| upstream_dataset_requirement | 要求供应商本征参考量R_i>0、单位、地域、时间、物业配置及阶段组件覆盖。声称LCI时采用清单向量而非影响分数，明确施工、更新和处理的所有者。 |
| disclosure | 以下为作者提出的归属型服务清单设计。GHG Protocol 支持功能、量级、质量、持续时间及透明的生命周期和分配推理；RICS 支持建成资产阶段与责任方的组织方式，尤其主体及核心设施和装修的区分。两者均针对碳，不提供本 PCR 的经验默认值、租赁分母、统一出租方边界，也不构成土地的完整全影响生命周期评价。研究须选择并披露适用的场址土地、生态及非温室气体方法和相容供应商清单；相关覆盖未解决时不得声称完整 LCA。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_lifecycle | 物业提供 | 纳入可归属的土地及场地准备、实际原建筑或铺面施工、共用基础设施、承诺装修、维修、更换、运营、租赁行政及寿命终结责任。资本采用阶段明确的相容资产供应商或组件明细交换表示。现有或承租物业不为无负荷；定义继承或再利用资本处理并进行敏感性分析。不设默认质量或寿命。 | `ghg-product-2011`; `rics-wlca-2024` |
| sb_party | 租赁服务与承租人接口 | 按阶段、组件和责任方矩阵确定边界，不仅依据付款人。租赁承诺的物理交付条件即使外包也纳入。承租人独立采购的机器、制造、种植、木材生产、演出及活动属于独立产品。承租人装修和能源以及共用面积按实际租约责任与功能关联确定，不吸纳全部承租人链。必要增量查验和交接活动须记录；一般访客出行另行论证。 | `ghg-product-2011`; `rics-wlca-2024` |
| sb_land | 土地与外部工程 | 农林地和停车层须测绘实际土地状态、占用、排水、通道、平整工程、管理义务及可归属的转化、土壤或生物量变化与恢复。租赁权证本身不是土地转化、碳移除或生物生产清单。存在时须补充具体土地或排放卡及适用原始方法；不存在须有证据。RICS建筑指南不确立这些生态量。 | `un-cpc3-2025`; `ghg-product-2011`; `rics-wlca-2024` |
| sb_ownership | 供应商及前景接口 | 每个组件及下游处理仅有一个展开所有者。完整资产向量已含电力、混凝土、制冷剂或拆除时，不得再单独加入相同行。整合前用签认覆盖矩阵排除或替换内含组件。潜在回收和外供收益单列情景，不成为无依据的负租赁负荷。 | `ghg-product-2011`; `rics-wlca-2024` |
| sb_time | 期间及未来义务 | 建立带日期的阶段台账。期间结果包括原资本的分摊消耗及本期真实活动；未来更新、恢复及寿命终结责任的前瞻情景须另行标记其时间窗和供应商参考量。已完成全寿命向量、预测寿命向量与实测期间量是同一阶段的替代表达，不得对同一事件相加。真实结束发生时与先前模型义务核对，不得两者均计。 | `ghg-product-2011`; `rics-wlca-2024` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provision | 物业与资产提供 | required | 所有层；资产卡仅在对应资产存在时适用 | 资本与继承物业支撑 | 期间本征B_i，最终b_i=B_i/Q |
| operation | 租赁交付与保养 | required | 承诺及真实发生决定各运营卡适用性 | 期间运营、管理及更新 | 期间本征B_i，最终b_i=B_i/Q |
| closure | 归还、恢复与废物外运 | conditional | 发生归还、更换、维修或退役义务 | 实际结束与处理接口 | 期间本征B_i，最终b_i=B_i/Q |

每卡为一个具体交换。条件卡须有发生或不存在证据。实际未列燃料、制冷剂物种、建筑维修组件、转化、排放、污水或废物须逐一新增卡，分别具有方法、单位、协议及身份缺口。供应商内含组件放在覆盖矩阵，不重复入账。资本卡表示一个实际原资产的施工服务，不是一般材料集合。

### 过程：物业与资产提供（`provision`）

#### 输入

##### 产品流

###### 非住宅建筑主体及核心设施施工（`building_shell`）

必须执行的数量推导：存在建筑时：按capital_stage和supplier_expand计算原始完整建筑的本征等效数量，保留原建筑尺度。

原始采集及归一化条件：每参考流


存在建筑时：按capital_stage和supplier_expand计算原始完整建筑的本征等效数量，保留原建筑尺度。

- 选定流：非住宅建筑主体及核心设施施工
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

###### 沥青停车铺面施工（`parking_pavement`）

必须执行的数量推导：提供沥青铺面时：按测绘原始铺面资产使用capital_stage；不与建筑或外部工程供应商范围重叠。

原始采集及归一化条件：每参考流


提供沥青铺面时：按测绘原始铺面资产使用capital_stage；不与建筑或外部工程供应商范围重叠。

- 选定流：沥青停车铺面施工
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

###### 机械土地平整服务（`land_levelling`）

必须执行的数量推导：发生该准备时：实测处理面积及供应商本征参考量，经native_attribution和supplier_expand处理，不假定每年重复。

原始采集及归一化条件：每参考流


发生该准备时：实测处理面积及供应商本征参考量，经native_attribution和supplier_expand处理，不假定每年重复。

- 选定流：机械土地平整服务
- 流属性/单位：面积 / m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

###### 非住宅物业总租约租赁服务（`head_lease`）

必须执行的数量推导：仅转租：按supplier_expand将上游实际限定服务的区间与几何范围换成其供应商本征单位，替代内含资本和运营行。

原始采集及归一化条件：每参考流


仅转租：按supplier_expand将上游实际限定服务的区间与几何范围换成其供应商本征单位，替代内含资本和运营行。

- 选定流：非住宅物业总租约租赁服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_head_lease`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

##### 基本流

###### 占用，城市土地，密封地表（`built_land`）

必须执行的数量推导：存在且本清单负责时：实测密封面积乘实际秒数/31,536,000，按native_attribution归属，不重复供应商占地。

原始采集及归一化条件：每参考流


存在且本清单负责时：实测密封面积乘实际秒数/31,536,000，按native_attribution归属，不重复供应商占地。

- 选定流：占用，城市土地，密封地表
- 流属性/单位：面积时间 / m2 year
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_land`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

###### 占用，耕地（`arable_land`）

必须执行的数量推导：实际耕地占用归属物业提供时：按native_attribution处理测绘面积时间，披露承租人种植系统接口并消除重叠。

原始采集及归一化条件：每参考流


实际耕地占用归属物业提供时：按native_attribution处理测绘面积时间，披露承租人种植系统接口并消除重叠。

- 选定流：占用，耕地
- 流属性/单位：面积时间 / m2 year
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_land`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

###### 占用，林地（`forest_land`）

必须执行的数量推导：实际林地占用归属此处时：按native_attribution处理测绘面积时间，不假定采伐、固碳或土壤因子。

原始采集及归一化条件：每参考流


实际林地占用归属此处时：按native_attribution处理测绘面积时间，不假定采伐、固碳或土壤因子。

- 选定流：占用，林地
- 流属性/单位：面积时间 / m2 year
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_land`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

### 过程：租赁交付与保养（`operation`）

#### 输入

##### 产品流

###### 交流电（`electricity`）

必须执行的数量推导：计量及归属电量依次经energy_convert、native_attribution及normalize_once，分离承租人生产负载和供应商内含用电。

原始采集及归一化条件：每参考流


计量及归属电量依次经energy_convert、native_attribution及normalize_once，分离承租人生产负载和供应商内含用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity)
  - 上限：max(H_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 使用点供应的天然气（`natural_gas`）

必须执行的数量推导：发生出租方控制的用气时：实物耗用移出量与新增上游B及继承H分开。采用fuel_balance、native_attribution和normalize_once；采购或净收货量本身不是消耗量。

原始采集及归一化条件：每参考流


发生出租方控制的用气时：实物耗用移出量与新增上游B及继承H分开。采用fuel_balance、native_attribution和normalize_once；采购或净收货量本身不是消耗量。

- 选定流：使用点供应的天然气
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_natural_gas)
  - 上限：max(H_natural_gas)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 natural_gas
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 区域热水供热（`district_heat`）

必须执行的数量推导：采购热量用于承诺条件时：计量热能经native_attribution及normalize_once，不再加入供应商锅炉燃料。

原始采集及归一化条件：每参考流


采购热量用于承诺条件时：计量热能经native_attribution及normalize_once，不再加入供应商锅炉燃料。

- 选定流：区域热水供热
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_district_heat)
  - 上限：max(H_district_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 district_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来饮用水（`tap_water`）

必须执行的数量推导：租赁边界内使用时：计量取用并分表区分承租人用水，经native_attribution及normalize_once。

原始采集及归一化条件：每参考流


租赁边界内使用时：计量取用并分表区分承租人用水，经native_attribution及normalize_once。

- 选定流：自来饮用水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tap_water)
  - 上限：max(H_tap_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 tap_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 非住宅建筑清洁服务（`cleaning`）

必须执行的数量推导：采购时：记录每次实际清洁面积及正的供应商参考量，经native_attribution与supplier_expand；避免重复内含清洁剂和电力。

原始采集及归一化条件：每参考流


采购时：记录每次实际清洁面积及正的供应商参考量，经native_attribution与supplier_expand；避免重复内含清洁剂和电力。

- 选定流：非住宅建筑清洁服务
- 流属性/单位：面积 / m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning)
  - 上限：max(H_cleaning)
  - 单位：m2
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 非住宅物业管理服务（`management`）

必须执行的数量推导：采购时：核实供应商服务物业范围和期间，经supplier_expand；自身行排除其内含行政电力与设备。

原始采集及归一化条件：每参考流


采购时：核实供应商服务物业范围和期间，经supplier_expand；自身行排除其内含行政电力与设备。

- 选定流：非住宅物业管理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management)
  - 上限：max(H_management)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 management
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 水性丙烯酸墙面涂料（`paint`）

必须执行的数量推导：自行维修使用该涂料时：stock_balance核定未入账使用加不可逆损坏子量，再经native_attribution和normalize_once；未用库存不算消耗。

原始采集及归一化条件：每参考流


自行维修使用该涂料时：stock_balance核定未入账使用加不可逆损坏子量，再经native_attribution和normalize_once；未用库存不算消耗。

- 选定流：水性丙烯酸墙面涂料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paint)
  - 上限：max(H_paint)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paint
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷，制冷剂R134a（`r134a`）

必须执行的数量推导：采用refrigerant_balance：新增原生供给为未入账气体首次使用充注，加有证据的归属未入账库存不可逆空气损失及非排放废弃。已入账耗用损失子向量仅作H结转，不再展开新制造。未用期末退回转移保留来源及状态。归属和归一化各一次。

原始采集及归一化条件：每参考流


适用于有记录的R134a服务清单：按refrigerant_balance纳入未入账首次充注及有证据的未入账钢瓶库存不可逆损失废弃，即使本窗口没有充注。已装设备、未用库存、回收库存及带气设备转移分别记录。

- 选定流：1,1,1,2-四氟乙烷，制冷剂R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

#### 输出

##### 产品流

###### 非住宅物业租赁服务，限定365日单元（`rental_service`）

必须执行的数量推导：每参考流1 Item(s)；按delivered_quantity采集产出Q。

原始采集及归一化条件：每参考流


每参考流1 Item(s)；按delivered_quantity采集产出Q。

- 选定流：非住宅物业租赁服务，限定365日单元
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_output`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

##### 基本流

###### 化石二氧化碳，排入空气（`fossil_co2`）

必须执行的数量推导：自有燃烧发生时：fuel_balance核算实际净化石排气并经normalize_once；供应商排放不计为此处直接排放。

原始采集及归一化条件：每参考流


自有燃烧发生时：fuel_balance核算实际净化石排气并经normalize_once；供应商排放不计为此处直接排放。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`ghg-product-2011`; `rics-wlca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷，排入空气（`r134a_air`）

必须执行的数量推导：按refrigerant_balance以互斥有证据损失计算E=空气I+空气U+空气S。内部转移配对抵消，不把不明残差或非排放废弃当空气。E归属一次并除Q一次，本基本流不展开供应商向量。

原始采集及归一化条件：每参考流


纳入已装设备、未用气瓶及回收库存有证据的R134a空气损失；非排放废弃另列。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`; `rics-wlca-2024`

### 过程：归还、恢复与废物外运（`closure`）

#### 输出

##### 废物流

###### 生活污水（`wastewater`）

必须执行的数量推导：以实测外排或有据污水平衡经waste_dispatch、native_attribution及normalize_once，指定唯一处理所有者。归属下游处理采用waste_dispatch的Q后处理路径。

原始采集及归一化条件：每参考流


以实测外排或有据污水平衡经waste_dispatch、native_attribution及normalize_once，指定唯一处理所有者。归属下游处理采用waste_dispatch的Q后处理路径。

- 选定流：生活污水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastewater)
  - 上限：max(H_wastewater)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 物业维修废混凝土（`concrete_waste`）

必须执行的数量推导：产生及外运时：实测称重经waste_dispatch、native_attribution和normalize_once；排除资产供应商已含拆除。归属下游处理采用waste_dispatch的Q后处理路径。

原始采集及归一化条件：每参考流


产生及外运时：实测称重经waste_dispatch、native_attribution和normalize_once；排除资产供应商已含拆除。归属下游处理采用waste_dispatch的Q后处理路径。

- 选定流：物业维修废混凝土
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_concrete_waste)
  - 上限：max(H_concrete_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 concrete_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废水性丙烯酸涂料（`paint_waste`）

必须执行的数量推导：外运时：实际称重经waste_dispatch和normalize_once；未用产品退货另核。归属下游处理采用waste_dispatch的Q后处理路径。

原始采集及归一化条件：每参考流


外运时：实际称重经waste_dispatch和normalize_once；未用产品退货另核。归属下游处理采用waste_dispatch的Q后处理路径。

- 选定流：废水性丙烯酸涂料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paint_waste)
  - 上限：max(H_paint_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paint_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外送处理的回收R134a（`recovered_r134a`）

必须执行的数量推导：外送时：经refrigerant_balance、waste_dispatch再normalize_once；区分内部回收及未用产品库存。归属下游处理采用waste_dispatch的Q后处理路径。

原始采集及归一化条件：每参考流


仅为外部可再用R134a回收，与不可逆非排放r134a_discard及内部回收库存转移互斥。

- 选定流：外送处理的回收R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_recovery_closure`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a)
  - 上限：max(H_recovered_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 未排入空气的废弃R134a (`r134a_discard`)

必须执行的数量推导：实测从I/U/S外运的不可逆非排放废R134a。保留原生交运B及上游子量入账状态；未入账损失废弃在refrigerant_balance只计一次供给负担。交运B/Q是实物废物交换，不自动视为实际处理。按refrigerant_disposal仅一次展开实际处理并保留待处理情景。

原始采集及归一化条件：每参考流


按实际发生适用；保留来源批次、去向及独立上游入账责任。

- 选定流：待销毁的废1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_discard)
  - 上限：max(H_r134a_discard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_discard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| al_subdivide | 共用物业功能 | 先拆分计量区域、组件及工单。总池C和互斥直接量D_s须有限、非负、使用同一本征交换单位，且sum(D)_s<=C。令C_rem=C-sum(D)_s。C_rem=0时设B_s=D_s并跳过相除，无需驱动量。C_rem>0时，全部受益者驱动d_s须完整、有限、非负且使用一种相容因果驱动单位，sum_all d须为有限正值，随后B_s=D_s+C_rem*d_s/sum_all d。受益者包括其他功能、住宅部分、失败作业、维修及闲置容量。非零残余缺失分母或分母为零时，保留未解决C_rem并阻断归一化完整性，不虚构等份。C、D或已提供驱动不合法均为错误。不同层分别保留B和Q。 | `ghg-product-2011`; `rics-wlca-2024` |
| al_idle | 空置及未完整交付 | 空置及失败或取消准备耗用资源，但不创造额外租赁产出。Q遵循delivered_quantity：约定关闭窗既不产生承诺准入也不产生已交付准入；其间维修本身不减少A_del。承诺准入失败减少A_del，即使合同仍合法存续而全日程失败也如此。保留空置维修失败负荷，不从非准入时间创造产出。对已披露同质租赁池，残余按Q_s/sum(已交付Q)转入已交付服务一次，转前单列残余总量。无有限正已交付Q时保留未归一化残余，不除零或声称零负荷。欠租不抹除真实已提供的可用准入。 | `ghg-product-2011` |
| al_capital | 原始资本与更新 | 各原始资产按实测且相容的容量份额及经过服务消耗分配，在有依据寿命L中守恒一份原始负荷。面积仅在同一资产关系有据时用作资本驱动，不证明服务等价。跟踪全部使用者、闲置状态及先前和本阶段入账。组件更换分代并有各自寿命。租金、资产价值及售价不为默认物理驱动。 | `ghg-product-2011`; `rics-wlca-2024` |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终交换数量。各流卡的必须执行数量推导及协议采集方法仍是规范要求，包含全部条件、计算规则引用、原始量、库存平衡及Q归一化。汇总规则标识交付结果基准，不是原始观测基准。计量基准检查不验证这些推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_output | operation | 参考产出 | 租约、测绘、可交付性及交接记录 | 单元标识；功能几何质量层；完整参考周期r0/r1；完整签认准入关闭日程S_ref；A_ref；时区名称版本；本地缺口重叠处理；合同权利；观察端点；承诺准入P；不可用区间F；可用A_del；日程修订日期；预留准入；取消；欠租 | 观察交付前固定完整签认参考日程，按记录的本地缺口重叠规则展开至UTC。与权利及观察窗取交集，再扣实际不可用承诺区间，即使未正式暂停合同也扣除。核对准入交接与维修日志，不追溯改变计划关闭。 | s; Item(s) | 每次变化；每观察期结算 | 完整365经过日参考周期及真实观察合同端点；跨周期观察须拆分 | 各物业及相容功能几何质量日程A_ref层 | Q=sum A_del,j/A_ref,j；截窗保留完整周期分母；仅关闭窗的观察期产出零；A_ref<=0阻断定义；不再除T_ref | 完整签认日程端点及固定A_ref；时区缺口重叠处理证据；带时间戳真实可用及失败日志与跨周期核对 |
| cp_assets | provision | 资本及准备 | 竣工测绘、资产登记、施工账单及寿命台账 | 资产标识；原始完整尺度A0；本征单位；供应商R；阶段覆盖；取得及开始日期；先前份额；L；本期份额；退役；更换 | 核验原始完整资产和供应商清单；测绘分配；采集工程寿命证据，不仅用财务折旧。 交付前必须执行的推导及核对：先capital_stage后normalize_once；保留完整原向量尺度 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | Item(s); m2; s | 安装、修订、更换及期末 | 原资产历史至观察期末 | 建筑、铺面、土地工程及共用资产 | 每参考流 | 阶段组件台账及寿命剩余份额核对 |
| cp_land | provision | 土地接口 | 地籍测绘、土地状态查验及责任记录 | 地块；实际覆盖；面积；日期；责任及活动所有者；占用；转化事件；土壤生物量证据；供应商重叠 | 查验真实场址历史及覆盖；分离租赁权利和物理土地利用并确定适用原始生态方法。 交付前必须执行的推导及核对：实际面积时间及native_attribution；无隐含固碳 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | m2; s; m2 year | 起始状态及每次变化 | 完整占用区间及转化日期 | 各互不重叠地块 | 每参考流 | 地图、基线及变化证据；方法与所有权矩阵 |
| cp_operations | operation | 公用设施及直接排气 | 总分表日志、燃料库存、供应商账单及排气测试 | 表标识；原读数；区间；kWh；气量及热值；燃烧损失库存；热量；水；共用驱动；全部受益者；排气及捕集 燃料子量已入账未入账状态；原向量及责任方；继承队列H；库存账户重新归属 | 读取校准仪表；核对供应商量、承租人分表及闲置运营；实测直接燃烧或采用有据且相容因子。 交付前必须执行的推导及核对：先energy_convert/fuel_balance，再native_attribution及normalize_once 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kWh; MJ; m3; kg | 每计量区间及每期账单核对 | 同一截窗观察期 | 规定物业运营及自有行政 | 每参考流 | 校准；账单表计平衡；驱动完整性 |
| cp_suppliers | operation | 采购服务 | 供应商范围、活动单位与清单参考量合同 | 具体服务；活动；单位；日期；实际R；V；物业范围；阶段组件；其他所有者；排除 | 取得供应商本征清单参考量及内含组件表；展开前匹配服务范围和期间。 交付前必须执行的推导及核对：先native_attribution后supplier_expand，归一化一次 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | 供应商本征单位 | 每次采购及供应商变更 | 实际合同及交付区间 | 各供应商物业接口 | 每参考流 | 正R；单位匹配；签认无重叠矩阵 |
| cp_head_lease | provision | head_lease | 供应商范围、活动单位与清单参考量合同 | 具体服务；活动；单位；日期；实际R；V；物业范围；阶段组件；其他所有者；排除 | 取得供应商本征清单参考量及内含组件表；展开前匹配服务范围和期间。 交付前必须执行的推导及核对：先native_attribution后supplier_expand，归一化一次 同一来源事件标识的过程专属视图；原始数量在视图间只拆分一次，不重复累加原始总量。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | 供应商本征单位 | 每次采购及供应商变更 | 实际合同及交付区间 | 各供应商物业接口 | 每参考流 | 正R；单位匹配；签认无重叠矩阵 |
| cp_materials | operation | 自行维修消耗 | 涂料采购、库存、工单及退货记录 | 批次标识；期初；收货；转入转出；实测使用；独立实测不可逆未用损坏；未用退回；期末；子量已入账未入账状态；原始向量及库存责任方；H；实际废物外运 | 称量工单实际消耗；核对未用与废弃质量；查验采购供应商范围。 交付前必须执行的推导及核对：先stock_balance再native_attribution及normalize_once 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg | 每工单及期间盘点 | 期初至期末平衡 | 具体涂料及负责物业 | 每参考流 | 称重平衡及转移标识 |
| cp_refrigerant | operation | R134a充注泄漏及回收 | 设备充注登记、钢瓶库存及回收单 | I/U/S边界及批次标识；期初期末kg；转移来源目的标识；新气首次充注；外部直接充注；回收再用；带气设备转入转出；逐边界有证据空气损失及非排放废弃；可再用外送回收；未用退回；已入账/未入账子量及原始向量责任方；实际处理kg、路线、凭证、待处理队列和情景替换标识；不明残差 | 以配对内部转移标识分别称量核对I/U/S；凭记录核验空气损失、非排放废弃和子量入账状态。不明残差为缺口而非实测空气。下游实际处理和待处理义务关联原批次。 交付前必须执行的推导及核对：以配对转移标识及逐批入账状态维护三个互斥质量边界。已装I：期初I + 新气充注 + 回收气充注 + 带气设备转入 = 期末I + 回收到S + 带气设备转出 + 空气I + 非排放废弃I。未用气瓶U：期初U + 外部接收 + 转入 = 期末U + 充入I + 未用退回 + 转出 + 空气U + 非排放废弃U。回收库存S：期初S + 从I回收 + 转入 = 期末S + 回收充入I + 外送回收 + 转出 + 空气S + 非排放废弃S。外部直接充注只进入I一次并跳过U；内部转移相互抵消，不新增制造。空气及废弃量均须有证据；不明平衡残差保持未解决，不推定泄漏。空气E = 空气I + 空气U + 空气S，仅归属一次。新增上游U_new = 此前未入账子量的首次充注使用 + 此前未入账库存有证据的归属不可逆空气损失及非排放废弃。子量去向互斥；已入账充注或回收气体结转既有向量H，不新增制造。未用退回、期末及转移保留质量、原始向量与已入账/未入账状态；历史不明阻断完整性。可再用外送回收和不可逆非排放废弃是不同废物路线量，不是空气。原生量归属、归一化各一次；有路线和实际处理证据后仅一次展开本边界负责处理，待处理量保留为单独可替换情景或缺口。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg | 每次充注回收事件及期末 | 同一设备组及期间 | 仅R134a；其他实际物种另设卡 | 每参考流 | 充注钢瓶平衡及外运单 |
| cp_recovery_closure | closure | recovered_r134a | 设备充注登记、钢瓶库存及回收单 | I/U/S边界及批次标识；期初期末kg；转移来源目的标识；新气首次充注；外部直接充注；回收再用；带气设备转入转出；逐边界有证据空气损失及非排放废弃；可再用外送回收；未用退回；已入账/未入账子量及原始向量责任方；实际处理kg、路线、凭证、待处理队列和情景替换标识；不明残差 | 以配对内部转移标识分别称量核对I/U/S；凭记录核验空气损失、非排放废弃和子量入账状态。不明残差为缺口而非实测空气。下游实际处理和待处理义务关联原批次。 交付前必须执行的推导及核对：以配对转移标识及逐批入账状态维护三个互斥质量边界。已装I：期初I + 新气充注 + 回收气充注 + 带气设备转入 = 期末I + 回收到S + 带气设备转出 + 空气I + 非排放废弃I。未用气瓶U：期初U + 外部接收 + 转入 = 期末U + 充入I + 未用退回 + 转出 + 空气U + 非排放废弃U。回收库存S：期初S + 从I回收 + 转入 = 期末S + 回收充入I + 外送回收 + 转出 + 空气S + 非排放废弃S。外部直接充注只进入I一次并跳过U；内部转移相互抵消，不新增制造。空气及废弃量均须有证据；不明平衡残差保持未解决，不推定泄漏。空气E = 空气I + 空气U + 空气S，仅归属一次。新增上游U_new = 此前未入账子量的首次充注使用 + 此前未入账库存有证据的归属不可逆空气损失及非排放废弃。子量去向互斥；已入账充注或回收气体结转既有向量H，不新增制造。未用退回、期末及转移保留质量、原始向量与已入账/未入账状态；历史不明阻断完整性。可再用外送回收和不可逆非排放废弃是不同废物路线量，不是空气。原生量归属、归一化各一次；有路线和实际处理证据后仅一次展开本边界负责处理，待处理量保留为单独可替换情景或缺口。 同一来源事件标识的过程专属视图；原始数量在视图间只拆分一次，不重复累加原始总量。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg | 每次充注回收事件及期末 | 同一设备组及期间 | 仅R134a；其他实际物种另设卡 | 每参考流 | 充注钢瓶平衡及外运单 |
| cp_waste | closure | 废物外运及处理 | 地磅、污水及处理接收凭证 | 具体废物；产生；期初末存储；实测外运；外运批次及日期；接收库存；实际处理量及日期；待处理部分；去向状态拆分；实测或模型处理；R_t；V_t；包含阶段；已有向量所有者 | 实测外运为主；核对库存产生；将处理匹配至原外运批次；确认路线状态拆分、相容正R_t及唯一处理所有者。 交付前必须执行的推导及核对：waste_dispatch -> native_attribution -> normalize_once得到b_dispatch；拆成b_t；I_t=(b_t/R_t)*V_t仅一次纳入I_final；保留待处理模型状态 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg; m3 | 每次外运及期末盘点 | 真实外运窗；另列未来义务 | 物业分类废物 | 每参考流 | 质量体积及外运批次核对；R_t单位阶段证据；处理所有权及无重叠矩阵 |

### 计算规则

| rule_id | 适用对象 | 规则 | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| delivered_quantity | rental_service | 每个单元及参考周期j：由完整签认日程在[r0,j,r1,j)内构造并固定S_ref,j，周期T_ref=31,536,000 s；A_ref,j=measure(union S_ref,j)>0。令P_j=S_ref,j与有效合同权利及观察窗[start,end)的交集。F_j为P_j内有记录的不可用区间，包含未正式暂停合同的失败。A_del,j=measure(P_j 减去F_j的并集)。同一相容层内Q=sum_j(A_del,j/A_ref,j)。约定关闭窗既不属于P也不属于F，不贡献产出。不得将A_ref重设为截窗P，也不得再将比例除T_ref。作UTC并集前按声明时区版本及本地时刻缺口重叠处理展开日程，所有交集截窗并去重。跨周期窗在参考边界拆分，每周期保留完整A_ref；不同日程或A_ref值分别建层。A_ref为零或缺失阻断参考定义；A_ref合法但P为空时Q为零并保留负荷。 可用准入证据未知时A_del保持未解决并阻断归一化完整性，签署合同本身不证明交付。 | cp_output; S_ref; A_ref; 合同权利; 观察窗; P_j; F_j; 时区缺口重叠处理 | Q; Item(s) | `ghg-product-2011` |
| energy_convert | electricity | C_MJ = C_kWh * 3.6；保留原表值，MJ不再转换。 | cp_operations; C_kWh | C_MJ |  |
| native_attribution | 所有清单行 | 原始量先转行本征C，按al_subdivide校验C及互斥D，并仅执行该规则一次。C_rem为零时直接传递B=D，不相除。C_rem为正时须有合法完整驱动和有限正sum_all d；否则保留未分配C_rem并阻断归一化完整性。保留空置维修失败及其他功能残余。仅按al_idle转移规定租赁池残余；B_s各计一次直接、共用及转入残余。已归属B跳过归属。 | C; D_s; C_rem; 全部d; 分配状态; cp_operations; cp_land; cp_suppliers | B_i；清单行本征单位 | `ghg-product-2011` |
| capital_stage | building_shell, parking_pavement | 一份原始资产本征尺度N0及相容寿命秒数L：f_period = elapsed/L并以剩余份额为上限；期间份额按全部使用者及闲置状态拆分，份额和=1；B_i=N0*f_i。寿命修订保留f_previous，在修订剩余寿命内分摊(1-f_previous)，不得追溯清零。退役残余=1-f_previous-sum(current_phase_f)，只入账一次并结至1。各组件代次分别有N0及寿命。 | cp_assets; N0; L; 先前份额; 经过时长; 本阶段分配 | B_i；原始资产本征单位 | `ghg-product-2011`; `rics-wlca-2024` |
| supplier_expand | building_shell, parking_pavement, land_levelling, head_lease, electricity, natural_gas, district_heat, tap_water, cleaning, management, paint, r134a | 仅选Q后展开：使用normalize_once已产生的b_i=B_i/Q而不再次相除，再算I_i=(b_i/R_i)*V_i。R_i>0为供应商向量V_i的确切本征参考量，单位与B_i相容。完整建筑向量的R_i用原始完整建筑尺度，不用已租或已归属面积。资本卡保留N0=1原始资产Item(s)，R_i=1同一原始资产Item(s)。供应商向量V_A按R_A m2表达时，先用原始实测A0构造完整原始资产向量V0=(A0/R_A)*V_A，再采用V0及R_i=1 Item(s)；已归属或已租面积不得替代A0。I不得回填B或再次除Q。 本规则仅展开产品投入；归属下游废物处理遵循waste_dispatch，并加入同一I_final。 natural_gas及r134a仅以未入账耗用损失子量进入新产品B。已入账子向量走独立H/Q路径；实物总移出量另保留，不可再次展开。 涂料采用stock_balance：只展开未入账使用损坏B，排除已入账子量H。 | B_i; Q; R_i; V_i; cp_assets; cp_suppliers | I_i；每参考服务的展开清单 | `ghg-product-2011` |
| normalize_once | 所有清单行 | 各本征行仅一次b_i=B_i/Q，前提为同层有限正Q且分配已解决。产品投入使用supplier_expand，直接基本流直接使用b_e。外运废物链接保留本征归一化废物量b_dispatch，送入waste_dispatch的Q后处理路径，不当作基本排放。最终清单I_final=sum 所有权内产品投入向量I_i + sum 所有权内下游处理向量I_t + sum 直接基本流b_e。每个组件阶段仅出现于其中一项。Q缺失为零或非零分配处理负荷未解决时，阻断完整归一化结果，不以零替代，不再除已归一化向量。 按refrigerant_balance将已入账耗用损失气体队列H/Q仅加入一次，不作新展开；再仅加入一次互斥refrigerant_disposal处理向量。 同一守恒H/Q路径适用于已入账燃料子量，与新燃料供应展开互斥。 同一守恒H/Q分支也覆盖stock_balance中的已入账涂料子量，新增涂料B排除这些子量。 | B_i; Q; cp_output; I_i; I_t; 直接基本流b_e; 分配处理状态 | b_i; 每参考服务I_final |  |
| fuel_balance | natural_gas, fossil_co2 | 净供应=期初库存+收货-未用退回-期末库存；分别核对燃烧与损失废弃。上游供应用净消耗或移出燃料，燃烧用已燃燃料及实测低位热值。直接化石CO2用实测净排气或有据碳平衡；捕集kgC先乘44/12再减kgCO2，实测净排气不再扣捕集。 各燃料子量记录原供应向量及既往入账状态。仅未入账耗用损失作新展开。已入账耗用损失向量从原库存账户重新归属本队列，按normalize_once只计H/Q一次。期末退回转移保留状态；历史不明阻断完整性，不推定零或新制造。 纳入有记录的库存转移：净移出=期初+接收+转入-未用退回-转出-期末，各项采用匹配燃料单位。 | cp_operations; 燃料库存; 燃烧; 损失; 低位热值; 排气捕集单位 | B_fuel; B_CO2 |  |
| stock_balance | paint, paint_waste | 逐涂料批次核对：期初+接收+转入=使用+不可逆未用损坏+未用退回+转出+期末。使用和损坏是独立实测去向，不能用不明残差代替。新增上游B仅含归属的未入账使用及损坏子量。已入账使用损坏子量将原始向量H从库存账户转到本队列，不新增制造；期末、退回、转移保留数量、向量及状态。normalize_once仅加H/Q一次，supplier_expand仅使用新增B。历史未知或质量不明阻断完整性。实测使用不再扣未用退回；实际废物外运处理仍独立。 | cp_materials; 库存与转移质量 | B_paint；已核对库存 |  |
| refrigerant_balance | r134a, r134a_air, recovered_r134a, r134a_discard | 以配对转移标识及逐批入账状态维护三个互斥质量边界。已装I：期初I + 新气充注 + 回收气充注 + 带气设备转入 = 期末I + 回收到S + 带气设备转出 + 空气I + 非排放废弃I。未用气瓶U：期初U + 外部接收 + 转入 = 期末U + 充入I + 未用退回 + 转出 + 空气U + 非排放废弃U。回收库存S：期初S + 从I回收 + 转入 = 期末S + 回收充入I + 外送回收 + 转出 + 空气S + 非排放废弃S。外部直接充注只进入I一次并跳过U；内部转移相互抵消，不新增制造。空气及废弃量均须有证据；不明平衡残差保持未解决，不推定泄漏。空气E = 空气I + 空气U + 空气S，仅归属一次。新增上游U_new = 此前未入账子量的首次充注使用 + 此前未入账库存有证据的归属不可逆空气损失及非排放废弃。子量去向互斥；已入账充注或回收气体结转既有向量H，不新增制造。未用退回、期末及转移保留质量、原始向量与已入账/未入账状态；历史不明阻断完整性。可再用外送回收和不可逆非排放废弃是不同废物路线量，不是空气。原生量归属、归一化各一次；有路线和实际处理证据后仅一次展开本边界负责处理，待处理量保留为单独可替换情景或缺口。 | cp_refrigerant; I/U/S质量; 配对转移; 入账状态向量; 实际待处理 | 新增U_new、守恒H、有证据总空气E、互斥回收废弃及未解残差 | rics-wlca-2024 |
| refrigerant_disposal | r134a_discard | 按原交运队列核对：期初待处理+交运+转入=实际处理+期末待处理+转出。原生交运与实际处理T分开。正且兼容kg参考R_t及有据销毁路线阶段下，本边界处理只贡献一次(T/Q)/R_t*V_t；不再展开交运或供应方已含处理。该向量只加入最终清单一次。待处理保持缺口或单列情景，由相应实际记录替换。新旧上游负担独立按refrigerant_balance处理。 | cp_refrigerant; cp_waste; T; Q; R_t; V_t | 互斥实际处理向量及待处理账 | rics-wlca-2024 |
| waste_dispatch | wastewater, concrete_waste, paint_waste, recovered_r134a | 实测外运质量体积为本征C_dispatch；产生+期初存储-期末存储仅用于核对，不再次入账。经native_attribution取得该服务层B_dispatch；normalize_once仅一次产生b_dispatch=B_dispatch/Q。将b_dispatch拆成互斥去向及状态量b_t，完整下游覆盖时sum b_t=b_dispatch。真实已处理量须匹配其外运批次；区分产生、外运、接收库存及已完成处理。尚未处理或待定部分采用另行标记且有据的下游情景，或保留明确不完整。各归属处理路线须有相同废物本征单位的有限R_t>0及相容处理清单V_t；仅一次I_t=(b_t/R_t)*V_t，不再除Q。I_t经normalize_once纳入I_final。已验证供应商或已有处理向量已负责相同路线阶段时，链接该向量而不再次展开。废物链接不是额外基本排放。同一部分实测与模型处理为替代关系；真实结束替代或核对先前情景，不叠加。 | cp_waste; cp_refrigerant; C_dispatch; Q; 去向状态拆分; R_t; V_t; 已有向量所有者 | B_dispatch; b_dispatch; b_t; I_t; I_final接口 |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 所有层 | 须定义功能、尺寸及交付责任层，并证明每个条件卡发生或不发生。实际未列流须新增具体卡并跟踪身份缺口，不得沉默当零。 | 测绘、租约矩阵及完整性审查 |
| dq_identity | 所有清单行 | 采用已核验正式选定流身份和属性单位链；未解决UUID留空。已核验计数支撑不证明租赁身份或面积时间等价。 | 正式原始对象及完整性绑定凭证 |
| dq_period | 所有数量 | Q和B同期间、场址、层；资本及未来义务须有据代次情景，披露时间地域技术不匹配与不确定性。 | 台账、供应商参考量、替代方案及敏感性 |
| dq_ecology | 土地层及全影响声明 | 土地状态、真实变化及适用非温室气体方法须有证据；碳指南不证明水、毒性、生物多样性或土壤完整性。相关方法数据缺失须保留明确不完整结论。 | 场址基线、原始方法及覆盖缺口评估 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | 参考产出 | 核验限定信息、确切服务链接、固定完整周期S_ref及有限正A_ref、时区与本地缺口重叠处理、可用准入区间截窗并集，以及Q=sum A_del/A_ref且没有再次除时间。完整参考交付须Q=1，全部承诺准入失败须Q=0，不依赖合同形式状态。Q为零保留负荷而不生成归一化结果。功能几何日程或A_ref不同时拒绝未分层池化。 | `ghg-product-2011` |
| vr_conservation | 所有清单行 | 检查原始、本征、B、b及I阶段维度与残余守恒。要求C/D有限非负且同本征单位、D互斥且sum(D)<=C、已提供驱动相容有限非负，C_rem为正时全部受益者驱动和为有限正值。检验零残余跳过相除，正残余缺失或零驱动时阻断并保留未解决负荷。检验原资本尺度、供应商处理R>0及单位匹配、寿命修订、含本阶段份额的退役、归一化一次及I_final纳入归属处理向量。有限工具不支持代数时保留人工审查，不声明通过。 | `ghg-product-2011`; `rics-wlca-2024` |
| vr_interfaces | 供应商、废物及承租活动 | 核验阶段组件所有权、供应商内容不重复、本征参考量闭合、实测外运处理所有者、燃料制冷剂库存平衡及出租承租物理责任，披露排除及未解决方法身份覆盖。 核验I/U/S空气及非排放损失证据、配对气体转移及燃料气体子量入账状态向量守恒。历史缺失、不明残差或实际处理不匹配保持不完整。 | `ghg-product-2011`; `rics-wlca-2024` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 作为确切限定租赁层投入占用者或物业研究，保留分层独立向量及来源期间。 |
| allowed_use | 物业及生命周期责任明确的情景特定租赁清单。 |
| excluded_use | 通用按租金或价值因子，不同空间土地车位期间间直接比较，自动代表全部承租人足迹，或仅凭碳来源声称完整生态LCA。 |
| required_metadata | 物业功能层；单元及场址唯一标识与几何边界；适用的实测使用面积、土地面积和停车容量；许可用途及混用拆分；业主或承租人及总租约链；裸地、主体、装修或附带运营状态；完整参考准入关闭日程及A_ref和质量履约证据；公用设施、维修、装修和寿命终结责任矩阵；参考及观察端点与时区夏令时处理；Q与截窗；空置及失约处理；原始资产尺度及寿命台账；供应商参考量与包含阶段；土地利用及影响方法范围 |
| required_quality_disclosure | 已做及跳过检查、未解决UUID行及支撑字段、供应商土地方法缺口、实测与模型阶段、分配残余台账、不确定性及功能可比性。 |
| update_trigger | 几何用途、租约义务、质量准入、供应商边界、资产寿命退役、表计土地基线、总租约或适用方法变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF pp.394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅支持本类纳入及相邻租赁买卖管理区分；不提供生命周期因子。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 温室气体核算中的服务功能参考、透明边界及分配原则；本文公式为作者核算恒等关系，不是来源强制租赁公式或经验因子。 |
| rics-wlca-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd ed. September 2023, Version 3 August 2024; PDF pp.26–29,35,44–45,210 (Figure2, sections3.1/3.6, TableP1). https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | 建成资产阶段及组件责任方组织方式。办公室出租承租表仅为示例，不作通用物业边界。不采用其默认寿命、因子、截断阈值，也不证明土地生态LCA完整。 |
