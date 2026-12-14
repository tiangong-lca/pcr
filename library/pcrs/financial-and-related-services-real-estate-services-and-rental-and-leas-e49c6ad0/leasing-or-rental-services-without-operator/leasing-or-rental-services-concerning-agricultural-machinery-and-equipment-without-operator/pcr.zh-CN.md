---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-agricultural-machinery-and-equipment-without-operator
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 不配备操作员的农业机械和设备经营租赁服务

## 1. 范围与适用性

本 PCR 跨供应商、品牌及型号覆盖不配备操作员的农业机械和设备经营租赁。拖拉机和农具、种子播种和秧苗移栽、收获、作物耕作及分选机械均保留在本类。不同功能和能力须分别声明分层；七张候选资产卡展示具体配置，并非将本类限制于七种设备。新观察到的配置须补具体卡、兼容供应及证据，而不是排除。排除融资租赁、割草机租赁及配农业操作员的农机供应 [un-cpc3-2025]。

参考功能为维持租赁可用性，不是田间作业、作物产量或操作员服务。资产生产及归属服务活动仍是实体负担。下述公式为本文编写的采集及核算规则；外部来源支持分类、一般功能单位、生命周期及分配原则和拖拉机记录拆分，不证明这些具体代数公式或数字默认值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-agricultural-machinery-and-equipment-without-operator |
| classification_refs | CPC 3.0:73121 |
| covered_products | 跨供应商不配操作员的农机及设备租赁；本类内动力、自走、悬挂、牵引和固定农业配置 |
| excluded_products | 融资租赁（71152）；割草机租赁（73270）；配操作员农业服务（86119）；建筑用途农机设备租赁；设备销售；作物产出 |
| representative_product | 明确选定功能分层中一个合格农机职责租赁可用性单元；不存在通用代表拖拉机 |
| production_route | 原始资产供应 → 准备交付 → 维持职责可用性及归属使用 → 返还维护 → 退役处理责任 |
| market_state | 不配操作员的经营租赁；维持实际配置，明确客户能源及牵引责任 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不配操作员供应已声明农业机械功能及配置，达到承诺职责就绪状态 |
| How much | 一个计数服务量子：一个独立承诺农机职责可用 3600 实际秒；Q 中累积小数量子 |
| How well | 合同特定额定能力、作物及任务兼容性、附件、机械就绪、安全及验收状态；不同功能分层不能互换 |
| How long or cycle | [T0,T1) 内实际左闭右开合同职责区间，按实际秒计；故障及暂停从 Q 排除但保留负担 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一小时农机租赁可用性单元 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 农机功能分层; 实际原始资产配置及连接; 额定能力与质量; 职责位与替换政策; 合同及观察期间 UTC 起止边界; 动力牵引及客户使用责任; kg/件转换所需原始实测质量; 供应范围与原生参考; 寿命容量阶段与分配政策; 观察完成或前瞻时限; 维护退役义务群体; 运行负载与实际燃料组成; 地区及数据期间 |

每项限定信息均须在前景包声明。数量支持仅用于已命名服务量子；它不证明未解决参考产品流，不建立普适物品与小时等效，也不允许用 kg、公顷或产量替代。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| mu_reference | 参考服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个物品是明确定义的一小时可用性服务量子，不是一台设备，也不是物品与时间的普适恒等。Q=合格职责秒数总和/每量子 3600 秒；保留小数量子，Q 有限且大于 0。Q 未知或为零禁止归一化结果。 |
| mu_time | 职责区间 | 实际持续时间；支持 UUID 未解决 | s; h | 使用 UTC 时刻并保留原始时区，采用左闭右开 [start,end) 端点并裁剪至 [T0,T1)。按实际秒数表示公历闰日及夏令时变化；不得假设每月 30 天或每年 365 天。计费天数、发动机小时、田间公顷数及作物吨数不得自动转换为 Q。 |
| mu_energy | 电力及原生单位转换 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测 kWh 以 3.6 换算为 MJ；不推定燃料热值因子。体积与质量换算须有实际液体密度、温度及组成；原始农机 kg/件转换须有完整配置实测质量 M。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原始农机制造、原始在机部件及原始场站建造，具有记录的供应边界；再用资产保留历史 |
| starting_condition_role | 可审计上游起始条件，不是无负担所有权或零负担期初存量 |
| product_classification_scope | 不配操作员的完整农机租赁类别，明确功能分层及分类排除 |
| recursive_input_rule | 购入同类别租赁作为具有准确参考、范围及唯一责任方的继承服务；防止循环，并避免与自有原始资产份额、使用或维护重叠 |
| upstream_dataset_requirement | 原始兼容 V,R，保留原生维度、配置及覆盖矩阵；来源基准未知保持未解决 |
| disclosure | 声明服务及使用模块、实际时限、资本品和闲置阶段、供应内含范围、未来义务、排除及每个分层特定缺失投入、排放或处理 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| sb_category | 租赁边界 | 跨供应商和品牌覆盖本类全部农机功能，按拖拉机或农具、播种或移栽、收获、作物耕作及分选职责、动力或牵引配置、额定功能和能力及服务质量分层。排除融资租赁、割草机租赁及配操作员的农业服务；租赁期限不改变分类。 | un-cpc3-2025 |
| sb_lifecycle | 资产及服务生命周期 | 包括原始农机制造、必要设施、运输调位、准备清洗、归属运行或牵引动力、维护、更换及寿命终结义务。本文租赁核算纳入核心农机资本品，尽管所引 GHG 方法允许部分资本品排除；不采用其允许性排除和通用最短时限。完整供应向量替代已覆盖部件、能源或处理卡，不得重复叠加。 | ghg-product-2011; inrae-tractor-lci-2024 |
| sb_use | 客户及农业活动 | 分别声明核心租赁服务及归属的农机使用模块，并为事件指定唯一责任方。客户供油或牵引电力不得自动视为零：按声明责任纳入实测使用，或明确为未建模下游活动并禁止宣称完整使用边界。作物种子、肥料、农药施用、作物生长、土壤碳及一般耕地利用属于作物生产功能，不得整体归给租赁；仍须评估农机造成的溢出、扬尘和耗材。不推定作物产量或土壤固碳抵扣。 | un-cpc3-2025 |
| sb_scope_time | 时间及证据范围 | 明确区分观察期间、已完成完整寿命及前瞻完整生命周期。仅有观察记录不能证明未来维护、更换或退役；须采集原始预测和不确定性，否则保留缺口。拖拉机来源仅为一种配置及情景清单，不能证明全类租赁。其他配置仍在范围内；宣称完整前须补充具体卡及证据。 | inrae-tractor-lci-2024 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rental | 租赁履约与替换 | required | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | Q |
| assets | 原始农机与资本品供应 | required | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| logistics | 交付与返还运输 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| operation | 归属的农机能源与运行 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| maintenance | 清洗、维护与更换 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| refrigerant | 有条件的驾驶室制冷剂管理 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| endoflife | 退役及实际废物处理 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |
| admin | 租赁支持设施与管理 | conditional | 全部类别数据集；具体交换以实际发生为条件 | 前景过程；供应内含活动排除一次 | 匹配 Q 的原生归属 B |

各卡是有条件的具体候选，不是封闭清单。即使数据不可得仍须评估实际必要过程。逐行记录发生或有证据缺席、供应内含及身份状态；对其他实际资产、材料、排放或路线逐项增加具体行。下述所有 cp_* 均由卡所属过程拥有。

### 过程：租赁履约与替换 (`rental`)

#### 输出

##### 产品流

###### 一小时农机租赁可用性单元 (`rental_output`)

仅记录命名过程及边界中的本项实际交换。 唯一参考输出为 1 Item(s)，按 q_output=Q/Q 得到一个明确定义的服务单元，表示一项合格承诺供应职责持续 3600 实际秒；包括有效替换，但不得重复计算同一职责。它不是未限定的设备台数。

- 选定流: 一小时农机租赁可用性单元
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_rental`
- 来源: `un-cpc3-2025`

### 过程：原始农机与资本品供应 (`assets`)

#### 输入

##### 产品流

###### 农用轮式拖拉机 (`tractor`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农用轮式拖拉机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 铧式犁 (`plough`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 铧式犁
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 农用播种机 (`seed_drill`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农用播种机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 秧苗移栽机 (`transplanter`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 秧苗移栽机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 联合收割机 (`harvester`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 联合收割机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 作物行间中耕机 (`cultivator`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 作物行间中耕机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

###### 农作物光学分选机 (`sorter`)

必须执行的数量推导：以存在该实际配置为条件。按 cr_capital 得到原生量 B=N0*f*d/C；N0 为实测原始资产件数，绝不是环境清单向量。供应方参考量 R 必须匹配完整原始配置；按 kg 给出的供应数据须使用该原始设备实际质量 M，不得使用分配后质量或样本拖拉机质量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农作物光学分选机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源: `inrae-tractor-lci-2024`

### 过程：交付与返还运输 (`logistics`)

#### 输入

##### 产品流

###### 农机公路货运服务 (`road_freight`)

必须执行的数量推导：采集实际装载农机质量及逐段里程，归属装载行程 B=sum(m_t*km)。空驶调位只能按选定供应参考及记录的行程分配纳入，不得再次乘装载份额。自行行驶在运行过程中记录能源和排放，同一移动不得再叠加该货运向量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农机公路货运服务
- 流属性/单位: 货物运输（质量*距离） / t*km
- 数量规则: 采集实际装载农机质量及逐段里程，归属装载行程 B=sum(m_t*km)。空驶调位只能按选定供应参考及记录的行程分配纳入，不得再次乘装载份额。自行行驶在运行过程中记录能源和排放，同一移动不得再叠加该货运向量。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_road_freight)
  - 上限：max(H_road_freight)
  - 单位：t*km
  - 基准：每参考流，按 qa_matched_records 独立核对 road_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：归属的农机能源与运行 (`operation`)

#### 输入

##### 产品流

###### 化石柴油 (`diesel`)

必须执行的数量推导：按批次 cr_stock 得到原生购入供应量 B；燃烧量独立记录，排除溢出、回收燃油及未燃残余。实际混合燃料须增设组成特定的供应卡。无动力农具不得虚构直接燃油；按实测连接、负载和时间以唯一责任方记录其归属的牵引能源。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 化石柴油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交流电 (`operation_electricity`)

必须执行的数量推导：计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 / MJ
- 数量规则: 计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_operation_electricity)
  - 上限：max(H_operation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 operation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 质量分数 32.5% 尿素水溶液 (`urea_solution`)

必须执行的数量推导：SCR 试剂存在时采集实际组成并执行 cr_stock；不得默认采用样本数据中相对柴油的百分比。尿素产生的尾气碳具有独立碳输入，不得在柴油碳平衡中丢失。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 质量分数 32.5% 尿素水溶液
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_urea_solution)
  - 上限：max(H_urea_solution)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 urea_solution
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 排入空气的化石二氧化碳 (`fossil_co2`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的化石二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的化石甲烷 (`methane`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的化石甲烷
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_methane)
  - 上限：max(H_methane)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 methane
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的一氧化二氮 (`nitrous_oxide`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的一氧化二氮
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nitrous_oxide)
  - 上限：max(H_nitrous_oxide)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nitrous_oxide
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的化石一氧化碳 (`carbon_monoxide`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的化石一氧化碳
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carbon_monoxide)
  - 上限：max(H_carbon_monoxide)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 carbon_monoxide
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的氮氧化物 (`nitrogen_oxides`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。 本行以 kg NO2 当量计，仅采用一种报告路径。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的氮氧化物
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nitrogen_oxides)
  - 上限：max(H_nitrogen_oxides)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nitrogen_oxides
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的粒径小于 2.5 微米颗粒物 (`pm25`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的粒径小于 2.5 微米颗粒物
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25)
  - 上限：max(H_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的粒径 2.5 至 10 微米颗粒物 (`pm_coarse`)

必须执行的数量推导：按实际配置、运行负载、小时数、空气区室和方法采集归属的实测尾气或非尾气量。采用模型时须取得适用的原始物种特定因子；本文不提供因子。化石 CO2 执行 cr_carbon；粒径区间不重叠，田间扬尘及其他已观察污染物须增设具体卡或列明缺口。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的粒径 2.5 至 10 微米颗粒物
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm_coarse)
  - 上限：max(H_pm_coarse)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm_coarse
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：清洗、维护与更换 (`maintenance`)

#### 输入

##### 产品流

###### 交流电 (`workshop_electricity`)

必须执行的数量推导：计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 / MJ
- 数量规则: 计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_workshop_electricity)
  - 上限：max(H_workshop_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 workshop_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 工艺用水 (`water`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 工艺用水
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油发动机润滑油 (`engine_oil`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 柴油发动机润滑油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_engine_oil)
  - 上限：max(H_engine_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 engine_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 矿物液压油 (`hydraulic_oil`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 矿物液压油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`

###### 柴油机机油滤芯 (`engine_filter`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 柴油机机油滤芯
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_engine_filter)
  - 上限：max(H_engine_filter)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 engine_filter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 子午线农用轮胎 (`tyre`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 子午线农用轮胎
- 流属性/单位: 物品数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`

###### 淬硬钢中耕齿 (`tine`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 淬硬钢中耕齿
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`

###### 铅酸启动蓄电池 (`lead_battery`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 铅酸启动蓄电池
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`

###### 磷酸铁锂动力电池包 (`lfp_battery`)

必须执行的数量推导：以实际消耗或更换发生为条件，按 cp_maintenance 和 cr_stock 采集型号、化学组成、尺寸、数量、事件及先前入账状态。原始农机向量已包含的初装部件不得再次作为新更换件。不得复制样本更换间隔或寿命更换次数。电池包、电芯、外壳和电子部件范围必须与供应及后续处理匹配；其他化学组成保留为独立候选或缺口。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 磷酸铁锂动力电池包
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`

#### 输出

##### 废物流

###### 废发动机润滑油 (`spent_engine_oil`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废发动机润滑油
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_engine_oil)
  - 上限：max(H_spent_engine_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_engine_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物液压油 (`spent_hydraulic_oil`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废矿物液压油
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_hydraulic_oil)
  - 上限：max(H_spent_hydraulic_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_hydraulic_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废柴油机机油滤芯 (`spent_filter`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废柴油机机油滤芯
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_filter)
  - 上限：max(H_spent_filter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_filter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废子午线农用轮胎 (`spent_tyre`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废子午线农用轮胎
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_tyre)
  - 上限：max(H_spent_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸启动蓄电池 (`spent_lead_battery`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废铅酸启动蓄电池
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_lead_battery)
  - 上限：max(H_spent_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂动力电池包 (`spent_lfp_battery`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废磷酸铁锂动力电池包
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_lfp_battery)
  - 上限：max(H_spent_lfp_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_lfp_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 农机清洗废水 (`wash_water`)

必须执行的数量推导：以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农机清洗废水
- 流属性/单位: 质量 / kg
- 数量规则: 以该具体废物流实测交运量作为 B 主账。分别保留产生、场内期初期末暂存、交运及实际处理量；存量核对不得再次调整已实测交运量。本卡为转移台账，不是基本流排放或自动处理。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_water)
  - 上限：max(H_wash_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 进入土壤的矿物油 (`hydraulic_spill`)

必须执行的数量推导：仅记录有直接证据跨界进入土壤的矿物液压油。已收集油及含油吸附物仍是具体废物；无法解释的存量残差不得推定为土壤释放。其他润滑剂化学组成或水体区室须独立卡。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 进入土壤的矿物油
- 流属性/单位: 质量 / kg
- 数量规则: 仅记录有直接证据跨界进入土壤的矿物液压油。已收集油及含油吸附物仍是具体废物；无法解释的存量残差不得推定为土壤释放。其他润滑剂化学组成或水体区室须独立卡。 直接基本流 q=B/Q 一次；绝不作供应展开。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_maintenance`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hydraulic_spill)
  - 上限：max(H_hydraulic_spill)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hydraulic_spill
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：有条件的驾驶室制冷剂管理 (`refrigerant`)

#### 输入

##### 产品流

###### 1,1,1,2-四氟乙烷（R134a） (`r134a`)

必须执行的数量推导：仅用于确认使用 R134a 的驾驶室回路。cp_refrigerant/cr_refrigerant 分别记录库存总发放、实际入机充注、未用退回、带来源标记暂存、独立实测操作损失废弃及在机回收转移。总发放不是消耗。仅在实际充注或不可逆损失废弃时入账先前未入账子量，退回或暂存保留入账状态。其他实际制冷剂须独立供应、废物、空气和处理卡。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 1,1,1,2-四氟乙烷（R134a）
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_refrigerant`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a)
  - 上限：max(H_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废 R134a 制冷剂 (`r134a_waste`)

必须执行的数量推导：计量未排入空气的 R134a 向外部销毁或再生的交运量，保留实际路线及先前供应入账状态。先前已入账的回收气体不得产生负上游供应抵扣。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废 R134a 制冷剂
- 流属性/单位: 质量 / kg
- 数量规则: 计量未排入空气的 R134a 向外部销毁或再生的交运量，保留实际路线及先前供应入账状态。先前已入账的回收气体不得产生负上游供应抵扣。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_refrigerant`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 排入空气的 1,1,1,2-四氟乙烷 (`r134a_air`)

必须执行的数量推导：将 cr_refrigerant 中唯一归属 U、H_U、E、G、H_G 且独立有证据的空气损失汇总为 B。同一操作损失不得再作为库存或回路泄漏。总发放、实际充注、未用退回、暂存、回收和含充注设备转移本身均不是排放；全部未解释残差保持未解决。 直接基本流 q=B/Q 一次；绝不作供应展开。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 排入空气的 1,1,1,2-四氟乙烷
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_refrigerant`
- 来源: `inrae-tractor-lci-2024`

### 过程：退役及实际废物处理 (`endoflife`)

#### 输入

##### 产品流

###### 已分选非合金钢农机废料的电弧炉回收处理 (`steel_recycling`)

必须执行的数量推导：仅在实际接收方证明采用电弧炉重熔已分选非合金钢废料时适用。原生受处理进料 T 为验收干废钢质量，须有水分修正及去除油污、有色金属附件的记录；供应参考 R 使用同一进料边界，不是成品钢质量。去除污染物另行称量。处理供应方负责其覆盖的炉体能源、排放及炉渣、粉尘、耐火残余处理，并须提供闭合证明。每项未覆盖实际残余须有具体实测废物及处理卡、责任方，或明确缺口。不自动给予回收钢抵扣；其他技术另设卡。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 已分选非合金钢农机废料的电弧炉回收处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_recycling)
  - 上限：max(H_steel_recycling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_recycling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物润滑油真空蒸馏及加氢再精炼处理 (`oil_rerefining`)

必须执行的数量推导：仅适用于实际分隔矿物废油进料经接收确认采用真空蒸馏后加氢处理。原生处理进料 T 为接收状态废油质量，含实测水和固体；供应 R 须覆盖这一准确预处理边界。发动机油和液压油交运批次保持分开，直至有证据确认兼容接收。不得以再生基础油产量替代进料。供应方负责已覆盖的脱水废水、污泥、蒸馏残底及尾气处理，并须证明下游覆盖。未覆盖实际产出须独立具体卡、责任方或缺口。其他油品组成或路线另设候选；不假设回收率或原生油抵扣。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废矿物润滑油真空蒸馏及加氢再精炼处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oil_rerefining)
  - 上限：max(H_oil_rerefining)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 oil_rerefining
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废机油滤芯危险废物焚烧处理 (`filter_incineration`)

必须执行的数量推导：以实际路线和废物、化学组成、配置匹配证据为条件，B 为按 cr_obligations 归属的实际受处理投入质量。cp_endoflife 核对交运与处理时滞及供应方已包含的下游残余。供应方处理仅展开一次，不得重复计入自有处理排放或上游供应数据已覆盖部分。实际采用其他路线须设独立具体服务卡，不得推定回收。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废机油滤芯危险废物焚烧处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_filter_incineration)
  - 上限：max(H_filter_incineration)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 filter_incineration
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废农用轮胎常温机械制粒处理 (`tyre_recycling`)

必须执行的数量推导：仅在有记录的常温破碎制粒并分离钢丝和纺织物时适用。原生处理进料 T 为验收完整废农用轮胎质量，排除已单独拆除轮辋及有记录异物；供应 R 须匹配整胎进料，不能用橡胶颗粒产量。供应方负责已覆盖的分选、除尘及剔除物和纺织残余处理；钢和胶粒产出遵循声明分配约定，不自动抵扣。任何未覆盖残余或后续处理须具体卡、责任方或缺口。热解、水泥窑协同处理及其他实际路线属于独立候选，不得默认为可互换。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废农用轮胎常温机械制粒处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tyre_recycling)
  - 上限：max(H_tyre_recycling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tyre_recycling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸启动电池破碎分选及再生铅熔炼处理 (`lead_recovery`)

必须执行的数量推导：仅在实际采用电池破碎分选后进行再生铅熔炼精炼时适用。原生处理进料 T 为验收完整废铅酸启动电池质量，含电解液及外壳，供应 R 须明确覆盖这些组件；不能用铅含量质量替代。若已排液，须保留独立电解液质量并匹配进料数据。供应方负责已覆盖的酸中和、外壳回收、炉渣及袋式除尘灰下游处理；每项未覆盖实际残余须具体卡、责任方或缺口。该路线不能作为锂电池处理证据；不假设铅回收率或抵扣。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废铅酸启动电池破碎分选及再生铅熔炼处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lead_recovery)
  - 上限：max(H_lead_recovery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lead_recovery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂电池包湿法冶金回收处理 (`lfp_recovery`)

必须执行的数量推导：以实际路线和废物、化学组成、配置匹配证据为条件，B 为按 cr_obligations 归属的实际受处理投入质量。cp_endoflife 核对交运与处理时滞及供应方已包含的下游残余。供应方处理仅展开一次，不得重复计入自有处理排放或上游供应数据已覆盖部分。实际采用其他路线须设独立具体服务卡，不得推定回收。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废磷酸铁锂电池包湿法冶金回收处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lfp_recovery)
  - 上限：max(H_lfp_recovery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lfp_recovery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 农机清洗废水隔油及混凝气浮处理 (`wash_treatment`)

必须执行的数量推导：仅在实际含油清洗水采用隔油及混凝气浮时适用。原生处理进料 T 为验收状态废水质量；体积换算须有实际密度，并保留油、固体及化学负荷和供应接收限值。供应 R 须为同一湿质量和负荷边界的进水，不能用处理水产量。供应方负责已覆盖的隔油、药剂、出水排放及实际污泥和分离油处理；不假设污染物完全去除。未覆盖排放负荷、分离油、污泥或后续处理须具体卡、责任方或缺口。生物处理或污水管网路线须独立匹配候选。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农机清洗废水隔油及混凝气浮处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_treatment)
  - 上限：max(H_wash_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废 R134a 高温危险废物焚烧及酸性气体洗涤处理 (`r134a_destruction`)

必须执行的数量推导：仅适用于有记录的高温危险废物焚烧、含氟酸性气体洗涤且接收实际 R134a 进料的路线。原生处理进料 T 为受处理 R134a 质量，排除气瓶皮重和其他气体；混合气须实测组成后换算到该基准，或取得以实际混合物为参考的供应数据。供应 R 须匹配声明进料基准，并纳入实际辅助燃料、能源、空气排放及洗涤液和固体残余处理。须证明下游闭合；未覆盖液体、盐或残余须具体卡、责任方或缺口。不默认销毁效率；再生或其他实际技术须独立候选。 在同一原生进料基准上，将实际已处理量 T 与验收或交运收据分开计量；对 T 执行 cr_obligations 得到群体归属 B 后再除 Q。仅验收不能证明处理完成。 q=B/Q 一次，再作实际处理供应展开 q*V/R 一次；排除供应内含交换及已覆盖义务。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 废 R134a 高温危险废物焚烧及酸性气体洗涤处理
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_destruction)
  - 上限：max(H_r134a_destruction)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_destruction
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 非合金钢农机废料 (`steel_scrap`)

必须执行的数量推导：以实际退役时测得的已分选钢废料交运为条件，排除已拆除并报告的部件。不得将整机退役存量推定为全钢；铸铁、有色金属、电子部件及其他残余须设具体实测卡或明确未解决缺口。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 非合金钢农机废料
- 流属性/单位: 质量 / kg
- 数量规则: 以实际退役时测得的已分选钢废料交运为条件，排除已拆除并报告的部件。不得将整机退役存量推定为全钢；铸铁、有色金属、电子部件及其他残余须设具体实测卡或明确未解决缺口。 交运 q_D=B/Q 仅为独立台账；不作供应展开，也不加入基本流清单。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_endoflife`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_scrap)
  - 上限：max(H_steel_scrap)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_scrap
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：租赁支持设施与管理 (`admin`)

#### 输入

##### 产品流

###### 交流电 (`support_electricity`)

必须执行的数量推导：计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 / MJ
- 数量规则: 计量本过程及声明位置实际充电和待机损失；先以 kWh*3.6=MJ 换算，再作不重叠归属得到 B。排除已包含在选定资产、货运、维护或处理供应向量中的电力。该电力身份不限定电压或地区发电因子。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_admin`
- 来源: `inrae-tractor-lci-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 农机租赁场站建筑 (`rental_depot`)

必须执行的数量推导：按 cr_capital 采集原始建筑面积 N0、原始供应参考量 R、阶段残余、实际容量及不重叠服务责任。本项 B 为归属的原始建筑原生面积，不是出租农机面积，也不得由环境向量反推；供应展开仅覆盖所声明的建造范围。 q=B/Q 一次，再以兼容原生单位展开 q*V/R 一次；不得再乘份额或再除 Q。

原始采集及归一化条件：每个已定义一小时可用性服务量子；匹配 cp_rental 的 Q


仅记录命名过程及边界中的本项实际交换。

- 选定流: 农机租赁场站建筑
- 流属性/单位: 面积 / m2
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: 采集计算 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集计算 (`calculated_from_collection`)
- 采集协议: `cp_admin`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| al_disjoint | 全部共享池 | 先细分；每项数量从原始计量、原生换算、不重叠归属、原生 B、q=B/Q 到供应展开均须唯一责任方。直接或已归属 B 不得再乘份额。零共享池跳过除法；正共享池须有完整有限非负驱动值及包含其他服务、失败工作与闲置容量的正总量。未经独立因果论证不得使用租金、价格、机器价值或作物销售额代替分配依据。 | ghg-product-2011 |
| al_capacity | 农机及场站资本品 | 按 cr_capital 使用原始原生数量及守恒阶段残余。对每个池明确选择日历可用容量或有证据的磨损驱动，不得隐式混用。容量中逐项记录全部受益者、闲置及失败片段。闲置负担转给租赁组合时须在 Q 前进行一次有记录的因果再分配，并从闲置台账扣除；未归属残余须披露并禁止宣称完全分配。零产出期间保留负担或缺口，不得生成零结果。 | ghg-product-2011 |
| al_eol | 未来及已完成义务 | 寿命维护及退役义务须先归属全部责任服务受益者，再匹配各自 Q。实际处理替代同一义务的先前情景，或入账版本化核对差额；不得直接再次叠加，也不得全部倾倒在退役报告期间。不自动给予替代原生材料、回收或避免自有设备的抵扣。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rental | rental | 租赁履约与替换 | 租约、交接、可用性及替换日志 | 职责编号;资产编号;类别、功能及配置;承诺及实际 UTC 起止;时区;观察边界 T0/T1;质量、故障、暂停、取消;替换关联;独立职责位数量 | 将租约与实体资产位置、交接、就绪测试及替换验收核对。拒绝同一实体资产同时履行不兼容承诺；逐承诺职责合并重叠替换覆盖。 | s; h; Item(s) | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | cr_Q；失败职责无产出，但保留负担责任方 | 签署交接；状态及质量证据；资产冲突和替换核对 |
| cp_assets | assets | 原始农机与资本品供应 | 原始农机台账、供应范围及阶段账 | 资产序列及配置;原生件数 N0;实际完整质量 M 及称量日期;制造方及部件范围;供应向量 V 及原生参考 R 与单位;原始投用;共同冻结阶段残余 f 及容量 C;原始容量区间;历史及当前分配入账;闲置和失败受益者 | 核对原始物料清单及供应系统边界；需 kg 转换时称量实际配置。共同冻结阶段残余和容量；寿命修订或退役前核对全部历史阶段及本阶段每项入账。 交付前必须执行的推导及核对：cr_capital；需要时用 M 将原始件数一次转换为供应 kg；绝不从 V 反推件数 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; h | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 原始供应范围或清单；称量记录；寿命及容量论证；守恒残余账 |
| cp_logistics | logistics | 交付与返还运输 | 农机运输行程及装载单 | 行程及路段编号;装载质量 kg;实测 km;车辆及载荷状态;全部收货者;空返及调位;供应参考及覆盖;自行行驶标记;因果受益驱动 | 将发运、接收及每次移动对应至唯一运输责任方；保留装载、空驶路段及设备实际质量。使用供应原生参考，不重复同车燃油和排放。 交付前必须执行的推导及核对：t=kg/1000；完整行程池按 cr_shared 分配一次；自行行驶事件归 cp_operation 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; t; km; t*km | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 称量单；签收载荷；里程及路线日志；供应边界 |
| cp_operation | operation | 归属的农机能源与运行 | 燃料批次、仪表、牵引及物种特定运行记录 | 事件、资产及职责编号;运行、空转、自行移动及牵引小时;拖拉机与农具关联;负载;燃料批次期初、收货、期末、燃烧、溢出、退货及先前入账;实际碳组成;尿素批次;电力读数 kWh;全部共享驱动;逐物种及区室直接排放;模型或因子原件及覆盖 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 读取仪表及匹配的负载和时间记录；区分供应与燃烧、自行移动与购入货运。一次核对碳、全部直接污染物、客户使用及牵引。缺少直接测量时取得实际适用因子；尾气或非尾气覆盖缺失仍为缺口。 交付前必须执行的推导及核对：cr_stock；kWh*3.6；cr_shared；cr_carbon；直接物种 B 保持基本流，不作供应展开 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | kg; kWh; MJ; h | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 仪表校准；燃料组成；负载及牵引连接日志；排放实测或原始适用因子 |
| cp_maintenance | maintenance | 清洗、维护与更换 | 工单、批次、更换、清洗及废物记录 | 资产、事件及部件编号;实际化学组成、型号及电池包范围;期初、收货、消耗、期末、退货、损失及子量先前入账;原始在机或已覆盖部件;水 kg;仪表 kWh;维护义务及群体;废物流产生、暂存及交运 kg;溢出实测 kg 及区室;全部共享驱动 | 将维修工单和更换部件与原始供应覆盖核对；保留已耗子量及未入账剩余批次状态。称量废物交运，另行核对暂存。存在其他磨损件、清洗剂、冷却液或其他组成时建立新的具体行，不得将未列流推定为零。 交付前必须执行的推导及核对：cr_stock；cr_shared；寿命责任执行 cr_obligations；实测交运为主，不得二次用平衡调整 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s); kWh; MJ | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 配件发票及规格；签署工单；水电仪表；废物交运证据，无须先证明处理完成 |
| cp_refrigerant | refrigerant | 有条件的驾驶室制冷剂管理 | 未用库存、在机回路及回收气体日志 | 制冷剂身份; 未用存量 U0/U1; 在机存量 E0/E1; 回收存量 G0/G1; 暂存存量 H_U0/H_U1 及 H_G0/H_G1; 来源及子批次编号; 总发放_U 及总发放_G; 实际充注_U 及实际充注_G; 配对未用退回_U 及未用退回_G; 新收货及外部直接实际充注; 回路回收及投用退役含充注设备转移; U/H_U/E/G/H_G 各边界独立实测空气及非排放废弃; 部分子量先前入账比例; 各边界未解释残差 | 逐来源称量库存发放退回及暂存余量，与实际入机充注独立。带来源暂存在退回前不计入 U/G 期末，按批次编号配对至 U 或 G 及 E。独立测量操作和库存回路空气或废弃，逐事件唯一责任方。核对逐批及报告窗口 H0/H1，并保留退回、暂存和再用子量入账比例。证明直接外部供应损失覆盖，否则保留缺口。 交付前必须执行的推导及核对：cr_refrigerant 及 cr_stock；总发放分为实际充注、未用退回、暂存、实测操作空气、废弃及缺口；全部配对转移和空气仅计一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 制冷剂组成；校准的库存、充注、退回及暂存称量；配对来源批次编号；独立边界损失证据；子量先前入账账 |
| cp_endoflife | endoflife | 退役及实际废物处理 | 寿命义务、退役、交运及处理链 | 义务及群体编号;全部过去当前未来责任驱动;情景版本及先前入账;退役原始配置;分选废物质量;D 交运事件及时间;T 实际处理质量、事件、时间及路线;P 待处理;处理 V/R 及组成配置;下游残余及责任方;回收或抵扣约定 | 将实测交运关联至合规及实际接收记录，但不得将交运当成处理完成。读取实际过程边界，下游残余仅核算一次；未覆盖铸铁、电子部件及其他残余须具体卡或缺口。保留前瞻义务与实际替代或差额历史。 交付前必须执行的推导及核对：cr_obligations；D 与 T 分开；R 为正；实际处理 Q 后展开一次；不自动给回收抵扣 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s); h | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 废物质量及流转链；实际处理证据和供应闭合；义务及群体核对；情景不确定性 |
| cp_admin | admin | 租赁支持设施与管理 | 租赁场站及支持仪表和服务记录 | 原始建筑面积 N0;供应向量 V 及原生参考 R、单位及范围;共同冻结阶段残余 f 及容量 C;服务、其他及闲置容量时间;支持电力 kWh;期间占用及全部受益者;失败或取消管理活动;直接或共享标记;已含供应服务 | 核对原始建筑建造范围及仪表；尽可能细分支持活动；发生租赁特定通信、信息技术或服务采购时记录具体新增行，不得用经济价值替代实体建筑或服务。 交付前必须执行的推导及核对：原始建筑原生面积执行 cr_capital；支持活动换算后执行 cr_shared；保留零产出期间 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | m2; h; kWh; MJ | 逐事件及经核对报告期间 | [T0,T1) 及关联原始资产或义务寿命和先前入账 | 声明租赁场所、实际资产及全部责任参与方和供应方 | 每参考流 | 建筑原始图纸及面积；供应范围；仪表记录；因果分配及全部受益证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_Q | 合格租赁产出 | 对每个承诺职责位 s，先核对资产冲突、有效替换并裁剪至 [T0,T1)，再求实际合格供应区间并集。Q=sum_s seconds(union_s)/3600。同一职责重叠替换设备只计一次；真实独立的多机承诺位可分别计数。失败、暂停和取消区间无产出，但保留归属负担。 | 职责编号; 资产编号; 合格区间; 观察边界 T0/T1; 每服务单元秒数 | Q 服务量子 | un-cpc3-2025; ghg-product-2011 |
| cr_capital | 原始资产原生量分配 | 阶段 v 同时冻结原始原生量 N0>0、残余比例 f_v∈[0,1] 及剩余有证据总容量 C_v>0。原生 B_gv=N0*f_v*d_gv/C_v，各驱动有限非负且不重叠；所有受益者、闲置及失败驱动之和 <=C_v。新 f_next=f_v-sum_current_phase(B_gv)/N0；同时冻结新 C_next 及 f_next。不得二次扣历史阶段；当前阶段估计变化时一致重述本阶段全部入账。退役在扣除本阶段全部片段后入账或核对未分配残余，不得丢弃。全历史已分配加残余=N0；无寿命或质量默认值。 | 原始原生量 N0; 共同冻结阶段残余 f 及容量 C; 原始不重叠容量或时间驱动; 历史及当前阶段入账 | 各资产或池的原生 B 及守恒残余 | ghg-product-2011 |
| cr_stock | 燃料及耗材供应 | 逐批保留期初数量及先前已入账或未入账比例。核对 O+收货+配对转入=期末+消耗+未用退货+不可逆损失或废弃+配对转出。新上游 B 仅包括先前未入账的消耗及不可逆损失或废弃子数量；未用且未入账期末或转移量继续挂账。先前已入账子数量的使用或内部回收不得新计上游。明确总供应或净供应约定；从供应扣除的未用退货不得再作为额外产出抵扣。燃烧燃料独立于供应和损失实测；保留原始含充注设备的覆盖。 | 批次质量; 原生换算; 子量先前入账状态; 供应边界 | 新上游原生 B；独立燃烧燃料 | inrae-tractor-lci-2024 |
| cr_carbon | 化石 CO2 | 采用碳平衡时，分别记录燃烧柴油、尿素及其他实际碳源的碳输入。C_to_CO2=C_input-C_CH4-C_CO-C_other_carbon_exhaust-C_unburned_or_retained；捕集前 m_CO2=C_to_CO2*44/12。捕集按 kgC 记录时扣 captured_C*44/12；按 kgCO2 记录则扣其质量。独立实测净尾气不得再次扣捕集。所有项边界及时间一致且有有限非负证据；完全氧化须有证明，不能同时存在未平衡的额外含碳尾气。 | 实际氧化碳; 全部含碳物种及保留残余; 捕集质量; 捕集碳或 CO2 基准 | 归属的直接 CO2 质量 B | ghg-product-2011 |
| cr_refrigerant | 三套独立 R134a 台账 | 分别设置中央未用 U、在机 E、回收 G 台账及带来源标记的已发放未充注暂存 H_U 和 H_G。对每个来源 z=U 或 G 的每次发放批次：gross_issue_z=actual_charge_z+unused_return_z+ending_staged_z+独立实测操作空气损失_z+非排放操作废弃_z+未解释_z；期初已有暂存的批次左侧用 H_z0+新 gross_issue_z，右侧保留 H_z1。总发放与来源库存转出配对，未用退回与同一来源库存转入配对；仅实际 actual_charge_U 和 actual_charge_G 进入 E。U0+新收货+unused_return_U+其他配对_U转入=U1+gross_issue_U+未用外部退回+实测空气损失_U+非排放废弃_U+未解释_U。E0+actual_charge_U+外部直接实际充注+actual_charge_G+含充注设备转入=E1+回路回收+含充注设备转出+实测空气损失_E+非排放废弃_E+未解释_E。G0+回路回收+外部回收气转入+unused_return_G=G1+gross_issue_G+外部转出+实测空气损失_G+非排放废弃_G+未解释_G。记录投用退役含充注设备、来源、批次及配对编号。外部直接充注为实际入机质量；须证明供应方暂存及损失覆盖，否则保留缺口。每项独立实测空气或废弃事件只归属 U、H_U、E、G 或 H_G 一处；不得在来源库存或回路重复计操作损失。U/E/G/H 全部未解释残差保持缺口，不得推定为空气。对子批次执行 cr_stock：总发放、退回及暂存不是消耗；上游仅入账先前未入账的实际充注及不可逆损失废弃。部分退回或暂存须保留已入账和未入账比例；先前已入账回收再用无新原生负担，未用退回无额外抵扣。 | 未用存量 U0/U1; 带来源暂存 H_U/H_G 总发放及实际充注; 在机回路 E0/E1; 回收存量 G0/G1; 配对未用退回及含充注设备转移; 各边界实测空气及非排放废弃; 子量先前入账状态及未解释残差 | 新供应 B；实测空气 B；废物交运台账 | ghg-product-2011 |
| cr_obligations | 维护及寿命终结义务 | 使用明确义务编号及分配群体。义务归属 B_g=T_obligation*d_g/sum_all_responsible d，驱动完整兼容，包含过去、当前、未来使用者以及闲置和失败。实测处理替代同一已分配前瞻义务，或以守恒差额更新所有受影响群体。将实测交运 D、实际处理 T、待处理 P 分开，并关联事件、日期和路线；D 不自动等于 T。缺少未来处理或下游残余证据须保留为明确不完整情景或缺口。 | 义务编号; 完整责任驱动; 预测及实际处理量 T; 交运 D 及待处理 P; 先前入账 | 各群体原生处理或维护 B | ghg-product-2011 |
| cr_shared | 不重叠过程归属 | 原生单位换算后，直接目标 B 原样通过。对正共享原生池 X，B=X*a_target/sum_all a；因果驱动须完整有限非负、总量为正且目标不超过总量，包含全部受益者、失败工作和闲置。X=0 时跳过分配，避免 0/0；未知正 X 或不完整驱动仍未解决。B 已使用的行程、占用或资产份额不得再次乘到供应向量。 | 原生共享池 X; 直接或已归属标记; 完整因果受益驱动 a | 原生归属 B | ghg-product-2011 |
| cr_inventory | 有类型最终清单 | 选择 Q 后展开：q_j=B_j/Q，仅一次。I=sum_disjoint_purchased(q_j*V_j/R_j)+sum_owned_actual_treatment(q_k*V_k/R_k)+sum_direct_elementary(B_e/Q)+sum_inherited_totals(I_z/Q)+sum_already_normalized_compatible(I_n)。R>0 且原生单位和配置兼容；V 是每 R 的环境向量，绝不是原生 B。继承总向量须同一群体且先前未除 Q；已归一化向量须同服务及基准，不得二次除 Q。废物交运为独立台账，不作供应展开。排除参考输出及供应已覆盖交换。待处理情景须带标记，实际到达时替代而不叠加。未知继承基准禁止合并。 | 有类型原生量 B; 匹配分母 Q; 不重叠购入处理供应向量 V 及原生参考 R; 直接基本流量 B; 继承向量归一化基准 | 每个已定义可用性服务单元的 I | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

对于件数资产与 kg 参考供应数据，展开 V/R_kg 前一次转换 q_kg=q_count*M_original（kg/件）；M_original 为实际完整配置，不是 B 或样本质量。这些采集公式为本文编写，并非引用来源规定的数字公式。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_scope | 全部分层 | 声明实际类别、功能、能力、动力或牵引连接、配置、质量、责任和服务时限。缺少额外功能等效证据时，不得将农具可用小时与拖拉机、播种机、收割机或分选机小时直接比较。 | 合同或规格及功能分层元数据 |
| dq_supplier | 全部供应展开 | 保留准确原始 R、单位、完整配置、地区、时间、技术、不确定性及上游、维护、使用和寿命终结覆盖。完整拖拉机情景含维护和废物假设：不得任意扣减环境比例或再次加入已覆盖部件；使用兼容细分数据，否则声明缺口。 | 原始供应数据及逐事件或流覆盖矩阵 |
| dq_identity | 全部选定流和支持对象 | 没有已核验正式流的语义候选保持未解决。数量支持身份仅证明计数，不证明租赁服务身份或通用数量与时间换算。批准数据集使用前须解决准确参考输出及未解决支持字段。 | 正式原始对象、回执及完整参考链 |
| dq_completeness | 完整清单及未来义务 | 对每个条件卡及其他实际投入、排放和残余保留发生或缺席矩阵。缺量、客户使用、未来义务、其他化学组成或路线及未覆盖下游残余均为缺口，绝不是零。来源样本质量、寿命、材料比例、更换间隔、能源组合及回收率均非默认值。 | 实测记录；原始预测或情景；不确定性；明确遗漏范围表 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| vr_Q | 参考输出及区间 | 要求 Q 有限且为正、限定信息完整、cp_rental 核对完成。拒绝重复承诺职责、同一资产不兼容重叠使用、边界缺失及假设日月年换算。 | un-cpc3-2025 |
| vr_native | 原生阶段及资本品 | 核对原始、原生、份额、B、Q 及展开单位和逐阶段唯一责任、正且兼容的 R、共同冻结的 f,C、有限有界完整驱动、全历史及本阶段守恒。未知符号关系须人工审查，不得虚构数字默认值。 | ghg-product-2011 |
| vr_inventory | 流及生命周期完整性 | 检查每个过程所属协议和卡、实际流身份和覆盖矩阵、发生或缺席证明、燃料和制冷剂入账、碳物种及颗粒区间、交运与处理、下游残余及先前情景替代。使用、寿命或身份不完整须明确披露，并禁止完整或批准声明。 | ghg-product-2011; inrae-tractor-lci-2024 |
| verify_nox_basis | nitrogen_oxides | 拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。 | ghg-product-2011; inrae-tractor-lci-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 作为农业研究中已声明租赁服务投入；仅在匹配且下游未内含时使用独立农机使用模块 |
| allowed_use | 具有明确实体生命周期、时间、供应及身份依据的分层合格可用性；全部声明缺口闭合后才可宣称完整使用或全生命周期 |
| excluded_use | 通用拖拉机与农具等效；面积或作物产量换算；配操作员农业服务；融资；零负担资本品或客户能源；自动回收或土壤抵扣 |
| required_metadata | 农机功能分层; 实际原始资产配置及连接; 额定能力与质量; 职责位与替换政策; 合同及观察期间 UTC 起止边界; 动力牵引及客户使用责任; kg/件转换所需原始实测质量; 供应范围与原生参考; 寿命容量阶段与分配政策; 观察完成或前瞻时限; 维护退役义务群体; 运行负载与实际燃料组成; 地区及数据期间 |
| required_quality_disclosure | Q 及区间；实体分层；资产或义务阶段和守恒；供应 V,R 及覆盖；选定及未解决身份；发生矩阵；期间与寿命或情景；全部不确定性、缺口及未归属闲置残余 |
| update_trigger | 功能、配置或组成变化；合同职责或质量变化；供应边界、实际寿命容量、维护处理路线或完成状态、身份核验、因子或参考基准变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, Central Product Classification Version 3.0, Explanatory Notes, 30 June 2025, PDF pp.396–399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 原始父类及子类和排除；不规定租赁生命周期数量。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 有界产品温室气体指导中的功能单位、生命周期披露及分配原则；不是全影响 LCA 权威。不采用允许性资本品排除、最短时限及回收默认值。 |
| inrae-tractor-lci-2024 | dataset | Pradel, M., Life Cycle Inventory of agricultural tractors, Recherche Data Gouv, released version12.1 (2024). https://doi.org/10.57745/JYXPHZ ; original files Technical_characteristics.tab, Composition.tab, Maintenance_hours.tab, Piece_replaced.tab, LCI_tractor_12000h_(1p).tab. | 独立读取原始元数据及五个完整表文件，含表头和脚注：配置、部件维护及原生参考与覆盖区别。不采用样本质量、寿命情景、更换次数或间隔、部件比例、能源换算或回收因子。仅一种拖拉机配置，含代理过程和模型假设，不能覆盖所有农机、运行排放或完整实际租赁及寿命终结证据。 |
