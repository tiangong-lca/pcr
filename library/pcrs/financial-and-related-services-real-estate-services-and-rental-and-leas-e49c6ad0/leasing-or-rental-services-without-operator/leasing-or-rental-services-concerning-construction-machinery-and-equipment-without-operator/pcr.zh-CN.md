---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-construction-machinery-and-equipment-without-operator
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 不配操作员的建筑及土木工程机械设备经营租赁服务

## 1. 范围与适用性

本跨品牌类别提供不配操作员的建筑及土木工程设备经营租赁，分类不取决于租赁时长。覆盖联合国完整子类：施工土方牵引机、平地机、压路机、推土机、挖掘机、前装载机、不含搭拆的脚手架、工地临时房及功能相当施工设备。不相容职责保留为分别限定的层；汇总设备小时不能证明功能等价。配操作员施工及纯融资租赁不属本服务。单售搭拆为另一施工服务；不得据此删除租赁套件可归属的准备、制造或运输。[un-cpc3-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-construction-machinery-and-equipment-without-operator |
| classification_refs | CPC:3.0:73122 |
| covered_products | 完整施工设备租赁类别，包括被动脚手架套件及工地临时房；动力与非动力层分别限定。 |
| excluded_products | 配操作员施工；融资租赁；单售脚手架搭拆；归于73129的一般住宿办公集装箱，临时房与集装箱模糊案例须语义审核。 |
| representative_product | 一项不配操作员、能力限定的施工租赁职责；品牌型号不定义类别。 |
| production_route | 原始制造或承继转租供应；准备部署；持续合格可用及实际使用；维修翻新；责任退役。 |
| market_state | 经营租赁、新及二手设备、全部有证据职责配置。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一项规定施工设备职责不配操作员的持续合同可用服务。 |
| How much | 1 Item(s)已声明服务包：一个合格职责供给1个经过小时；保留套件临时房原始尺寸及额定职责。Q计量固定小时合格服务包当量，不是质量、收入、事件数或发动机小时。 |
| How well | 达到声明安全功能能力、尺寸配置及验收要求；持续保留可用即使无动力工作也计量，失败暂停供给不计量。 |
| How long or cycle | 一个经过小时（3600秒）；W内实际裁剪区间，披露全部端点及时区。 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不配操作员的一小时合格施工设备租赁可用服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能分层; 额定能力及几何; 原始套件或临时房尺寸; 能源技术及化学体系; 职责质量及安全验收; 职责与资产替换ID; 承诺可用日程; 观察窗口及端点; 生命周期边界及未来义务; 供应参考及范围; 残余责任 |

数据集须声明全部必需限定信息。参考服务流身份未解决。物品数量计数明确固定3600秒服务包，不证明租赁服务身份，也不建立通用数量时间等价。不宣称官方时间属性链。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| duty_time | 参考产品 |  | h | 小时采用经过秒数/3600；区间左闭右开[start,end)，UTC时间戳保留原时区与偏移。裁剪至声明窗口W，包含实际闰日，不替代为365日年。Q为已声明3600秒服务包的Item(s)数量，以经过时长除3600秒每包形成，不是官方数量时间单位换算；归一化前Q须有限且大于0。 |
| asset_units | 资产供应卡片 |  | Item(s); kg; m2; h | 整资产原生N0为数量，不能是以kg表示的环境向量。记录实际完整配置；若供应R按质量计量则测净质量M，若按尺寸计量则保留原始套件面积或体积。按数量阶段份额形成B_count后，以实测原始整资产M或尺寸S_original换算供应原生B_kg=B_count*M或B_m2=B_count*S_original；数量供应采用B_count。对应R使用相同原始数量质量尺寸，不用目标面积。不设默认质量、寿命或原始尺寸。 |
| electricity_units | depot_power; use_power; repair_power |  | MJ | 实测kWh乘3.6得到MJ，对应已核验净热值支持链。该换算不证明电网组合或时间服务身份。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可追溯原始或承继设备、实际期初批次登记、剩余制造责任、持续职责及供应范围。 |
| starting_condition_role | 实物生命周期责任起始台账，不是免费上游截断。 |
| product_classification_scope | 联合国父类73/731/7312及完整73122；每施工功能保留为限定分层。 |
| recursive_input_rule | 同类别外购租赁记录原生服务B与已核验供应R及展开向量；追溯供应范围，仅在完整相容生命周期数据集处终止递归。未覆盖自有活动补计一次。 |
| upstream_dataset_requirement | 原始制造材料及相符配置、地域、技术和参考量；披露全部已含过程。缺失正供应为缺口。 |
| disclosure | 选定层、所有权及各使用期、W/Q、残余阶段、未来义务、分配驱动、范围排除、未解决身份及待处理。 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| physical_lifecycle | 所有过程 | 纳入可归属实物制造、原始运输、储存准备、实际增量设备使用（无论谁购燃料）、维护、零件替换、翻新、转移与终端义务。不按租金或资产价值分配。客户建筑、被移动土方或加工材料仅在其为独立客户产品时置于边界外；设备引起的燃料、磨损、排放及废物仍纳入。 | era-construction-2019; ghg-product-2011 |
| scope_strata | 类别及参考产品 | 将土方牵引、平整、压实、挖掘装载、施工登高动力工具、不含搭拆的脚手架套件和工地临时房保留为分别限定的层。声明额定能力或几何、能源技术、尺寸、职责质量及可用日程。2019年十种机器碳研究仅支持分解；仍纳入维护及后续使用期。一般住宿办公集装箱须独立进行73129范围审核；施工工地临时房仍纳入。 | un-cpc3-2025; era-construction-2019 |
| supplier_coverage | 所有清单行 | 每个资产职责切片选择自有整资产制造或外购租赁服务供应。须有供应范围矩阵、正且单位相容的R以及上游材料制造运输范围。未覆盖的实际活动补计一次；不重复已含零件、能源、电池、制冷剂、基础设施、废物处理及残余物。承继资产保留可追溯制造与剩余责任；二手价格不代表零制造。 |  |
| temporal_obligations | 资产；维护；退役 | 声明观察期间、完整已结束寿命或前瞻全寿命基准。仅期间观测是部分清单。全生命周期须有未来维护、电池、临时房脚手架替换及终端数量路线的证据，或显式不确定性与缺口。先将每项原生义务分配至全部责任受益者，再匹配Q；不得把全部退役只计入最后报告窗口。实际处理替换标记情景或登记有版本差额，不叠加两总量。 |  |
| conditional_routes | 维护；退役 | 卡片是具体候选，不是经验物料默认值。按配置证明发生或有证据的缺席；实际增加的材料、化学体系、施工设备类型、钢合金、涂层、玻璃、混凝土基础、处理或直采排放须新增原子卡及支持缺口。未覆盖的脚手架临时房耐久性、涂层、电气装配和终端路线为证据缺口，不是排除。未解决的正数量流阻断完整声明。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | 资产制造及取得供应 | required | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |
| logistics | 部署、储存与准备 | conditional | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |
| operation | 设备实物使用 | conditional | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |
| maintenance | 维护与翻新 | conditional | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |
| retirement | 废物保管与终端处理 | conditional | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |
| rental | 合格租赁可用服务 | required | 存在可归属实物活动时；无发生须证据 | 一个类型明确的原生阶段所有者 | Q Item(s);3600s/package |

### 过程：资产制造及取得供应（`assets`）

#### 输入

##### 产品流

###### 柴油施工牵引机（`tractor`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油施工牵引机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油施工牵引机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tractor)
  - 上限：max(H_tractor)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 tractor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油平地机（`grader`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油平地机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油平地机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grader)
  - 上限：max(H_grader)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 grader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油压路机（`roller`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油压路机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油压路机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_roller)
  - 上限：max(H_roller)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 roller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油履带推土机（`dozer`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油履带推土机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油履带推土机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_dozer)
  - 上限：max(H_dozer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 dozer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油液压挖掘机（`excavator`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油液压挖掘机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油液压挖掘机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_excavator)
  - 上限：max(H_excavator)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 excavator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油轮式前端装载机（`loader`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油轮式前端装载机；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油轮式前端装载机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_loader)
  - 上限：max(H_loader)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 loader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 整套镀锌钢脚手架套件（`scaffold`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有整套镀锌钢脚手架套件；须有精确配置、原始尺寸和供应范围。

- 选定流：整套镀锌钢脚手架套件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scaffold)
  - 上限：max(H_scaffold)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 scaffold
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢框架保温工地临时房（`hut`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有钢框架保温工地临时房；须有精确配置、原始尺寸和供应范围。

- 选定流：钢框架保温工地临时房
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hut)
  - 上限：max(H_hut)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 hut
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 木框架工地临时房（`timber_hut`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有木框架工地临时房；须有精确配置、原始尺寸和供应范围。

- 选定流：木框架工地临时房
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_timber_hut)
  - 上限：max(H_timber_hut)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 timber_hut
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电动曲臂施工升降平台（`lift`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有电动曲臂施工升降平台；须有精确配置、原始尺寸和供应范围。

- 选定流：电动曲臂施工升降平台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lift)
  - 上限：max(H_lift)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 lift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油施工发电机组（`generator`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有柴油施工发电机组；须有精确配置、原始尺寸和供应范围。

- 选定流：柴油施工发电机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_generator)
  - 上限：max(H_generator)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 generator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电动施工破碎锤（`breaker`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有电动施工破碎锤；须有精确配置、原始尺寸和供应范围。

- 选定流：电动施工破碎锤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_breaker)
  - 上限：max(H_breaker)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 breaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 无电池的充电式施工钻机（`drill`）

必须执行的数量推导：cp_assets及capital_phases形成以物品数量计原生归属B；除Q一次后按原始相容R做supplier_expansion一次。整资产已供零件不再当新购。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


为已声明施工职责取得或承继的自有无电池的充电式施工钻机；须有精确配置、原始尺寸和供应范围。

- 选定流：无电池的充电式施工钻机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_drill)
  - 上限：max(H_drill)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 drill
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不配操作员的液压挖掘机租赁（`subrent`）

必须执行的数量推导：用cp_subrent采集供应窗口内实际外购服务小时、供应正原始R及生命周期范围。直接归属服务不再分份额；共享服务以完整相容受益者驱动分配一次。B_service/Q一次再supplier_expansion一次。不应用capital_phases，不重复同一资产职责切片的自有制造。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


外购挖掘机转租，须声明供应者生命周期范围和参考量 R；其他外包层须另增具体卡片。

- 选定流：不配操作员的液压挖掘机租赁
- 流属性/单位：时间 / h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：`era-construction-2019`

### 过程：部署、储存与准备（`logistics`）

#### 输入

##### 产品流

###### 重型货车公路货运（`haul`）

必须执行的数量推导：用cp_logistics采集实际外购原生数量；仅未归属时应用native_owner。B/Q一次再以供应精确正R及互斥范围执行supplier_expansion一次。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


以t*km计实际外购重型货车载货交付回收或废物运输。须有供应书面范围，说明载货t*km向量是否已含可归属空载定位返回行程。保留这些行程记录；若已含，不再外购展开同一空驶。若未含，使用vehicle*km计量且R相符的empty_haul，或另有证据的自营车辆燃料路径；未知空驶覆盖保持缺口。

- 选定流：重型货车公路货运
- 流属性/单位：运输功 / t*km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_haul)
  - 上限：max(H_haul)
  - 单位：t*km
  - 基准：每参考流，按 qa_matched_records 独立核对 haul
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 重型货车空载返回运输（`empty_haul`）

必须执行的数量推导：cp_logistics记录实际正空车距离、相符车辆配置及以vehicle*km计的供应正R。仅共享时执行native_owner一次；B/Q后supplier_expansion一次。不把vehicle*km加入载货t*km，不重复供应已含空驶。未知供应单位或覆盖为明确缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅在载货供应明确不含可归属空载定位返回且实际外购相符空车运输服务时适用。原生B为实际归属空车vehicle*km；零载荷不使空驶为零。实际自营车辆燃料为另有证据的替代路径，不与同一外购服务叠加。

- 选定流：重型货车空载返回运输
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty_haul)
  - 上限：max(H_empty_haul)
  - 单位：vehicle*km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty_haul
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交流电（`depot_power`）

必须执行的数量推导：用cp_logistics采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


可归属堆场准备、清洗、储存、预订调度行政用电；排除供应者已含用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_depot_power)
  - 上限：max(H_depot_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 depot_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 乘用车运输服务（`participant_trip`）

必须执行的数量推导：用cp_logistics采集实际外购原生数量；仅未归属时应用native_owner。B/Q一次再以供应精确正R及互斥范围执行supplier_expansion一次。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅必要增量交接支持参与者出行；实际车辆距离与目的一次分配。人公里供应须有证据的载客率换算；不重复份额。

- 选定流：乘用车运输服务
- 流属性/单位：运输功 / vehicle*km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`era-construction-2019`

###### 自来水（`water`）

必须执行的数量推导：用cp_logistics采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


跨供应边界的实测清洗用水。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：设备实物使用（`operation`）

#### 输入

##### 产品流

###### 交流电（`use_power`）

必须执行的数量推导：用cp_operation采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际施工动力使用或临时房调温；分别记录耗用量及不可逆未用损失；无发生须有配置或记录。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_use_power)
  - 上限：max(H_use_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 use_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油（`diesel`）

必须执行的数量推导：用cp_operation采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际施工动力使用或临时房调温；分别记录耗用量及不可逆未用损失；无发生须有配置或记录。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 矿物润滑油（`lube`）

必须执行的数量推导：用cp_operation采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际施工动力使用或临时房调温；分别记录耗用量及不可逆未用损失；无发生须有配置或记录。

- 选定流：矿物润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lube)
  - 上限：max(H_lube)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lube
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 矿物液压油（`hydraulic`）

必须执行的数量推导：用cp_operation采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际施工动力使用或临时房调温；分别记录耗用量及不可逆未用损失；无发生须有配置或记录。

- 选定流：矿物液压油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hydraulic)
  - 上限：max(H_hydraulic)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hydraulic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 锂皂润滑脂（`grease`）

必须执行的数量推导：用cp_operation采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际施工动力使用或临时房调温；分别记录耗用量及不可逆未用损失；无发生须有配置或记录。

- 选定流：锂皂润滑脂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grease)
  - 上限：max(H_grease)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 grease
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 化石二氧化碳排入空气（`co2`）

必须执行的数量推导：用cp_operation及carbon_balance采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：化石二氧化碳排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2)
  - 上限：max(H_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲烷排入空气（`ch4`）

必须执行的数量推导：用cp_operation及carbon_balance采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：甲烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4)
  - 上限：max(H_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化碳排入空气（`co`）

必须执行的数量推导：用cp_operation及carbon_balance采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：一氧化碳排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co)
  - 上限：max(H_co)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化二氮排入空气（`n2o`）

必须执行的数量推导：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：一氧化二氮排入空气
- 流属性/单位：质量 / kg
- 数量规则：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_n2o)
  - 上限：max(H_n2o)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 n2o
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物排入空气（`nox`）

必须执行的数量推导：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。 本行以 kg NO2 当量计，仅采用一种报告路径。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：氮氧化物排入空气
- 流属性/单位：质量 / kg
- 数量规则：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nox)
  - 上限：max(H_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 小于2.5微米颗粒物排入空气（`pm`）

必须执行的数量推导：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际存在燃烧尾气或设备可归属扬尘；采用测量或经验证的发动机与负荷特定计算，不设通用排放因子。

- 选定流：小于2.5微米颗粒物排入空气
- 流属性/单位：质量 / kg
- 数量规则：用cp_operation的独立物种特定实测验证数据采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`era-construction-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm)
  - 上限：max(H_pm)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：维护与翻新（`maintenance`）

#### 输入

##### 产品流

###### 工程车辆充气轮胎（`tyre`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际轮胎配置的更换。

- 选定流：工程车辆充气轮胎
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tyre)
  - 上限：max(H_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢制履带链节（`track`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际钢履带修复。

- 选定流：钢制履带链节
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_track)
  - 上限：max(H_track)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 track
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 镀锌钢脚手架管（`tube`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际脚手架钢管替换，不重复整套原始供应内容。

- 选定流：镀锌钢脚手架管
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tube)
  - 上限：max(H_tube)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tube
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 胶合板脚手架踏板（`deck`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际平台踏板更换。

- 选定流：胶合板脚手架踏板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_deck)
  - 上限：max(H_deck)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 deck
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 工地临时房平板玻璃窗片（`glass`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际临时房玻璃更换。

- 选定流：工地临时房平板玻璃窗片
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_glass)
  - 上限：max(H_glass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 glass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 工地临时房矿物棉保温材料（`insulation`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际保温更换；核对原始临时房供应范围。

- 选定流：工地临时房矿物棉保温材料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_insulation)
  - 上限：max(H_insulation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 insulation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 磷酸铁锂电池包（`lfp`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


已证实磷酸铁锂化学体系及精确整包范围；电芯、外壳和电池管理系统只计一次。

- 选定流：磷酸铁锂电池包
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lfp)
  - 上限：max(H_lfp)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lfp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸起动电池（`lead`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


已证实铅酸起动配置。

- 选定流：铅酸起动电池
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lead)
  - 上限：max(H_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制冷剂R134a（`r134a`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


实际使用R134a的驾驶室或临时房设备；执行未用库存、安装充注及回收气体台账。其他制冷剂另增卡片。

- 选定流：制冷剂R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a)
  - 上限：max(H_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交流电（`repair_power`）

必须执行的数量推导：用cp_maintenance采集原生数量；耗用损失材料用stock_posting，电力用electricity_units；native_owner形成B。B/Q一次再supplier_expansion一次，不再分份额。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅自营翻新维修用电。外购维修使用前须增具体服务卡片并证明范围不重叠。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_power)
  - 上限：max(H_repair_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 1,1,1,2-四氟乙烷排入空气（`r134a_air`）

必须执行的数量推导：用cp_maintenance及refrigerant_ledgers采集原生直接基本流；归属一次为B再除Q一次。不作供应展开，不重复供应已含释放。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


从未用、安装或回收边界独立证明的R134a释放；每事件指定一个核算所有者。

- 选定流：1,1,1,2-四氟乙烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance`
- 来源：

### 过程：废物保管与终端处理（`retirement`）

#### 输入

##### 产品流

###### 钢分选及电弧炉重熔服务（`t_steel`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际相容废钢路线并闭合炉渣与粉尘去向。

- 选定流：钢分选及电弧炉重熔服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_steel)
  - 上限：max(H_t_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 危险防腐木材焚烧服务（`t_wood`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际与防腐剂相容的许可焚烧；覆盖灰渣和烟气处理。

- 选定流：危险防腐木材焚烧服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_wood)
  - 上限：max(H_t_wood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_wood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 磷酸铁锂电池包拆解及湿法冶金处理服务（`t_lfp`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际相符磷酸铁锂整包路线；闭合电解液、电子部件、外壳和残余物。

- 选定流：磷酸铁锂电池包拆解及湿法冶金处理服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_lfp)
  - 上限：max(H_t_lfp)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_lfp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸电池再生铅冶炼服务（`t_lead`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际铅酸路线；覆盖酸液、塑料及残余物去向。

- 选定流：铅酸电池再生铅冶炼服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_lead)
  - 上限：max(H_t_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物液压油真空蒸馏及加氢处理服务（`t_oil`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅限实际被真空脱水、真空蒸馏及加氢路线接收的矿物液压油进料。采集接收湿kg、含水率、游离水、乳化程度、添加剂、金属及卤素或PCB检测，并对照该供应者接收规范；不假定数值接收限值。供应R为同入口接收湿进料kg；若R按干油计，须实测水及固体换算并互斥追踪分离水去向。供应范围须闭合分离含油水、轻馏冷凝液及不凝气处理、富金属添加剂釜底物、废加氢催化剂和不合格产品。逐残余物指定实际下游所有者；供应已含不重复加，实际未覆盖者须原子卡或缺口。回收基础油采用已声明回收分配，不自动获得原生油替代信用。其他油处理、焚烧或乳化液路线须独立证据卡及身份。

- 选定流：废矿物液压油真空蒸馏及加氢处理服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_oil)
  - 上限：max(H_t_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物润滑油真空蒸馏及加氢处理服务（`t_lube`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅限实际被真空脱水、真空蒸馏及加氢路线接收的矿物润滑油；与液压油批次分开，除非经实测相容混批再进行一次细分。采集接收湿kg、水及游离水乳化含量、添加剂体系、金属和卤素或PCB检测及实际供应接收证据。R为接收湿进料kg；干油供应须以原始实测水及固体换算，不把移除质量重复加计。通过具名实际下游所有者闭合分离含油水、轻馏冷凝液及不凝气、富添加剂金属釜底物、废催化剂及不合格油。供应已含处理残余只计一次；未覆盖残余须具体原子卡或缺口。回收基础油不自动获避免产品信用。其他润滑油路线保留为独立证据候选，不当作零。

- 选定流：废矿物润滑油真空蒸馏及加氢处理服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_lube)
  - 上限：max(H_t_lube)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_lube
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废工程轮胎机械造粒服务（`t_rubber`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际轮胎路线，闭合钢丝、纤维和污染残余物去向。

- 选定流：废工程轮胎机械造粒服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_rubber)
  - 上限：max(H_t_rubber)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_rubber
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含油清洗废水混凝气浮压滤及活性污泥处理服务（`t_water`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


条件实际路线包括混凝絮凝、溶气气浮、污泥压滤及液相好氧活性污泥深度处理，须由实际回执证明该完整范围。采集湿进料kg、任何m3参考所需实测密度、总油及游离乳化份额、悬浮固体、溶解有机负荷、金属及实际进料接收检测。R为入厂湿废水kg，不是含油或干固体；匹配原始供应参考，不把所含污染物再次加入湿进料质量。明确回收游离油、气浮压滤泥饼、生物剩余污泥、废调理介质及最终出水的交接与下游所有权。供应范围须闭合泥饼污泥处置、油去向及出水处理排放；实际未覆盖残余或直接排水须新具体卡片基本流或明确缺口。仅气浮回执不证明后续液相深度处理或最终处置。其他分离、生物或焚烧路线须独立实际证据卡，不设笼统处理或回收信用。

- 选定流：含油清洗废水混凝气浮压滤及活性污泥处理服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_water)
  - 上限：max(H_t_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a制冷剂热销毁服务（`t_r134a`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际送销毁的R134a；回收再用为配对转移，不是本项外运。

- 选定流：R134a制冷剂热销毁服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_r134a)
  - 上限：max(H_t_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物棉受控填埋服务（`t_mineral`）

必须执行的数量推导：cp_retirement记录实际相容处理T，Q前归属于责任受益者；T/Q一次再以路线特定正R执行supplier_expansion一次。供应已含残余不重复加，未覆盖残余须新原子卡或缺口。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


仅实际已处理且相符的废物；实际许可矿物棉填埋，披露包容及渗滤液范围。

- 选定流：废矿物棉受控填埋服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_t_mineral)
  - 上限：max(H_t_mineral)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 t_mineral
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废碳钢（`w_steel`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际相容废钢路线并闭合炉渣与粉尘去向。

- 选定流：废碳钢
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_steel)
  - 上限：max(H_w_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 防腐处理废木材（`w_wood`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际与防腐剂相容的许可焚烧；覆盖灰渣和烟气处理。

- 选定流：防腐处理废木材
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_wood)
  - 上限：max(H_w_wood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_wood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂电池包（`w_lfp`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际相符磷酸铁锂整包路线；闭合电解液、电子部件、外壳和残余物。

- 选定流：废磷酸铁锂电池包
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_lfp)
  - 上限：max(H_w_lfp)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_lfp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸起动电池（`w_lead`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际铅酸路线；覆盖酸液、塑料及残余物去向。

- 选定流：废铅酸起动电池
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_lead)
  - 上限：max(H_w_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物液压油（`w_oil`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际收集液压油路线须相符污染物及含水量。

- 选定流：废矿物液压油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_oil)
  - 上限：max(H_w_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物润滑油（`w_lube`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际收集矿物润滑油路线须相符污染物。

- 选定流：废矿物润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_lube)
  - 上限：max(H_w_lube)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_lube
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废工程充气轮胎（`w_rubber`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际轮胎路线，闭合钢丝、纤维和污染残余物去向。

- 选定流：废工程充气轮胎
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_rubber)
  - 上限：max(H_w_rubber)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_rubber
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含油清洗废水（`w_water`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际湿废水路线；实测湿体积或质量区别于所含油与固体；须闭合污泥去向。

- 选定流：含油清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_water)
  - 上限：max(H_w_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 待销毁的回收R134a（`w_r134a`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际送销毁的R134a；回收再用为配对转移，不是本项外运。

- 选定流：待销毁的回收R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_r134a)
  - 上限：max(H_w_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物棉保温材料（`w_mineral`）

必须执行的数量推导：cp_retirement实测原生废物外运D；waste_ledger仅核对交接。D/Q可披露每参考废物，不进入supplier_expansion或基本流和。处理有独立实际T卡。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


维修或最终退役的实测实际外运；实际许可矿物棉填埋，披露包容及渗滤液范围。

- 选定流：废矿物棉保温材料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_w_mineral)
  - 上限：max(H_w_mineral)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 w_mineral
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合格租赁可用服务（`rental`）

#### 输出

##### 产品流

###### 不配操作员的一小时合格施工设备租赁可用服务包（`rental_output`）

必须执行的数量推导：1 Item(s)参考输出且时长固定3600秒；cp_rental用availability_q形成Q。参考输出不是清单负担或供应展开项。

原始采集及归一化条件：每参考流；原生记录匹配固定小时服务包数量Q


参考量1 Item(s)：一个精确3600经过秒的已声明合格职责服务包；不足整包按此固定时长折算份额。Q由cp_rental形成。

- 选定流：不配操作员的一小时合格施工设备租赁可用服务包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_rental`
- 来源：
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| duty_union | rental_output | 逐项承诺职责d，将原设备与替代设备供给且持续合格的区间取并集，再与W求交。同一职责的重叠备用设备只形成一个输出。同一实物资产不得满足同时不相容承诺；核对资产时隙与能力。独立同时设备职责分别计量。Q=sum_d length_seconds(union 合格区间 intersect W)/(3600秒每声明服务包)，单位Item(s)。出租、在场、发动机开启和实际工作小时为不同记录变量，不得静默替代Q。失败、取消或暂停职责不产出，但其负担及闲置池仍须核算。 |  |
| native_owner | 所有清单行 | 每事件有一个类型明确的所有者：原始数量→原生单位换算→一次互斥归属→原生B→一次B/Q。直接或已归属记录不再分份额。正共享池采用所有受益者、失败工作及闲置能力的完整有限非负驱动；零池不做除法。正池缺分母即未解决。已归属供应数量不得再次按行程、载客率或份额分配。 | ghg-product-2011 |
| capital_phases | 资产供应卡及未来义务 | 阶段开始同时冻结原生原始量N0、剩余无量纲比例f_p和单位相容剩余能力C_p。原生B_target=N0*f_p*d_target/C_p；要求N0、R、C_p有限且正，0<=f_p<=1，互斥完整有限非负驱动之和不超C_p，包含闲置失败且目标不超能力。不得将供应环境向量换算为N0。阶段结束剩余f_next=f_p-sum(本阶段B)/N0；扣除所有本阶段分配，不重复扣先前历史。寿命修订采用带版本全历史重述，或守恒残余与新冻结能力；提前退役须分派残余责任，不得消失或自动给回收信用。 |  |
| no_avoided_credit | 所有过程 | 采用披露回收边界及实际交接的归属清单。回收产品不自动为负负担；不假定每个租客都会买新机器。跨寿命与供应者核对全部退回及剩余负担责任。仅比较功能、能力、质量、使用剖面及生命周期范围相容的结果。 | era-construction-2019; ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | 资产取得与残余台账 | 资产护照、供应范围及阶段台账 | 序列号；配置；原始N0；实测质量尺寸；制造记录；供应R及向量；先前登记；阶段日期；f_p；C_p；受益者及闲置d | 追溯整资产范围，必要时称量相同配置；核对原始制造及每阶段；从维护状况批准记录与实际可用日程采集能力。 交付前必须执行的推导及核对：仅自有承继实物资产；外购租赁服务用cp_subrent并跳过本协议。以原生单位应用capital_phases一次；供应向量在B/Q之后展开；整资产R不缩为目标套件面积。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; m2; h | 每次取得、转移与阶段变化 | 全部使用期与责任阶段 | 自有承继资产及全部使用者 | 每参考流 | 原始护照、秤、阶段批准、完整驱动及守恒台账 |
| cp_subrent | assets | 外购挖掘机服务 | 转租合同、服务验收及供应参考台账 | 供应合同事件ID；挖掘机序列号；合格外购服务小时；服务单位；供应窗口端点；原始R及V；生命周期范围；已含制造使用空驶运输；全部受益者及闲置失败驱动；已归属状态；资产职责切片ID | 采集前区分外购服务与自有承继资产取得；用实际验收合格区间核对合同服务、供应参考和范围。 交付前必须执行的推导及核对：直接服务直接形成B_service。共享服务以完整有限相容驱动执行native_owner一次；正池须正分母。B_service/Q后supplier_expansion；不得应用capital_phases或N0，不计同切片自有制造。不得把供应小时静默等同目标服务包数量。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | h; Item(s); s | 每服务事件及供应参考变化 | 实际外购服务窗口与相符目标W | 外购租赁供应者及全部服务受益者 | 每参考流 | 服务验收、时间戳、供应R单位范围、无重叠资产切片台账及完整驱动 |
| cp_logistics | logistics | 运输、电力及水 | 地磅、行程日志及公用计量 | 事件ID；载荷kg；载货行程km；空车行程km；载货供应空驶覆盖声明；空驶服务R单位车辆配置；空驶所有者及重叠供应事件ID；车辆km；人km；载客率；行程目的份额；空载返回；全部受益者载荷；表期初期末；堆场闲置；体积计量时的水密度 | 核对联单、每段行程和供应运输范围；读取计量，先分离直接计量使用再分配堆场残余池。 交付前必须执行的推导及核对：仅在相符运输参考下以人公里=车辆公里*实际载客率换算，行程目的归属一次。原生t*km=载荷kg/1000*km；完整载荷分配一次。空驶B独立实测为vehicle*km，不是零载荷t*km。仅载货供应范围未含时展开empty_haul；已含则仅保留空驶记录而不再次展开。不对不同原生单位求和，分别展开后才对环境向量相加。kWh乘3.6一次；用native_owner；B/Q后供应展开。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | t*km; vehicle*km; passenger*km; kg; MJ; kWh | 每段行程及计量区间 | 窗口及关联生命周期运输 | 堆场与车辆全部受益者 | 每参考流 | 联单、地磅、GPS、账单、仪表校准及范围矩阵 |
| cp_operation | operation | 实物使用、耗材及排放 | 远程日志、油箱批次台账及尾气记录 | 资产事件；职责；工作在场开启闲置秒数；计量kWh；燃料批次期初收入退回期末；先前上游登记；燃烧量；泄漏；氧化碳；CH4及CO和残碳；捕集CO2或kgC；尾气质量 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 不论燃料付款方读取实际设备记录；区分活动状态；核对库存批次和子批先前登记；用实测尾气或有源发动机负荷因子并披露不确定性。 交付前必须执行的推导及核对：应用stock_posting及carbon_balance；直接原生排放B/Q且不供应展开。燃料供应、实际燃烧及废损保持不同。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 按来源核对各股净排放与同边界总量。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | s; h; kg; kgC; kgCO2; kWh; MJ | 每事件、批次及计量期间 | 观察窗口及单独标记未来使用 | 全部资产及责任使用者供应者池 | 每参考流 | 校准、油箱票据、交接、登记谱系、发动机因子来源及碳核对 |
| cp_maintenance | maintenance | 修理、电池及R134a | 工单、零件护照及三类制冷剂台账 | 资产事件；零件质量化学体系；范围；先前登记；未用气瓶期初外收入毛发料未用退回期末及独立证明气瓶空气损失和非排放气瓶外运；暂存期初毛发料收入实际充注未用退回期末及独立证明搬运空气损失和非排放搬运外运；安装期初实际充注直接外充回收再用带充注设备进出回收期末及独立证明空气损失和独立证明安装非排放外运；回收期初收入再用外运期末及独立证明空气损失和独立证明其他回收非排放损失；每外运损失独立实测kg互斥目的地及事件ID；气瓶暂存安装回收的配对转移ID与目的地回执ID | 检查零件及整电池范围；逐未用安装回收边界及每损失采集独立称量服务原始记录；先用退回暂存核对毛发料，再确定实际充注。 交付前必须执行的推导及核对：应用refrigerant_ledgers及stock_posting；直接释放唯一所有者r134a_air。条件未来替换用temporal_obligations；外购零件B/Q后展开一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; MJ; kWh | 每次维修及转移 | 窗口、先前登记历史与未来义务分开 | 全部维护层及生命周期受益者 | 每参考流 | 化学护照、校准秤、工单、配对转移、独立损失记录；不把无法解释残差归为空气 |
| cp_retirement | retirement | 外运及实际处理 | 废物交接、称重票及处理回执 | 废物ID；化学体系；产生G；期初S0；外运D；期末S1；处理T；退回；接收者；处理路线及单元操作；供应进料接收和水固体基准；油化学添加剂金属卤素检测；原始湿干或m3的R及密度；具名残余数量目的地下游所有者；供应已含残余闭合；湿质量及含油量；情景版本及先前登记 | 实测实际外运并独立取得路线特定处理证据。以同一采样交接切口跟踪临存、湿废水及所含污染物。核对实际单元操作及进料接收；验证具名分离水冷凝液釜底物催化剂和气浮泥饼生物污泥出水的范围及下游所有者。这些为作者条件候选，不是来源推导技术默认；其他实际路线须另列卡及缺口。 交付前必须执行的推导及核对：使用waste_ledger；D为主，库存平衡只核对不再次调整D。仅实际T驱动处理展开；残余原生义务在Q前分配。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; m3 | 每次外运与处理事件 | 生命周期责任匹配选定窗口 | 每项实际具体废物及下游接收者 | 每参考流 | 外运证据不要求处理完成；另存实际T回执及残余去向；标记待处理缺口情景 |
| cp_rental | rental | 合格租赁输出 | 合同职责名册、交接与替代可用记录 | 职责ID；承诺功能能力尺寸；质量验收；窗口；UTC及本地端点；暂停失败；资产序列与替换ID；实际合格区间；实物能力冲突 | 采集承诺时隙、交接、安全质量验收及持续维持可用；逐资产核对全部承诺。仅租赁发票或发动机小时不足。 | s; h | 每区间及替换 | 窗口W含实际日历及闰日 | 全部承诺职责及实物资产指派 | duty_union以明确3600秒服务包数量形成Item(s)的Q；不由事件数换算，不重复资产时间。失败闲置负担保留在原生所有者池。 | 合同、验收、日程远程记录及冲突解决证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_q | rental_output | Q=sum_d elapsed_seconds(union 合格职责区间 intersect W)/(3600秒每声明服务包)，单位Item(s)；资格及实物冲突检查用duty_union。Q计数固定时长维持可用服务包，实际能源工作小时另列。缺失或零Q阻断归一化但保留B。 | cp_rental; W | Q |  |
| stock_posting | diesel; lube; hydraulic; grease; r134a; 维护产品行 | 逐批核对期初+外收入+内收入=实际使用+未用退回+非排放外运+空气损失+期末+内发料。新上游原生B覆盖此前未登记且实际耗用的子量，加此前未登记的不可逆未用损失废弃。已登记期初与回收批次继承负担，不再造新制造。部分使用只登记耗用损失子量，未动未登记余额随转移保留。已扣未用退回不再计输出信用；实际燃烧排除泄漏废物。 | cp_operation; cp_maintenance | 原生B及继承向量台账 |  |
| carbon_balance | co2; ch4; co | 燃料碳输入=氧化为CO2的碳+CH4中碳+CO中碳+其他尾气碳+非空气残余碳。计算毛CO2时仅将氧化为CO2的碳乘44/12；捕集按独立实测kgCO2或kgC*44/12扣除。实测净尾气不再次扣捕集。完全氧化须证据，不能同时存在无法解释的额外含碳尾气。NOx、N2O及PM使用独立特定测量因子。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_operation | 直接原生空气B |  |
| refrigerant_ledgers | r134a; r134a_air; w_r134a; t_r134a | 未用气瓶U0+外收入+未用退回=毛发料+U1+独立证明气瓶空气损失+非排放气瓶外运。暂存G0+毛发料=实际库存充注+未用退回+G1+独立证明搬运空气损失+非排放搬运外运。毛发料及未用退回为这两个互斥未用子台账之间的配对内转；合并未用库存为U+G，不把内部退回视为新外收入。每事件一个所有者。安装I0+实际库存充注+直接外充+回收再用+带充注设备流入=I1+回收+带充注设备流出+独立安装空气损失+非排放安装外运。回收R0+回收收入+外部回收收入=R1+再用+外运+独立回收空气损失+其他独立证明非排放损失。所有内转配对；外运项按目的互斥，不重复其他损失。r134a_air唯一核算三个台账的直接释放。无法解释残差为缺口，不当作空气。已登记气体转移不产生新制冷剂制造；直接外充使用互斥批次登记。 | cp_maintenance; cp_retirement | 配对气体台账及原生B |  |
| waste_ledger | w_steel; w_wood; w_lfp; w_lead; w_oil; w_lube; w_rubber; w_water; w_r134a; w_mineral; t_steel; t_wood; t_lfp; t_lead; t_oil; t_lube; t_rubber; t_water; t_r134a; t_mineral | 逐具体废物S0+G+收入=实测外运D+S1+有独立证据的其他输出损失。D作为不变交接台账。实际T可滞后D；单列未完储存与接收者库存。仅T及供应正R选择相符路线向量一次，不展开D。湿废水包含油及固体；不得将所含质量再次加入湿处理量。实际未覆盖污泥、灰、酸、渣须具体子卡或明确缺口。情景T单独标记，直到被实际替换。 | cp_retirement | D台账、T原生处理B及缺口 |  |
| supplier_expansion | 全部外购产品与实际处理输入 | 仅采用Q后展开：I_supplier=sum_j ((B_j/Q)/R_j)*V_j，j为互斥外购产品；加sum_k ((T_attributed_k/Q)/R_k)*V_k，k为实际自有处理。B_j和T_attributed为归属后的原生数量；V为正且单位相容原始参考R的供应环境向量。整资产R采用原始尺寸数量，不是出租份额。不得反演V获得B或再次对已展开I除Q。 | B; Q; R; V; cp_assets; cp_subrent; cp_logistics; cp_operation; cp_maintenance; cp_retirement | I_supplier |  |
| typed_inventory_sum | 所有清单行 | I=I_supplier+E_attributed/Q+H_total_attributed/Q+H_already_per_reference。E为直采基本流向量，不做供应展开。H_total为对此Q可归属且已展开但未归一总量；H_already_per_reference已按完全相容当前参考归一，不再除。未知继承基准为未解决。供应已含基本流及处理不进入E与自有处理和。参考输出及废物D台账不是负担项。按披露范围另加前瞻标记义务，完整寿命结果前替换核对情景。 | I_supplier; E; H_total_attributed; H_already_per_reference; Q | I |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity | 所有行 | 空UUID与未解决支持须披露。构建可用数据集前重新核验官方精确身份、属性单位及供应相容性；数量UUID不能证明租赁小时身份。 | cp_assets、cp_subrent、cp_logistics、cp_operation、cp_maintenance、cp_retirement、cp_rental记录及范围核对 |
| no_defaults | 所有过程 | 采集配置特定质量、尺寸、能力、寿命、维护、使用及路线数据；不规定来源样机默认值。检查包括临时房脚手架的全分层范围；缺失原始方法或供应数据须明确。 | cp_assets、cp_subrent、cp_logistics、cp_operation、cp_maintenance、cp_retirement、cp_rental记录及范围核对 |
| scope_quality | 全部记录 | 每原生事件有唯一所有者、时间戳、过程、先前登记状态和来源；量化不确定性及供应截断。仅在功能层及实物职责规格相符时比较；分别报告跳过条件与待处理。 | cp_assets、cp_subrent、cp_logistics、cp_operation、cp_maintenance、cp_retirement、cp_rental记录及范围核对 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| reference_complete | 参考产品及rental_output | 核验功能、能力几何、质量、起止及W；Q有限且正；解决职责并集及实物冲突。参考身份或限定信息缺失意味着参考不完整，不是获批可用数据集。 |  |
| conservation_check | 所有清单行 | 审核原始原生B/Q/I各类型阶段、供应R及完整范围、资本残余本阶段闲置守恒、库存先前登记、三类制冷剂台账和碳去向。每cp_*链接解析至过程所有者。所有条件缺席须证据，额外实际流须有卡片。 |  |
| coverage_disclosure | 数据集结果 | 报告接受输入、已做跳过检查、错误警告及完整性。人工审核、未来义务缺失、未知Q、供应路线或残余责任阻断完整全寿命声明。计量检查不建立语义批准。 |  |
| verify_fossil_origin | co2 | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_nox_basis | nox | 拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 限定施工设备租赁生命周期清单，声明分层及时间范围。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在披露清单基准及质量下作相容职责特定施工设备服务建模。 |
| excluded_use | 无限定跨设备比较；配操作员施工产出；融资租赁；无支持的二次使用零负担或避免制造回收信用。 |
| required_metadata | 功能分层; 额定能力及几何; 原始套件或临时房尺寸; 能源技术及化学体系; 职责质量及安全验收; 职责与资产替换ID; 承诺可用日程; 观察窗口及端点; 生命周期边界及未来义务; 供应参考及范围; 残余责任 |
| required_quality_disclosure | 来源角色、含脚手架临时房的原始缺口、身份、供应范围、前瞻义务、残余所有权、不确定性、已做跳过检查及处理状态。 |
| update_trigger | 设备配置化学体系、职责窗口、供应R范围、寿命能力、残余登记、维修处理证据变化。 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30 June2025, PDF396-399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整父叶纳入排除，含被动脚手架临时房及集装箱区别；不作定量LCA权威。 |
| era-construction-2019 | literature | Research report Carbon footprint of construction equipment. ERA/CNG/SGS Search/CE Delft,2019, PDF5-7 (printed8-13). https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | 十种样机仅碳生命周期分解及不同使用含义。不采用维护后续寿命排除、数值质量寿命使用率或避免回收信用。不宣称脚手架临时房特定经验方法覆盖。 |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard,2011, PDF29-32,37-40,64-65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 产品温室气体功能参考及生命周期分配原则，不是全影响LCA证据。详细PCR职责并集、阶段库存处理代数为作者采集规则，不是该来源强制数值公式。 |
