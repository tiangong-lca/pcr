---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-goods-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 其他未另分类物品的租赁服务

## 1. 范围与适用性

本类别跨品牌覆盖不带操作人员的经营性租赁：图书、期刊和杂志；相机、摄影设备、双筒望远镜与其他光学物品；花卉与植物；手表与钟表；乐器；包括拐杖的医疗设备及辅助医疗设备；以及婚礼等聚会/社交活动租用设备。合同长短不决定分类。来源：`un-cpc3-2025`。

功能层分开：特定实体版本的阅读/获取；按分辨率/视场/能力限定的成像/观察；按物种/尺寸/状态限定的存活花卉/植物展示；按精度限定的计时；按乐器/调音限定的演奏；按器械功能、适配、额定载荷及经验证卫生限定的医疗支持；按部署面积/能力/安全限定的活动设备。共同参考数量不使其可互换。示例清单不穷尽类别，也不限于垂叶榕、相机、拐杖或篷棚。实际新增物品/材料须有具体原子卡、过程归属协议及上游证据。

排除融资租赁、所有权转移、单独医疗或活动运营服务、知识产权复制许可及图书馆服务。娱乐设备/媒体、普通家具/家电/餐具、休闲/体育、亚麻织物、衣物及DIY机械适用相邻具体租赁类别。混合聚会合同按实际供应分类；聚会标签不改变单独供应普通家具的分类。患者治疗、摄影师/操作员服务及餐饮另为功能；租赁物品可归属的实体准备与使用仍纳入声明的物品服务生命周期。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-goods-n-e-c |
| classification_refs | CPC 3.0 73290 |
| covered_products | 第1节全部范围；不带操作人员的实体租赁 |
| excluded_products | 第1节所列金融/IP/所有权/操作人员服务及更具体租赁功能 |
| representative_product | 完整类别中声明且兼容的功能/配置层 |
| production_route | 取得/保留物品→资格确认/维护→交付→可用/使用→归还→整备/退役 |
| market_state | 经营性服务；分别披露新/既有库存历史 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不带操作人员的其他物品中一个声明配置功能能力实例的合格可用性 |
| How much | 24等效配置能力可用小时，以1个服务Item(s)表示；作者定义报告换算 |
| How well | 声明功能层、配置、组件数量、性能/状态、卫生及验收部署；不假定跨层等效 |
| How long or cycle | 实际带时间戳区间T；H为已验收合格能力小时，排除失败/不合格时段；分别记录运行/闲置/失败时间 |
| reference_flow_link | rental_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不带操作人员的其他物品租赁合格可用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层；配置与组件数；性能/能力；适用时物种/存活状态或器械风险/卫生；实际T；H；Q=H/24；使用模式；原库存及负荷历史；受益总体；地域/年份；供应/处理/运输范围；遗漏及待补证据 |

必需限定信息须出现在具体数据集元数据或等效参考流说明。数量属性/单位仅支持算术，不建立服务产品UUID或医疗等效。24小时约定不规定租期、使用工况或资产寿命。来源：`ghg-product-2011`、`un-cpc3-2025`。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | rental_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=H/24；H为兼容配置能力验收小时之和。用cp_operation测量时间戳、数量/配置及停机；Q>0。原生归属清单仅除Q一次。 |
| electricity_basis | care_electricity; plant_electricity; use_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1千瓦时等于3.6兆焦；保留表计/来源边界，避免重复计已包含充电/调温。 |
| native_reference | 所有清单行 | 逐行原生数量 | 逐行单位 | 保留供应商参考R与实际单位换算；原生数量n使用n/R乘匹配供应向量，不得将裸影响因子乘数量或质量。使用实测净质量/配置，不虚构每台重量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在注明日期切点的新或既有已识别资产/耗材，带制造/运输及已计负荷历史 |
| starting_condition_role | 核算切点，不是无负荷入口 |
| product_classification_scope | 第1节完整其他物品不带操作人员经营性租赁 |
| recursive_input_rule | 同类转租物品使用核实的供应商原生服务范围/历史；展开与供应数据集二选一计一次；未解决边界披露 |
| upstream_dataset_requirement | 资产/制品制造、植物/苗圃、组件、公用设施、运输及实际处理供应参考，带地域/年份/技术与包含阶段 |
| disclosure | 参考Q、各功能层、切点/计入/能力历史、客户使用、空驶、待处理废物、路线、身份/范围不确定性及遗漏阶段 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_lifecycle | 保留可归属制品制造、苗圃培育、替换、全部准备/检查/卫生、储存、含空驶的配送/返程、客户使用能耗/耗材及最终去向。付款者或所有权不排除实体负荷。添加行前匹配供应商已包含阶段。 | `ghg-product-2011` |
| boundary_strata | 保持完整CPC范围及合格功能层；区分租赁物品生命周期与独立提供的医疗/操作人员/活动功能。实际路线证据缺失保持缺口，不记零。 | `un-cpc3-2025` |
| boundary_specific | 植物养护遵循实际物种/环境，医疗卫生遵循风险/器械说明。示例卡不规定通用农药、消毒剂、灭菌、废物路线、寿命或定量强度。 | `rhs-houseplants`; `cdc-equipment-2008` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| fleet | 租赁资产取得及剩余负荷 | required | 所有提供的配置；追踪每件原始资产 | 上游资产生命周期 | Q个合格服务Item(s)；保留原生记录 |
| care | 检查、维修与卫生 | required | 每次周转检查；维修/化学品须以实际发生为条件 | 整备 | Q个合格服务Item(s)；保留原生记录 |
| plants | 活体植物养护 | conditional | 实际提供花卉/植物；定义物种与存活质量 | 活体资产维护 | Q个合格服务Item(s)；保留原生记录 |
| operation | 合格租赁可用性与实际运行 | required | 所有服务，包括客户持有的使用记录 | 服务产出及使用 | Q个合格服务Item(s)；保留原生记录 |
| logistics | 配送、回收运输与包装 | conditional | 实际存在租赁归属的移动或包装 | 配送 | Q个合格服务Item(s)；保留原生记录 |
| treatment | 废物保管与实际完成处理 | required | 始终核对产生与保管；仅有证据时计实际处理 | 寿命终结 | Q个合格服务Item(s)；保留原生记录 |

各卡以所列制品/化学组成/路线实际存在为条件。单项耗材不存在时仍保留必需过程检查。记录有据的不适用；未知不等于not_applicable。实际未列物种、印刷版本、光学附件、钟表电池、乐器、医疗配件、聚会资产、燃料、制冷剂、排放和处理路线须增加独立原子行及归属协议。不规定参考范围：要求生产者记录及范围证据缺口。

### 过程：租赁资产取得及剩余负荷（`fleet`）

#### 输入

##### 产品流

###### 装订印刷图书（`asset_book`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：装订印刷图书
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 数码照相机（`asset_camera`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：数码照相机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 双筒望远镜（`asset_binocular`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：双筒望远镜
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 活体盆栽垂叶榕（`asset_plant`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：活体盆栽垂叶榕
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 石英挂钟（`asset_clock`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：石英挂钟
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 原声小提琴（`asset_violin`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：原声小提琴
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 铝制前臂拐杖（`asset_crutch`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：铝制前臂拐杖
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

###### 可重复使用的聚会篷棚（`asset_party_canopy`）

必须执行的数量推导：仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

原始采集及归一化条件：每参考流


仅实际提供该物品/配置时适用；按asset_ledger记录原始N0、供应商参考R、原生剩余制造数量及能力历史；计入已分配原生件数/Q。示例不限定类别。

- 选定流：可重复使用的聚会篷棚
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fleet`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：检查、维修与卫生（`care`）

#### 输入

##### 产品流

###### 交流电（`care_electricity`）

必须执行的数量推导：计量检查/维修/卫生实际用电；千瓦时乘3.6换算兆焦；应用period_allocation与normalize_once。

原始采集及归一化条件：每参考流


计量检查/维修/卫生实际用电；千瓦时乘3.6换算兆焦；应用period_allocation与normalize_once。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_care_electricity)
  - 上限：max(H_care_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 care_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 十二烷基硫酸钠（`detergent`）

必须执行的数量推导：仅实际使用且与物品相容的含此成分洗涤剂适用；按配方质量分数核算该成分；其他成分另列。CDC支持按风险/场景清洁，不支持本特定配方。 应用stock_ledger或event_ownership及normalize_once。

原始采集及归一化条件：每参考流


仅实际使用且与物品相容的含此成分洗涤剂适用；按配方质量分数核算该成分；其他成分另列。CDC支持按风险/场景清洁，不支持本特定配方。 应用stock_ledger或event_ownership及normalize_once。

- 选定流：十二烷基硫酸钠
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`cdc-equipment-2008`

###### 乙醇（`ethanol`）

必须执行的数量推导：仅实际验证且相容的清洁/消毒产品适用；须有浓度、风险类别及器械说明。不得假设酒精适用于所有医疗器械。乙醇活性成分与溶液水分别记录。 应用stock_ledger或event_ownership及normalize_once。

原始采集及归一化条件：每参考流


仅实际验证且相容的清洁/消毒产品适用；须有浓度、风险类别及器械说明。不得假设酒精适用于所有医疗器械。乙醇活性成分与溶液水分别记录。 应用stock_ledger或event_ownership及normalize_once。

- 选定流：乙醇
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`cdc-equipment-2008`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol)
  - 上限：max(H_ethanol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`care_water`）

必须执行的数量推导：分别计量新外部自来水收货、继承清水库存及其已计/未计供给历史、未用清水退回、污水排放、蒸发及期末库存。表计体积以记录密度换算。应用water_supply_ledger与event_ownership，再normalize_once。仅可追溯数量及其未计上游负荷均转出且未经服务消耗时扣未用退回；否则保留原责任。污水不是负自来水供给。内部循环不是新采购；回用处理能耗另记。

原始采集及归一化条件：每参考流


分别计量新外部自来水收货、继承清水库存及其已计/未计供给历史、未用清水退回、污水排放、蒸发及期末库存。表计体积以记录密度换算。应用water_supply_ledger与event_ownership，再normalize_once。仅可追溯数量及其未计上游负荷均转出且未经服务消耗时扣未用退回；否则保留原责任。污水不是负自来水供给。内部循环不是新采购；回用处理能耗另记。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`cdc-equipment-2008`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_care_water)
  - 上限：max(H_care_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 care_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚酯超细纤维清洁布（`cloth`）

必须执行的数量推导：仅实际聚酯清洁布；通过stock_ledger称量采购、结转、消耗和不可逆损失；可重复布使用独立寿命账本。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

原始采集及归一化条件：每参考流


仅实际聚酯清洁布；通过stock_ledger称量采购、结转、消耗和不可逆损失；可重复布使用独立寿命账本。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

- 选定流：聚酯超细纤维清洁布
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_components`
- 来源：`ghg-product-2011`

###### 三元乙丙橡胶拐杖脚垫（`ferrule`）

必须执行的数量推导：仅供应商证据确认三元乙丙橡胶脚垫时适用；称量替换与退役质量；橡胶成分未知时另设身份未解决的具体制品行。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

原始采集及归一化条件：每参考流


仅供应商证据确认三元乙丙橡胶脚垫时适用；称量替换与退役质量；橡胶成分未知时另设身份未解决的具体制品行。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

- 选定流：三元乙丙橡胶拐杖脚垫
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_components`
- 来源：`ghg-product-2011`

###### 钢制小提琴琴弦（`string`）

必须执行的数量推导：仅实际钢弦；按事件及受益对象称量维修添加、拆下琴弦及库存损失；不得推定所有乐器均用钢弦。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

原始采集及归一化条件：每参考流


仅实际钢弦；按事件及受益对象称量维修添加、拆下琴弦及库存损失；不得推定所有乐器均用钢弦。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

- 选定流：钢制小提琴琴弦
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_components`
- 来源：`ghg-product-2011`

###### 可充电锂离子相机电池组（`battery`）

必须执行的数量推导：仅实际相机使用该制品时适用；取得电池组成/充电容量及来源；独立分配电池寿命；不得重复计入已包含在相机供应范围的电池制造。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

原始采集及归一化条件：每参考流


仅实际相机使用该制品时适用；取得电池组成/充电容量及来源；独立分配电池寿命；不得重复计入已包含在相机供应范围的电池制造。 使用cp_care_components：事件耗材及其不可逆损失用stock_ledger/event_ownership；仅有独立兼容寿命证据的可重复或长期组件使用care_component_ledger。保留原组件N0_c/R_c、已计原生/向量、剩余数量/向量/能力、全部受益者/失败/闲置份额及退役残量；不自动对维修事件作寿命摊销。条件适用care_component_ledger后再normalize_once。

- 选定流：可充电锂离子相机电池组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_components`
- 来源：`ghg-product-2011`

### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 排入空气的乙醇（`ethanol_air`）

必须执行的数量推导：仅实际溶剂路线；采用该物种排气测量，或乙醇投入减回收/残留/废液乙醇并使用验证的挥发模型与不确定性。不得将CO2化学计量套用于乙醇、CH4或N2O。应用event_ownership与normalize_once。

原始采集及归一化条件：每参考流


仅实际溶剂路线；采用该物种排气测量，或乙醇投入减回收/残留/废液乙醇并使用验证的挥发模型与不确定性。不得将CO2化学计量套用于乙醇、CH4或N2O。应用event_ownership与normalize_once。

- 选定流：排入空气的乙醇
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`cdc-equipment-2008`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol_air)
  - 上限：max(H_ethanol_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：活体植物养护（`plants`）

#### 输入

##### 产品流

###### 自来水（`irrigation_water`）

必须执行的数量推导：分别计量实际灌溉与排水；要求物种、基质及环境条件，不规定固定浇水日程。 应用plant_balance与normalize_once。

原始采集及归一化条件：每参考流


分别计量实际灌溉与排水；要求物种、基质及环境条件，不规定固定浇水日程。 应用plant_balance与normalize_once。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plants`
- 来源：`rhs-houseplants`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_irrigation_water)
  - 上限：max(H_irrigation_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 irrigation_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 椰糠栽培基质（`coir`）

必须执行的数量推导：仅实际椰糠基质适用；须有供应商组成及干/湿质量基准；混合基质拆分为实际成分。 应用plant_balance与normalize_once。

原始采集及归一化条件：每参考流


仅实际椰糠基质适用；须有供应商组成及干/湿质量基准；混合基质拆分为实际成分。 应用plant_balance与normalize_once。

- 选定流：椰糠栽培基质
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plants`
- 来源：`rhs-houseplants`

###### 硝酸钾（`potassium_nitrate`）

必须执行的数量推导：仅实际标签肥料含KNO3时适用；按产品分数及养分/化学基准定量；其他盐另列。不得推定通用肥料配方或田间排放因子。 应用plant_balance与normalize_once。

原始采集及归一化条件：每参考流


仅实际标签肥料含KNO3时适用；按产品分数及养分/化学基准定量；其他盐另列。不得推定通用肥料配方或田间排放因子。 应用plant_balance与normalize_once。

- 选定流：硝酸钾
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plants`
- 来源：`rhs-houseplants`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_potassium_nitrate)
  - 上限：max(H_potassium_nitrate)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 potassium_nitrate
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交流电（`plant_electricity`）

必须执行的数量推导：仅实际培育/储存照明、泵送或可归属调温；按植物批次/空间时间分表，并检查供应商是否含温室范围；千瓦时乘3.6。 应用plant_balance与normalize_once。

原始采集及归一化条件：每参考流


仅实际培育/储存照明、泵送或可归属调温；按植物批次/空间时间分表，并检查供应商是否含温室范围；千瓦时乘3.6。 应用plant_balance与normalize_once。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plants`
- 来源：`rhs-houseplants`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_plant_electricity)
  - 上限：max(H_plant_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 plant_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：合格租赁可用性与实际运行（`operation`）

#### 输入

##### 产品流

###### 交流电（`use_electricity`）

必须执行的数量推导：仅实际物品充电/运行及已分配租赁基础设施用电；客户付费使用亦带归属标记纳入。分表或以验证功率乘实际模式/时间记录，不用铭牌/默认工况。应用period_allocation与normalize_once。

原始采集及归一化条件：每参考流


仅实际物品充电/运行及已分配租赁基础设施用电；客户付费使用亦带归属标记纳入。分表或以验证功率乘实际模式/时间记录，不用铭牌/默认工况。应用period_allocation与normalize_once。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_use_electricity)
  - 上限：max(H_use_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 use_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 不带操作人员的其他物品租赁合格可用服务（`rental_service`）

每参考流1 Item(s)；实际区间T内已验收等效配置资产可用H小时，得到Q=H/24个服务件。分开不兼容功能/能力/卫生层，不计失败/不可用时段。

- 选定流：不带操作人员的其他物品租赁合格可用服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流


### 过程：配送、回收运输与包装（`logistics`）

#### 输入

##### 产品流

###### 租赁物品公路货运（`loaded_transport`）

必须执行的数量推导：按transport_modes仅选一种有文件的供应边界模式：mode_complete用一个原生载货服务参考R，其清单须明确含实际空驶段；该服务计一次，empty_transport不另计负荷。mode_split用已核实仅载货参考核算货物吨×载货千米之和，再加互斥兼容空驶车辆千米参考。任一展开前核实路线、车辆、载荷、共载份额、已含燃料及空驶范围；共享上游阶段不重复计。应用transport_modes、event_ownership及normalize_once。

原始采集及归一化条件：每参考流


按transport_modes仅选一种有文件的供应边界模式：mode_complete用一个原生载货服务参考R，其清单须明确含实际空驶段；该服务计一次，empty_transport不另计负荷。mode_split用已核实仅载货参考核算货物吨×载货千米之和，再加互斥兼容空驶车辆千米参考。任一展开前核实路线、车辆、载荷、共载份额、已含燃料及空驶范围；共享上游阶段不重复计。应用transport_modes、event_ownership及normalize_once。

- 选定流：租赁物品公路货运
- 流属性/单位：运输服务 / t·km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_loaded_transport)
  - 上限：max(H_loaded_transport)
  - 单位：t·km
  - 基准：每参考流，按 qa_matched_records 独立核对 loaded_transport
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 公路货运车辆空驶（`empty_transport`）

必须执行的数量推导：两种模式均记录实际空车回收/调位及失败访问车辆千米。仅mode_split按空驶距离/兼容原生空驶供应R计入；载货专用供应须排除该范围。mode_complete中已核实载货服务供应已含这些路段：保留实体证据，不再建立第二项空驶清单计入。包含范围未核实即未解决，不是零负荷或mode_complete。应用transport_modes、event_ownership及normalize_once。

原始采集及归一化条件：每参考流


两种模式均记录实际空车回收/调位及失败访问车辆千米。仅mode_split按空驶距离/兼容原生空驶供应R计入；载货专用供应须排除该范围。mode_complete中已核实载货服务供应已含这些路段：保留实体证据，不再建立第二项空驶清单计入。包含范围未核实即未解决，不是零负荷或mode_complete。应用transport_modes、event_ownership及normalize_once。

- 选定流：公路货运车辆空驶
- 流属性/单位：运输服务 / vehicle·km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`

###### 瓦楞纸箱（`carton`）

必须执行的数量推导：仅实际一次性纸箱；称量干材料；可重复包装另立原生寿命账本核对。 应用event_ownership与normalize_once。

原始采集及归一化条件：每参考流


仅实际一次性纸箱；称量干材料；可重复包装另立原生寿命账本核对。 应用event_ownership与normalize_once。

- 选定流：瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carton)
  - 上限：max(H_carton)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 carton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 低密度聚乙烯缠绕膜（`film`）

必须执行的数量推导：仅实际低密度聚乙烯缠绕膜；称量使用/损失及返回；其他聚合物另设原子行。 应用event_ownership与normalize_once。

原始采集及归一化条件：每参考流


仅实际低密度聚乙烯缠绕膜；称量使用/损失及返回；其他聚合物另设原子行。 应用event_ownership与normalize_once。

- 选定流：低密度聚乙烯缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：废物保管与实际完成处理（`treatment`）

#### 输入

##### 产品流

###### 非感染性可生物降解洗涤废水延时曝气活性污泥处理及二次澄清（`wastewater_treatment`）

必须执行的数量推导：条件性服务：对运营商验收的非感染性、可生物降解含洗涤剂洗涤废水，采用延时曝气活性污泥生物处理后经二次澄清。要求实际组成/活性表面活性剂、COD/BOD、pH、盐度、消毒剂残留及抑制/接纳证据；感染性、富溶剂或抑制生物处理的废物不适用本卡。原生量为实际完成声明生物/澄清阶段的湿进水千克，匹配相同组成/负荷供应R千克，必要时有实测体积-密度换算。供应边界须说明筛分/均衡、曝气、回流/剩余污泥管理、能源、直接排放及任何已含消毒/污泥最终去向；缺少的实际下游阶段用具体行添加，已含阶段不重复。实际替代技术各有具体服务卡。保留原Q、完成与待处理/情景之分及未核实UUID；应用waste_custody、treatment_obligation与normalize_once。EPA仅支持技术描述，不证明本实际废液相容、通用下水道去向或临床效力。

原始采集及归一化条件：每参考流


条件性服务：对运营商验收的非感染性、可生物降解含洗涤剂洗涤废水，采用延时曝气活性污泥生物处理后经二次澄清。要求实际组成/活性表面活性剂、COD/BOD、pH、盐度、消毒剂残留及抑制/接纳证据；感染性、富溶剂或抑制生物处理的废物不适用本卡。原生量为实际完成声明生物/澄清阶段的湿进水千克，匹配相同组成/负荷供应R千克，必要时有实测体积-密度换算。供应边界须说明筛分/均衡、曝气、回流/剩余污泥管理、能源、直接排放及任何已含消毒/污泥最终去向；缺少的实际下游阶段用具体行添加，已含阶段不重复。实际替代技术各有具体服务卡。保留原Q、完成与待处理/情景之分及未核实UUID；应用waste_custody、treatment_obligation与normalize_once。EPA仅支持技术描述，不证明本实际废液相容、通用下水道去向或临床效力。

- 选定流：非感染性可生物降解洗涤废水延时曝气活性污泥处理及二次澄清
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`; `epa-package-2000`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastewater_treatment)
  - 上限：max(H_wastewater_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wastewater_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃纸质图书（`waste_paper`）

必须执行的数量推导：仅实际产生的废弃纸质图书；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃纸质图书；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃纸质图书
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃数码照相机（`waste_electronic`）

必须执行的数量推导：仅实际产生的废弃数码照相机；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃数码照相机；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃数码照相机
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_electronic)
  - 上限：max(H_waste_electronic)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_electronic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃植物组织（`waste_plant_tissue`）

必须执行的数量推导：仅实际产生的废弃植物组织；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃植物组织；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃植物组织
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_plant_tissue)
  - 上限：max(H_waste_plant_tissue)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_plant_tissue
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含养分植物排水废水（`waste_plant_drainage`）

必须执行的数量推导：仅实际产生的含养分植物排水废水；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的含养分植物排水废水；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：含养分植物排水废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`rhs-houseplants`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_plant_drainage)
  - 上限：max(H_waste_plant_drainage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_plant_drainage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃三元乙丙橡胶拐杖脚垫（`waste_rubber`）

必须执行的数量推导：仅实际产生的废弃三元乙丙橡胶拐杖脚垫；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃三元乙丙橡胶拐杖脚垫；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃三元乙丙橡胶拐杖脚垫
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_rubber)
  - 上限：max(H_waste_rubber)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_rubber
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃钢制小提琴琴弦（`waste_steel`）

必须执行的数量推导：仅实际产生的废弃钢制小提琴琴弦；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃钢制小提琴琴弦；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃钢制小提琴琴弦
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_steel)
  - 上限：max(H_waste_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含洗涤剂清洗废水（`waste_wastewater`）

必须执行的数量推导：仅实际产生的含洗涤剂清洗废水；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的含洗涤剂清洗废水；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：含洗涤剂清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wastewater)
  - 上限：max(H_waste_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃瓦楞纸板（`waste_cardboard`）

必须执行的数量推导：仅实际产生的废弃瓦楞纸板；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃瓦楞纸板；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cardboard)
  - 上限：max(H_waste_cardboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cardboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃低密度聚乙烯缠绕膜（`waste_ldpe`）

必须执行的数量推导：仅实际产生的废弃低密度聚乙烯缠绕膜；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

原始采集及归一化条件：每参考流


仅实际产生的废弃低密度聚乙烯缠绕膜；按waste_custody独立记录产生、原受益对象/Q、组成、储存、发运、接收与处理完成；产生不代表已处理。实际新增光学/钟表/乐器/医疗/聚会资产废物流分别展开。

- 选定流：废弃低密度聚乙烯缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ldpe)
  - 上限：max(H_waste_ldpe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ldpe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

## 7. 分配与共产品处理

以下守恒账本及24小时约定为作者提出的候选方法。`ghg-product-2011`支持功能/边界及细分/物理关系原则，并不规定这些租赁公式，也不建立全影响合规。影响评价前对完整供应清单向量采用相同原生分配。

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_order | 先细分计量事件；否则采用已证明因果的能力/空间时间/事件驱动，纳入非租赁使用及失败/闲置预留等所有受益对象；份额和为1。记录替代方案与敏感性。仅收入不证明物理因果。 | `ghg-product-2011` |
| allocation_history | 保留原生N0（原取得数量）及供应商R。切点记录已计n_hist、剩余n_rem=N0−n_hist、过去受益对象/时间及能力历史。每个未来阶段用n_j=n_rem×w_j/K，K为剩余兼容已承诺/预计权重和；w包含因果归属的失败/闲置份额，失败时间不产出服务。仅将未计n_rem按新K重预测；保留已计历史。最终退役残量n_res=N0−n_hist−新计总和须向有据原受益者或披露残余责任计一次，不得清除或分给不存在的服务。 | `ghg-product-2011` |
| allocation_stock | 耗材保留批次原生数量、已计历史及未计结转向量。期初+收货+未用调入=未用调出+消耗+不可逆损失+期末+退货；仅计本期消耗/损失中的未计部分。已计部分转移不新增制造，但保留来源；未计损失即使无有用产出亦计一次。可重复维修件/附件有独立匹配寿命账本；本期维修事件不得自动使用资产寿命份额。 按 stock_ledger 逐批核对。未用调拨与收货、退回、耗用和损失互斥，内部调拨相抵，原记账历史和剩余制造负担随批次转给接收方一次。 | `ghg-product-2011` |
| allocation_waste | 废物产生与处理为不同事件。历史储存废物保留原产生者/受益者Q；本期实际完成处理归于原责任，不分给本期租赁产出或通用资产寿命份额。独立有据的长期处理义务须有原生L0/R、独立历史、剩余能力及残量账本。实际替换情景，或只计一次版本化实际减原计差值；不得叠加重复。 | `ghg-product-2011` |
| allocation_recovery | 实体追踪可重复返回、维修库存与回收产物。替代前须证明路线、质量与替代关系；不得自动计避免新购或租赁植物生物碳信用。供应侧回收约定及另报效益不得重复上游再生含量信用。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fleet | fleet | 资产取得及剩余制造负荷 | 实测及文件记录 | 原发票；每物品ID/型号/配置；N0；供应商R/单位/向量阶段；n_hist；原生n_rem；历史/本期/未来阶段日期；K；受益权重；退役残量 | 读取资产台账、原供应数据集及归档计入记录；检查数量/配置与实际状态，核对全体受益者及签署能力预测 交付前必须执行的推导及核对：按asset_ledger分配原生未计负荷；取得物品不重复计；仅除Q一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；实际供应原生R单位；能力小时 | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |
| cp_care | care | 周转公用设施、化学品、配件、排放与损失 | 实测及文件记录 | 事件/物品ID；风险类别；经验证器械说明；化学品/SDS批次及活性比例；期初/收货/消耗/损失/期末库存及已计历史；水体积/密度；千瓦时；替换质量/件数；物种排放/回收；实际受益者；新外部水；继承水批次/已计与未计供给向量；未用清水退回数量及转移责任；污排水组分；内部回用；蒸发；期末清水库存 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 称量成分/配件及损失，读取校准表计；核对实际配方、制造商相容性及清洁验收；排气采样或经验证物种质量平衡；不假定消毒路线；区分水表外部跨界与内部回用/污排；追踪未用退回责任，不计污水供给抵扣 交付前必须执行的推导及核对：归一化前确定事件受益对象；stock_ledger；分开已计批次；排放物种平衡；原生数量/Q；water_supply_ledger分开实体水与上游计入账本 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 逐成分千克；逐制品Item(s)；立方米及千克/立方米密度；千瓦时→兆焦；乙醇千克 | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |
| cp_care_components | care | 可重复/长期整备组件与事件耗材区分 | 组件原生寿命及事件记录 | 组件ID/材料/配置；重复使用依据或事件耗材标记；原始N0_c；供应R_c/单位/U_Rc/包含范围；历史原生n_hist_c及展开向量；剩余n_rem_c/向量；阶段日期；兼容剩余K_c/单位及验证驱动；每受益者/事件/Q_c；失败/闲置责任；修订；退役残量；库存批次已计/未计部分 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 读取组件原供应及历史计入证据；检查件数或称净组件；验证重复使用能力及原生单位；核对阶段/全受益者及退役。寿命证据缺失时保留本期事件/库存处理；不借用cp_fleet历史 交付前必须执行的推导及核对：care_component_ledger在历史/本期/剩余间守恒N0_c及其向量；耗材用事件库存路径；原生分配量仅除原Q_c一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 该组件Item(s)或千克；相同原生R_c单位；验证兼容能力单位；Q_c Item(s) | 每领用/维修/归还、阶段修订及退役 | 原取得至历史切点、本期阶段及剩余寿命 | 所有负责场址/客户/事件中的整备自有组件 | 每参考流 | 原发票、核实时正式身份、材料证据、校准、历史账本版本、能力驱动及残量闭合 |
| cp_plants | plants | 活体植物状态、培育添加与去向 | 实测及文件记录 | 物种/植物批次及数量；存活尺寸/状态；苗圃包含范围；投入水及排水；椰糠干/湿基准；KNO3比例/养分；其他成分；表计；修剪/死亡；干物质/碳证据；库存历史；受益者 | 交接/归还检查存活状态；计量灌溉/排水；称量基质/盐、修剪及死亡植物；收集标签与苗圃记录；气体仅按适用的物种特定方法计量 交付前必须执行的推导及核对：保留活体库存历史；核对水/养分/生物质并披露生长/蒸散/不确定性；不自动计吸收或处置信用；数量/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 植物件数；水/基质/成分/生物质千克；千瓦时→兆焦；能力小时 | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |
| cp_operation | operation | 已验收服务及运行/基础设施 | 实测及文件记录 | 功能/配置/组件数；合同；起止时间戳；验收；合格H；运行/闲置/失败区间；Q；电表/模式；客户使用清单；面积/空间时间受益者 | 合同与交接/归还及性能/卫生验收核对；扣不合格/重叠区间；运行/充电及共享场地分表，或验证实测运行模式 交付前必须执行的推导及核对：H为兼容验收小时；Q=H/24；共享用电分配给全受益者；原生数量/Q，产出恰为1 Item(s) 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 时间戳；配置能力小时；Item(s)；千瓦时→兆焦 | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |
| cp_logistics | logistics | 载货/空驶路段及实际包装 | 实测及文件记录 | 路段/车辆ID；载货及空驶里程；货物净质量；失败访问；共载受益份额；供应商R及包含空驶/燃料范围；纸箱与LDPE质量；可重复包装历史；mode_complete或mode_split；完整供应对实际空驶段的包含；仅载货排除；各原生R及阶段清单；无重复燃料/移动边界 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 核对发运、路线GPS/里程、地磅及归还接收单；按聚合物/材料称包装；独立检查空驶原生参考及排除项；选择一种模式前逐载货/空驶段验证来源阶段覆盖 交付前必须执行的推导及核对：transport_modes：mode_complete完整载货服务计一次且空驶不另计；mode_split仅载货m×d与空驶d/R_empty各计一次；共载和为1；包装库存核对；原生归属量/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 吨；千米；吨千米；车辆千米；千克；供应商R单位 | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |
| cp_treatment | treatment | 逐项废物及已完成处理 | 实测及文件记录 | 废物ID/组成；原产生者/服务/Q；期初储存；产生；发运；接收；实际完成；现场/在途/已收待处理；运营商/技术；供应商R；情景/实际版本；有据时独立L0/R义务/历史/能力；回收产物/排放；延时曝气/二次澄清完成；非感染可生物降解洗涤废水接纳；表面活性剂、COD/BOD、pH、盐度、消毒剂抑制；湿进水千克及兼容负荷供应R千克；湿体积/密度；筛分、均衡、曝气、澄清、污泥、消毒及最终去向的全部包含/排除 | 称量每条流并核对带日期转移清单及运营商完成证明；检查实际路线与组成相容。接收不等于完成；每项实际处理供应投入及残余产出分别添加；验证指明技术/组成/负荷及运营商生物处理接纳；不得以通用处理或发运接收单代替技术完成 交付前必须执行的推导及核对：期初+产生=现场+在途+已收待处理+已完成，按有据转移调整；实际完成归原Q并只替换一次情景；仅证明独立长期义务才用L0账本 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 逐流千克；原生供应商R单位；原Q服务Item(s) | 每事件及期末 | 完整实际T及期初历史、剩余寿命/退役 | 归属范围内全部服务场址、客户使用、供应商及废物保管者 | 每参考流 | 保留校准、带时间戳原始记录、核实来源范围、闭合与异常 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | 所有清单行 | Q为原受益服务分母；历史行使用Q_old并从本期服务总量排除这些计入。逐行先算原生归属n；n_service=n/Q；再以一个匹配上游参考U_R展开向量=(n_service/R)×U_R。若供应清单已展开/分配，保留其基准，不再重复分配或除Q。服务产出=Q/Q=1。 | n; Q; R; U_R | 每参考流原生与展开数量 | `ghg-product-2011` |
| asset_ledger | asset_book; asset_camera; asset_binocular; asset_plant; asset_clock; asset_violin; asset_crutch; asset_party_canopy | n_rem=N0−n_hist；n_j=n_rem×w_j/K；K为剩余受益权重和；保留原始N0/R、供应向量及各阶段历史。修订K仅重分剩余n_rem；退役n_res计一次。每切点n_hist+新计总和+n_remaining=N0。 | N0; n_hist; n_rem; w_j; K; cp_fleet | 除Q前原生资产归属数量 | `ghg-product-2011` |
| stock_ledger | detergent; ethanol; cloth; ferrule; string; battery; carton; film | 逐批次/单位期初+收货+未用调入=未用调出+消耗+不可逆损失+期末+退货。分开已计/未计部分及结转向量；仅本期消耗/损失的未计制造新增负荷。可重复电池/布独立原始数量/历史/能力账本；不重复制造。 在同一批次、计量状态和期间内，收货、退回与未用调拨互斥。完整调拨不计耗用或损失，接收方承接原数量、已记账历史及未记制造负担。控制边界内的调拨相抵。 | opening; receipts; consumption; loss; closing; returns; posting_history | 原生已计与结转数量/向量 | `ghg-product-2011` |
| period_allocation | care_electricity; use_electricity | 优先分表；否则e_j=e_total×driver_j/全受益驱动和，含可归属闲置/失败能力。千瓦时乘3.6=兆焦。保留表计闭合及实际驱动证据；仅除Q一次。 | meter_total; driver_j; all_drivers; cp_care; cp_operation | 归属原生能源 | `ghg-product-2011` |
| event_ownership | 所有清单行 | 先将本期实际维修、清洁、失败访问、包装损失及公用设施/处理事件归于因果负责服务。事件不自动成为寿命负荷。真正长期替换件或处理义务另立原始原生数量/参考/历史/能力账本，并保留残量。 | event_ID; beneficiary; native_quantity; original_Q; supplier_R | 原分母下原生事件负荷 | `ghg-product-2011` |
| plant_balance | irrigation_water; coir; potassium_nitrate; plant_electricity; waste_plant_tissue | 追踪物种/批次存活、苗圃边界，分开替换与生长。投入水=排水+蒸散+库存变化（含不确定性）；生物质先有干湿及碳基准再建吸收/释放。养分投入损失及排放须有物种特定实测/模型证据，不复制CO2因子或通用N2O默认值。 | species; nursery_scope; water; drainage; stock_change; biomass; nutrient_records; cp_plants | 闭合植物维护清单并明确缺口 | `rhs-houseplants` |
| waste_custody | 所有清单行 | 每个已识别废物来源保留期初+产生=现场+在途+已收待处理+已完成，并调整有据转移。产生、发运、接收及完成分开；仅核实完成原生处理展开为实际清单。原产生者Q跨期保持。实际替换情景或一次带符号版本化差值。 | waste_origin; generation; custody; completed; original_Q; supplier_R; version; cp_treatment | 闭合保管及不重复实际/情景清单 | `ghg-product-2011` |
| treatment_obligation | wastewater_treatment | 普通本期运行处理使用原事件/Q，不使用资产寿命份额。仅独立建立的长期义务可用原生L0/R及已计l_hist、l_rem、匹配剩余能力和残量。没有原生数量及供应基准不得分配处理环境向量。 | L0; R; l_hist; l_rem; capacity; residual; origin_Q; cp_treatment | 分开的事件/义务原生处理量 | `ghg-product-2011` |
| water_supply_ledger | care_water | 分别保持实体水与上游供给计入账本。期初清水+新外部收货=未用清水退回+污排水+蒸发+期末库存；内部循环仅作内部转移，不新增供给。逐批次保留已计历史及未计结转向量；仅未计供给消耗/损失或有据责任转移作新增归属。不扣污水，不自动给退回信用。供给R须匹配实际新水及继承向量。 | opening_water; fresh_receipts; unused_return; transferred_vector; dirty_water; evaporation; closing_water; reuse; prior_posts; cp_care | 除Q前闭合水组分及供给负荷平衡 | `ghg-product-2011` |
| transport_modes | loaded_transport; empty_transport | 每完整识别路线/来源边界只选一种模式。mode_complete：一个已核实完整载货服务原生n/R_complete×U_complete包含实际空驶，不另计空驶。mode_split：n_loaded/R_loaded×U_loaded_only+d_empty/R_empty×U_empty，载货源排除空驶阶段。所有共载及失败行程在除Q前仅分配一次；来源边界与实体路段均须互斥。 | mode; source_scope; route_legs; cargo_tonnes; distance; R_complete; R_loaded; R_empty; beneficiary_shares; cp_logistics | 每模式一个不重复原生运输展开 | `ghg-product-2011` |
| care_component_ledger | cloth; ferrule; string; battery | 仅有据可重复/长期整备组件使用独立原生N0_c/R_c及U_Rc。n_rem_c=N0_c−n_hist_c；保留已计原生/向量历史；n_j_c=n_rem_c×w_j_c/K_c，K_c为含已归属失败/闲置负荷的兼容剩余受益权重和。原生n_j_c/R_c×U_Rc展开后仅除其Q_j一次。修订保留已计历史，仅重分未计剩余；退役残量归原责任一次。N0_c=n_hist_c+新计总和+n_remaining_c及相同向量恒等式须闭合。一次性事件耗材改用stock_ledger/event_ownership；已计库存不再制造。 | N0_c; R_c; U_Rc; n_hist_c; n_rem_c; K_c; w_j_c; Q_j; residual_c; cp_care_components | 整备自有原生组件分配及剩余向量 | `ghg-product-2011` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_identity | 每行及参考 | 核实实际制品/化学组成/类型/环境室、原生属性及单位、供应来源与R；未解决服务/材料/废物/支持UUID须留空。电力ID不指定供应商/电压。 | 正式对象直读及实际产品/供应组成/参考文件 |
| quality_coverage | 全部过程层 | 采集完整实际期间、保留历史、客户使用及全体受益者；评估季节植物养护、医疗风险与归还质量。单一配方/制品不得成为类别通用默认。 | 带时间戳台账、表计、检查及客户记录；RHS/CDC有限作用 |
| quality_closure | 原生清单与环境展开 | 要求库存/制造/阶段/能力及保管闭合，兼容供应范围，一次分配及一次Q归一化；量化不确定性及实际与待处理情景。 | 可审计账本及事件/来源版本ID；`ghg-product-2011` |
| quality_ranges | 全部重要量 | 本文不建立经验数值范围、默认寿命、剂量、密度、公用设施因子、燃料/化学排放因子或处置比例。符合性使用前取得路线/化学/状态兼容记录及独立审查范围；报告缺证，不虚构窄区间。 | 实际采集协议及明确证据缺口登记 |

### 合成非单位闭合示例

下列数值是合成算术示例，不是观测数据、默认值或来源因子。两种语言保持相同原生基准与时间戳。

资产/历史：两件原始拐杖N0=2 Item(s)，供应R=1 Item(s)，合成U_R=(10千克化石CO2，0.01千克CH4)。已计n_hist=0.8对应(8,0.008)；n_rem=1.2对应(12,0.012)。切点将剩余预测K从240修为120能力小时；原0.8保持不动。本期预留[0,96)小时含72合格、12失败及12不合格闲置小时，H=72，Q=3；全部96预留小时因果归本期服务。另一受益者[96,120)小时有24合格小时，Q_other=1。因此K=96+24=120；本期n=1.2×96/120=0.96，另一n=0.24；0.8+0.96+0.24=2。本期原生/参考=0.96/3=0.32，展开=(3.2,0.0032)；另一/参考=(2.4,0.0024)；本期总(9.6,0.0096)+另一总(2.4,0.0024)+历史(8,0.008)=(20,0.02)，即完整原始负荷。失败/闲置12+12不产生Q但保留负荷。退役替代情景：在[0,96)之后取消另一预留，将剩余0.24一次计给本期负责服务；本期总变为1.2，每Q为0.4，向量(4,0.004)；历史0.8+本期1.2=2，剩余为零。不得再计被取消的另一0.24。

库存：原10千克洗涤剂活性成分中6千克制造已计，4千克为未计结转。本期Q=3时收1千克新未计库存，从旧未计批次消耗1.5千克并不可逆洒失0.5千克；期末3千克（旧2+新1）。实体4+1=1.5+0.5+3=5千克。旧原10=历史6+本期2+期末2；新1=本期0+期末1。本期制造数量每参考为2/3千克；剩余原生制造3千克结转，不再次计入。已计6千克为历史，不重新核算。任何部分已计实体批次均分开保留各部分及向量。洒失去向及实际处理另追踪一次，不删除制造损失。

保管/处理：本合成示例给定条件性延时曝气/二次澄清的组成、运营商接纳与供应边界，不代表已证实实际租赁废水。期初储存2千克废水归历史Q_old=1。本期Q=3产生5千克。发运4千克=旧2+本期2；接收4千克；实际完成3千克=旧2+本期1。期末现场本期3千克，在途0，已收待处理本期1千克；闭合2+5=3+0+1+3=7千克。本期待处理共4千克=3+1。合成实际处理供应R=1千克，U_R=(2千克CO2，0.002千克CH4)：历史实际2/R×U_R/Q_old=(4,0.004)；本期实际1/R×U_R/3=(2/3,0.002/3)。若本期原情景涵盖5千克，以实际1千克加明确分开的待处理情景4千克替换，或一次计带符号版本化差值。同一合成情景因子下，实际总(2,0.002)+待处理情景(8,0.008)=(10,0.01)；仅(2,0.002)为本期实际总量。旧储存废物绝不除本期3。不由本运行事件推定长期义务。

运输Q=3（mode_split）：载货0.1吨路段行驶10千米，得到1吨千米；其互斥合成供应R=1吨千米，U_R=(3千克CO2，0.003千克CH4)。空返6车辆千米采用独立供应R=10车辆千米，U_R=(4千克CO2，0.004千克CH4)，载货供应不含空驶。原生展开为1/1及6/10，总向量(3,0.003)+(2.4,0.0024)=(5.4,0.0054)；每参考=(1.8,0.0018)。空车货物吨千米为零不等于环境负荷为零。不得添加任一供应已包含的柴油/排放。这些合成CH4向量是给定参考清单，不由CO2公式推导。

水边界，合成Q=3：期初清水4千克含已计1千克及未计结转3千克；新外部收12千克均未计。退回未用新水2千克，并将其未计供给责任转给供应商库存；期末新水5千克。消耗9千克=期初4+新水5，形成污水中水组分8千克及蒸发1千克。实体4+12=2+8+1+5=16千克。内部回用3千克使总洗涤通过量12千克，但不新增外部供给。供给计入闭合：历史1+本期8+期末5+已转退回2=16千克；本期8=旧未计3+新5，故每参考新增归属供给8/3千克。合成供应R=1千克、U=(0.2千克CO2，0.0002千克CH4)，本期总(1.6,0.0016)，每参考(1.6/3,0.0016/3)；历史(0.2,0.0002)、期末(1,0.001)与转出(0.4,0.0004)闭合原始/外部总(3.2,0.0032)。污水中8千克水不抵扣供给；实际湿废水还含单独计量溶质，不假定其重8千克。未用退回的负荷转移若无证据，其数量/向量保留原责任。

含空返运输模式，合成Q=3：保留原mode_split示例的1载货吨千米加6空驶车辆千米。替代的mode_complete使用另一个已核实供应R_complete=1载货吨千米，其向量U_complete=(5.4千克CO2，0.0054千克CH4)须明确包含该10千米载货/6千米空返路线。仅计一次1/R_complete×U_complete，得到每参考(1.8,0.0018)，不得再计6/10×(4,0.004)空驶。两实体路段仍记录。示例相等总量为给定合成来源向量，不授权推定供应范围，亦不得叠加完整与分拆模式。

整备组件，合成Q_current=3：可重复相机电池配置含原N0_c=2组、R_c=1组、U_Rc=(12千克CO2，0.012千克CH4)。历史原生0.5组向量(6,0.006)；剩余1.5组向量(18,0.018)。cp_care_components下兼容剩余能力预测由360改180配置小时，不改变历史0.5。本期[0,90)小时含72合格+9失败+9不合格闲置；下一受益者[90,180)小时同样拆分。各H=72、Q=3；w_current=w_next=90、K_c=180。各分得1.5×90/180=0.75原生组，向量(9,0.009)，即每参考0.25组及(3,0.003)。原生0.5+0.75+0.75=2；向量(6,0.006)+(9,0.009)+(9,0.009)=(24,0.024)。失败/闲置份额均保留负荷且不产生Q。退役替代：首90小时后取消下一阶段，残0.75组一次计给本期原责任：历史0.5+本期1.5=2；本期每参考0.5组及(6,0.006)，无剩余/下一计入。一次性清洁成分不得进入此寿命示例，使用原事件/库存路径。

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_scope | 拒绝缺少功能层/配置/性能/卫生限定或无据等效；所列示例未出现不排除实际类别。 | `un-cpc3-2025` |
| validate_basis | 要求Q>0、验收H及时间戳闭合；产出1 Item(s)，原生属性/单位及供应R兼容。逐行协议须归属本过程；先分配后展开且归一一次。 | `ghg-product-2011` |
| validate_history | 检查N0/R、已计历史、阶段/能力/受益者历史、守恒修订及退役残量，含闲置/失败负荷。消耗/损失库存分清已计及结转向量；不重复制造，不漏不可逆损失。 | `ghg-product-2011` |
| validate_custody | 检查废物产生/储存/发运/接收/完成及原Q；以完成证据确定实际处理。分开待处理情景且实际替换/差值只计一次；长期义务仅限独立原生L0/R及匹配历史/能力。 | `ghg-product-2011` |
| validate_routes | 检查实际植物/医疗化学组成及制造商/运营商路线证据、物种特定排放模型及原生空车移动。空UUID与缺范围/来源边界保持未解决，不能声称完整符合。 | `rhs-houseplants`; `cdc-equipment-2008` |
| verify_stock_transfers | 逐批核对调出与接收记录，查明差额后再结账，不得把未解释差额当成损耗。 | `rhs-houseplants`; `cdc-equipment-2008` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 场址/期间/功能层特定产品服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 声明兼容租赁功能，并明确实体生命周期及实际/情景分开 |
| excluded_use | 类别通用因子；跨功能层比较；临床建议/批准；默认资产寿命；未指定处置；未经验证完整全影响符合性 |
| required_metadata | 全部参考限定、来源/R、原生及展开账本、阶段/库存/受益者/保管历史、实际期间与归属 |
| required_quality_disclosure | 已核实及未解决身份、实际与建模/情景/待处理阶段、范围缺口、不确定性、排除及供应商包含边界 |
| update_trigger | 功能/配置/物种/器械风险变化，修订能力/库存历史，来源/技术/路线变化，实际处理接收/完成或数据更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD Central Product Classification3.0 explanatory notes,30June2025, PDF396,400–402. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅完整类别/父类/相邻边界；无生命周期或强度因子 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011, chapters6/7/9, PDF29–33,38,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能/参考、生命周期及分配原则，GHG范围；具体租赁账本为作者候选方法；不建立全影响权威、实际物品因子或寿命 |
| rhs-houseplants | extension_guidance | Royal Horticultural Society, How to grow houseplants, retrieved2026-12-04. https://www.rhs.org.uk/plants/types/houseplants/growing-guide | 物种/环境、浇水/排水、施肥/基质及植物健康；不采用通用剂量、作物排放、苗圃因子或处置路线 |
| cdc-equipment-2008 | official_guidance | US CDC, Disinfection of Healthcare Equipment, Guideline2008; Ambulatory/Home Care section, retrieved2026-12-04. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/healthcare-equipment.html | 包括拐杖的非关键器械按场景清洁；不建立具体十二烷基硫酸钠/乙醇配方、通用消毒、当前当地法规符合性或临床批准 |
| epa-package-2000 | official_guidance | US EPA, Wastewater Technology Fact Sheet: Package Plants, EPA832-F-00-016 September2000, PDF1,2,5,6,7; retrieved2026-12-04. https://www.epa.gov/sites/default/files/2015-06/documents/package_plant.pdf | 仅延时曝气活性污泥、澄清及供应阶段描述；不采用数值设计/寿命/效率因子，不建立实际废水接纳、现行法规或临床效力 |
