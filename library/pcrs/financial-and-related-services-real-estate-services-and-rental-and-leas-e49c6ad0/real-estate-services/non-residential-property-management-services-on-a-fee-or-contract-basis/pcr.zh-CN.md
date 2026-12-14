---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.non-residential-property-management-services-on-a-fee-or-contract-basis
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 收费或合同基础上的非住宅物业管理服务


## 1. 范围与适用性

本类别为跨供应方、收费或合同基础上的非住宅物业管理，涵盖工业商业建筑、以非住宅为主的混合用途物业，以及有无建筑的农业、林业或类似土地。交付的是声明的管理义务，并非物业占用权或购买权。按仅行政协调、行政与实体养护结合、建筑物业、以非住宅为主的混合用途及仅土地农林管理分层。这些分层均可纳入，但足迹不互换。受管物业规模大，不证明其全部活动属于本输出。来源：unsd-cpc3-2025。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.non-residential-property-management-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 72212；范围对应类型为exact。映射接受状态以规范分类映射及其记录的决策为准，与方法学批准分开。 |
| covered_products | 收费或合同基础上的工业、商业、以非住宅为主混合用途、农业、林业及类似物业管理；行政及实际交付实体养护组成分层 |
| excluded_products | 体育休闲设施经营 96520；其他休闲娱乐设施经营 96990；住宅及分时物业管理；作为独立产品的自营出租交易、估价、经纪、建造及融资租赁；租户独立或作物木材输出 |
| representative_product | 指定组成组合与质量下，一个指定非住宅物业范围的管理义务小时 |
| production_route | 合同责任与验收 -> 管理行政 -> 实际自行或委托组成交付 -> 证据移交；配套资产、数字、出行及废物 |
| market_state | 已交付收费或合同管理服务；空置期间可能保留持续义务 |


## 3. 参考流

为保持机器解析，表中保留字段键：What（服务内容）、How much（数量）、How well（质量）、How long or cycle（期限或周期）、Inputs（计算输入）、Output（计算输出）、Requirement（要求）、Evidence（证据）、Source id（来源标识）、Type（来源类型）、Reference（文献引用）。采集协议字段依次为protocol_id（协议标识）、process_id（过程标识）、flow_role（流角色）、record_type（记录类型）、raw_fields（原始字段）、collection_method（采集方法）、unit（单位）、frequency（频次）、temporal_coverage（时间覆盖）、site_scope（场址范围）、aggregation_rule（汇总规则）、quality_evidence（质量证据）。这些字段键、规则标识、受控值和标准单位符号保留原样；下列说明及内容采用中文。

| 字段 | 值 |
| --- | --- |
| What | 对一个稳定且不重叠的非住宅物业或地块范围履行一个声明的管理组合 |
| How much | 一个已验收管理义务小时，以该定义服务项的 1 Item(s) 表达。Q 在一个同质分层内按验收实逝秒数/3600 计，不是通用物业数。 |
| How well | 记录服务组成清单、责任、巡检及响应频次、服务质量及验收；区分实际履行的持续或待命义务与未服务失败 |
| How long or cycle | 3600 实逝秒。UTC 时点、左闭右开 [start,end)、实际公历；精确裁剪至观察窗口及实际闰日；不作 30 天月或 365 天年换算。 |
| reference_flow_link | `management_output` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 非住宅物业管理义务小时 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 物业分层及用途; 稳定物业地块建筑范围及相关实测面积数量; 组成组合版本; 协调与实际交付区别; 所有者使用者执行方及采购委托主体; 质量验收; 管理覆盖计划及空置义务; UTC 端点窗口; 混合用途拆分及其他输出; 供应商边界; 原生参考维度; 资产阶段; 处理归属; 身份及完整性缺口 |

Item(s) 支持仅确立可计数性。将 3600 实测秒映射为一个定义服务项，是本方法的采集约定；既不确立天工服务身份，也不构成一般时间或面积流属性换算。不能据此通用比较不同物业规模或责任组合。缺失限定信息或 Q 时不得形成可用归一化结果。完全离散委托须记录实际交付区间及组合；仅有任务数不能产生时长。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `service_interval` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 采用 cp_reference 及 reference_q 采集 Q；一个服务项对应同一声明范围组合的 3600 实逝秒。保留规模及质量限定信息；要求 Q>0。 |
| `native_dimensions` | 所有清单行 | 实际原生属性 | 原生单位后归一到参考服务项 | 仅按实测维度基准及供应商 R 换算。kWh*3.6=MJ；面积、物业数、事件、人 km 与车辆 km 相互区别。采用 native_attribution 与 normalize_once。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 现有指定物业及合同范围；声明供应方资产历史与继承准备记录，不假定无负荷 |
| starting_condition_role | 服务清单起点条件，并非实物零负荷截断 |
| product_classification_scope | CPC72212 全部符合范围及功能分层 |
| recursive_input_rule | 同类别分包为具名独立服务投入，有自身范围、R 及责任；供应商向量消耗一次，不递归重复本地组成 |
| upstream_dataset_requirement | 单位相容的生命周期供应商，含来源年份、地域、技术及完整组成边界；保留明确继承向量与缺口 |
| disclosure | 责任矩阵、物业范围用途、实体交付与协调区别、所有排除独立活动、资产阶段、期间情景拆分、供应商重叠及不完整性 |


### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_class` | 所有过程 | 跨供应方覆盖 CPC72212 全类别：收费或合同基础上的工业、商业、以非住宅为主的混合用途及农业、林业和类似物业管理。UNSD 排除体育、休闲及娱乐设施实际经营；管理物业不自动成为场馆经营。租户独立制造、住宿、作物或木材生产销售、物业交易、自营出租、经纪、估价及融资租赁属于独立输出。对真正混合合同分层，不得删除农林土地。来源：unsd-cpc3-2025。 | unsd-cpc3-2025 |
| `responsibility_matrix` | 所有过程 | 清单前记录每项物业、地块、建筑及设备组成的所有者、使用者、合同义务、质量、任务、实际执行方、采购委托主体、实物流归属、供应商覆盖与证据。区分纯协调与实体工作交付；以代理身份付款本身不足以确定交付边界。纳入作为本输出实际委托交付的清洁、维护、巡检、修理、绿地工作或公用事业供应；保留第三方独立输出。归属不明即为缺口。政府设施管理指引在有限的公共物业背景下支持明确角色及服务分解；本矩阵为 PCR 采集设计，并非普遍强制的法律分配。来源：uk-fms001-2022。 | uk-fms001-2022 |
| `life_cycle` | 所有过程 | 纳入上游供应、供应方资产制造建造、维护翻新、服务运行、可归属采购、出行、数字基础设施及寿命终结。自有或租赁管理办公场所采用组成生命周期证据。不得仅因存在管理活动便将受管物业全部建造、租户消耗或森林碳储量归给管理方；逐项审查实际交付的资产服务组成及其他受益者。RICS 区分建筑资产隐含、运行、使用者及寿命终结阶段；其办公楼业主与租户示例并非通用管理方分配，也不涵盖裸露农地。来源：rics-wlc-2024；ghg-product-2011。 | rics-wlc-2024, ghg-product-2011 |
| `completeness` | 所有过程 | 每项纳入发生须有具体流卡及唯一数量归属方。列出的条件流卡为初始交换，并非穷尽的零清单：识别到供热、燃料、制冷剂、涂料、维修零件、机械、水源、废物及污染物时分别新增具体卡。直接燃烧、制冷剂或土地干预在可用完成前须有各自计量平衡与物种、匹配供应商及已记录的全影响方法；不得以通用流束或森林碳汇假设代替。分包服务向量已包含这些流时不得另在本地加入。实质路径缺失阻断完整性声称。来源：ghg-product-2011。 | ghg-product-2011 |
| `source_scope` | 所有过程 | 纳入供应方资本及间接活动是本 PCR 的明确边界选择。GHG 产品标准印刷第36页将资本品及间接活动列为非可归属过程，其本身不要求纳入；纳入时须披露。RICS 建筑资产评价本身不将客户资产分配给本管理服务。 |  |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `management` | 管理义务及行政工作 | required | 所有合同范围，包括仅行政管理 | 前景及配套服务生产 | 声明的 Q 个参考服务项 |
| `assets` | 供应方办公场所与计算设备 | required | 审查自有、租赁及供应商已覆盖资产；未发生须有证据 | 前景及配套服务生产 | 守恒的原始资产当量 |
| `digital` | 采购计算与传输 | conditional | 实际独立采购数字服务 | 前景及配套服务生产 | 原生计算小时与传输 GB |
| `travel` | 巡检及服务相关出行 | conditional | 实际供应方或必要增量参与者出行 | 前景及配套服务生产 | 带目的记录的人 km |
| `physical` | 委托或自行交付的物业养护 | conditional | 责任矩阵归属实际交付组成；包括仅土地物业 | 前景及配套服务生产 | 按任务计量的组成原生数量 |
| `waste` | 供应方废物保管及处理移交 | conditional | 实际供应方产生或可归属废物；供应商所有流保留在供应商内 | 前景及配套服务生产 | 分别保留外运与已处理数量 |


### 过程：管理义务及行政工作 (`management`)

#### 输入

##### 产品流

###### 交流电 (`admin_electricity`)

必须执行的数量推导：将计量的 kWh 乘以 3.6 转为 MJ；采用 native_attribution 后再采用 normalize_once。

原始采集及归一化条件：每参考流


纳入管理办公及现场管理直接计量用电。不得凭假设扣除租户电量；按证据区分租户回路及已包含在供应商数据中的用电。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_admin`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_admin_electricity)
  - 上限：max(H_admin_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 admin_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 无涂布办公打印纸 (`paper`)

必须执行的数量推导：逐原始批次分别保留已入账或继承与未入账子数量。U0+新增未入账收货 = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing。新增上游 B = 可归属 U_used + 可归属 U_irrecoverable_unused_loss，然后才采用 normalize_once 及供应商展开。既往已入账或继承的使用、损失质量仅转移既有负荷，不新增上游制造；未使用且未入账的期末或退回保留未入账状态，不新展开也不另给退回抵扣。下游废物去向另立账，不替代上游损失归属。 对分别归属的原生入账采用 native_attribution，然后才采用 normalize_once。

原始采集及归一化条件：每参考流


有实体打印时纳入；全电子交付须有未发生证据。

- 选定流: 无涂布办公打印纸
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_admin`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper)
  - 上限：max(H_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 非住宅物业管理义务小时 (`management_output`)

必须执行的数量推导：1 Item(s) = 对一个已声明且不重叠的物业范围，按指定质量交付 3600 实逝秒的管理组合；将 Q 归一为 1 个参考服务项。

原始采集及归一化条件：每参考流


仅为参考输出，不作上游展开。UUID 未解决；数量支持不验证时间换算或服务身份。

- 选定流: 非住宅物业管理义务小时
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference`
- 来源: `ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：供应方办公场所与计算设备 (`assets`)

#### 输入

##### 产品流

###### 笔记本电脑 (`laptop_capital`)

必须执行的数量推导：按 capital_phase 分配原始设备当量后采用 normalize_once；供应商范围包括制造和有证据的寿命终结情景。

原始采集及归一化条件：每参考流


纳入供应方自有或租用设备的服务消耗；云服务或办公供应商已包含同一设备时不得重复制造负荷。

- 选定流: 笔记本电脑
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 管理办公建筑建造 (`office_capital`)

必须执行的数量推导：原始建筑面积乘以可归属的守恒阶段份额；capital_phase 与 supplier_expansion 使用原始整栋建筑参考规模。

原始采集及归一化条件：每参考流


在供应商覆盖中分别标明供应方办公场所建造、维护翻新及寿命终结组成。此行不自动归入受管客户物业。

- 选定流: 管理办公建筑建造
- 流属性/单位: 面积 / 原始建筑 m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

### 过程：采购计算与传输 (`digital`)

#### 输入

##### 产品流

###### 预置虚拟机计算服务 (`vm_service`)

必须执行的数量推导：对预置 vCPU 按实逝秒积分后除以 3600；保留预留空闲；采用 digital_partition 后再采用 normalize_once。

原始采集及归一化条件：每参考流


采购云计算时纳入。供应商向量须声明电力、硬件、冷却、网络与基础设施覆盖；披露缺失组成。

- 选定流: 预置虚拟机计算服务
- 流属性/单位: 服务时长 / 指定内存与地点下的 vCPU h
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_vm_service)
  - 上限：max(H_vm_service)
  - 单位：vCPU h at declared memory and location
  - 基准：每参考流，按 qa_matched_records 独立核对 vm_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 公共互联网数据传输服务 (`data_service`)

必须执行的数量推导：不重叠的传输字节数除以 10^9，排除计算供应商已包含的传输；采用 digital_partition 后再采用 normalize_once。

原始采集及归一化条件：每参考流


仅计实际独立供应的传输边界；不得将应用请求次数默认换算为 GB。

- 选定流: 公共互联网数据传输服务
- 流属性/单位: 数据量 / GB
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

### 过程：巡检及服务相关出行 (`travel`)

#### 输入

##### 产品流

###### 电动列车旅客运输 (`rail_travel`)

必须执行的数量推导：汇总有证据的旅客 km 乘以不重叠的管理目的份额；旅客周转量已按乘客归属，不再分摊乘员；采用 normalize_once。

原始采集及归一化条件：每参考流


实际发生行程时纳入。其他方式须分别建立具体原子流卡及供应商边界；也须审查客户必要的增量到场活动。

- 选定流: 电动列车旅客运输
- 流属性/单位: 旅客周转量 / 人 km
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_travel`
- 来源: `ghg-product-2011`

### 过程：委托或自行交付的物业养护 (`physical`)

#### 输入

##### 产品流

###### 交流电 (`onsite_electricity`)

必须执行的数量推导：计量自行交付的水泵或清洁用电 kWh 后乘以 3.6；采用 native_attribution 后再采用 normalize_once。

原始采集及归一化条件：每参考流


仅计该管理组成内实际交付的设备运行，与 admin_electricity 及采购服务向量互斥。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_physical`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_onsite_electricity)
  - 上限：max(H_onsite_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 onsite_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 饮用自来水 (`tap_water`)

必须执行的数量推导：计量自行交付清洁或管理人员生活供水；采用 native_attribution 后再采用 normalize_once。

原始采集及归一化条件：每参考流


组成范围内有实体供水时纳入；租户生产或工艺用水须另行论证边界。

- 选定流: 饮用自来水
- 流属性/单位: 体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_physical`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tap_water)
  - 上限：max(H_tap_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 tap_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 次氯酸钠水溶液消毒剂 (`hypochlorite`)

必须执行的数量推导：逐原始批次分别保留已入账或继承与未入账子数量。U0+新增未入账收货 = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing。新增上游 B = 可归属 U_used + 可归属 U_irrecoverable_unused_loss，然后才采用 normalize_once 及供应商展开。既往已入账或继承的使用、损失质量仅转移既有负荷，不新增上游制造；未使用且未入账的期末或退回保留未入账状态，不新展开也不另给退回抵扣。下游废物去向另立账，不替代上游损失归属。 对分别归属的原生入账采用 native_attribution，然后才采用 normalize_once。

原始采集及归一化条件：每参考流


实际自行消毒时纳入；没有测定成分时不得默认剂量或将溶液质量换算为有效成分。

- 选定流: 次氯酸钠水溶液消毒剂
- 流属性/单位: 质量 / 指定浓度溶液 kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_physical`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hypochlorite)
  - 上限：max(H_hypochlorite)
  - 单位：kg of declared concentration solution
  - 基准：每参考流，按 qa_matched_records 独立核对 hypochlorite
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电动离心水泵 (`pump_capital`)

必须执行的数量推导：按 capital_phase 分配原始水泵当量后采用 normalize_once；运行电力另计。

原始采集及归一化条件：每参考流


自行交付实体抽水时纳入。仅当责任矩阵及服务组成可论证时归属客户自有泵建造，并保留其他受益者。

- 选定流: 电动离心水泵
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_physical_assets`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pump_capital)
  - 上限：max(H_pump_capital)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 pump_capital
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 窗户清洁服务 (`cleaning_service`)

必须执行的数量推导：按有证据的事件及物业采集验收的原生服务数量 B，并保留可归属失败返工负荷。先对原生 B 采用 normalize_once：仅一次 q=B/Q；再按 supplier_expansion 以正且单位相容的供应商 R 作 (q/R)*V。展开 I 已为最终每参考服务项输出，不得再次归一化。

原始采集及归一化条件：每参考流


仅在作为本管理输出的实际交付组成而委托时纳入；纯协调采集管理方投入，不任意归入第三方工作。供应商已包含的水、化学品、登高设备及出行不得再加。

- 选定流: 窗户清洁服务
- 流属性/单位: 清洁表面积 / 每次有记录清洁的 m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_procurement`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning_service)
  - 上限：max(H_cleaning_service)
  - 单位：m2 per documented cleaning event
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 地块边界巡检服务 (`boundary_inspection`)

必须执行的数量推导：按有证据的事件及物业采集验收的原生服务数量 B，并保留可归属失败返工负荷。先对原生 B 采用 normalize_once：仅一次 q=B/Q；再按 supplier_expansion 以正且单位相容的供应商 R 作 (q/R)*V。展开 I 已为最终每参考服务项输出，不得再次归一化。

原始采集及归一化条件：每参考流


农业、林业、工业等物业发生时纳入，包括无建筑地块。不包含独立的作物或木材生产。

- 选定流: 地块边界巡检服务
- 流属性/单位: 巡检边界长度 / 每次有记录巡检的 km
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_procurement`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_boundary_inspection)
  - 上限：max(H_boundary_inspection)
  - 单位：km per documented inspection event
  - 基准：每参考流，按 qa_matched_records 独立核对 boundary_inspection
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 立木修枝服务 (`tree_pruning`)

必须执行的数量推导：按有证据的事件及物业采集验收的原生服务数量 B，并保留可归属失败返工负荷。先对原生 B 采用 normalize_once：仅一次 q=B/Q；再按 supplier_expansion 以正且单位相容的供应商 R 作 (q/R)*V。展开 I 已为最终每参考服务项输出，不得再次归一化。

原始采集及归一化条件：每参考流


委托物业养护组成时纳入。以木材为另一产品的采伐须采用独立产品方法并分开共同作业；不得由此推定森林碳汇抵扣。

- 选定流: 立木修枝服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)，指定树木类别下验收的树木次
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_procurement`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tree_pruning)
  - 上限：max(H_tree_pruning)
  - 单位：Item(s) of accepted tree-event at declared tree class
  - 基准：每参考流，按 qa_matched_records 独立核对 tree_pruning
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 生活污水活性污泥处理服务 (`sewage_treatment`)

必须执行的数量推导：T 为独立凭证记录、可归属本服务的实际已处理原生数量，排除供应商已含处理。仅一次 qT=T/Q，再以正且相容的 R 作 (qT/R)*W。该处理产品仅属处理集合 k，不得同时属采购产品集合 j；展开 I 不再归一化。待处理情景数量另行标记，实际处理到达后替换而非叠加。

原始采集及归一化条件：每参考流


仅纳入由处理凭证及供应商边界确认、与 sewage 匹配的实际活性污泥处理路径。外排或待处理体积不等于已处理体积；其他或未知路径须独立具体流卡或明确未解决缺口。

- 选定流: 生活污水活性污泥处理服务
- 流属性/单位: 体积 / 实际处理污水 m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sewage_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sewage_treatment)
  - 上限：max(H_sewage_treatment)
  - 单位：m3 of wastewater actually treated
  - 基准：每参考流，按 qa_matched_records 独立核对 sewage_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 管理清洁产生的生活污水 (`sewage`)

必须执行的数量推导：以外运或排放量为主；按 waste_ledger 独立核对产生与储存；采用 normalize_once；仅由一个处理归属方展开处理。 实际匹配处理仅由条件流卡 sewage_treatment 在集合 k 中表示一次；未知或其他路径须有自身具体卡或明确缺口。

原始采集及归一化条件：每参考流


实际排放时纳入，必要时分别表征污染物。供水量不自动等于污水排放量。

- 选定流: 管理清洁产生的生活污水
- 流属性/单位: 体积 / 实测外运或排放的 m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_physical_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sewage)
  - 上限：max(H_sewage)
  - 单位：m3 at measured dispatch
  - 基准：每参考流，按 qa_matched_records 独立核对 sewage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：供应方废物保管及处理移交 (`waste`)

#### 输入

##### 产品流

###### 废弃无涂布办公纸再制浆服务 (`paper_repulping`)

必须执行的数量推导：T 为独立凭证记录、可归属本服务的实际已处理原生数量，排除供应商已含处理。仅一次 qT=T/Q，再以正且相容的 R 作 (qT/R)*W。该处理产品仅属处理集合 k，不得同时属采购产品集合 j；展开 I 不再归一化。待处理情景数量另行标记，实际处理到达后替换而非叠加。

原始采集及归一化条件：每参考流


仅纳入有路径及处理验收证据的 paper_waste 实际再制浆。回收率、残余物及其下游处理须由供应商覆盖或另设具体流卡；不自动给予回收纸抵扣。其他路径及未知去向须另建模或保留未解决。

- 选定流: 废弃无涂布办公纸再制浆服务
- 流属性/单位: 质量 / 实际再制浆废纸 kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_paper_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_repulping)
  - 上限：max(H_paper_repulping)
  - 单位：kg of waste paper actually repulped
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_repulping
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃笔记本电脑拆解及材料分选服务 (`laptop_dismantling`)

必须执行的数量推导：T 为独立凭证记录、可归属本服务的实际已处理原生数量，排除供应商已含处理。仅一次 qT=T/Q，再以正且相容的 R 作 (qT/R)*W。该处理产品仅属处理集合 k，不得同时属采购产品集合 j；展开 I 不再归一化。待处理情景数量另行标记，实际处理到达后替换而非叠加。

原始采集及归一化条件：每参考流


仅纳入与 laptop_waste 匹配、且 laptop_capital 寿命终结未已覆盖的实际拆解及材料分选。查明危险或残余部分的下游处理是否覆盖；缺失后续路径须设具体卡或明确缺口，不得假设为完整回收向量。

- 选定流: 废弃笔记本电脑拆解及材料分选服务
- 流属性/单位: 质量 / 实际拆解废弃笔记本电脑 kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_laptop_treatment`
- 来源: `ghg-product-2011`

#### 输出

##### 废物流

###### 废弃无涂布办公纸 (`paper_waste`)

必须执行的数量推导：计量外运质量；采用 waste_ledger 后再采用 normalize_once；下游处理恰好展开一次。 实际匹配处理仅由条件流卡 paper_repulping 在集合 k 中表示一次；未知或其他路径须有自身具体卡或明确缺口。

原始采集及归一化条件：每参考流


区分产生、保留库存与外运；回收收益情景不得成为负管理投入。

- 选定流: 废弃无涂布办公纸
- 流属性/单位: 质量 / 外运时 kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_waste)
  - 上限：max(H_paper_waste)
  - 单位：kg at dispatch
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃笔记本电脑 (`laptop_waste`)

必须执行的数量推导：按资产 ID 计量外运设备质量；采用 waste_ledger 后再采用 normalize_once；不得展开 laptop_capital 已包含的处理。 实际匹配处理仅由条件流卡 laptop_dismantling 在集合 k 中表示一次；未知或其他路径须有自身具体卡或明确缺口。

原始采集及归一化条件：每参考流


实际处置时纳入；再使用转移与处置路径分别标记并保持原始负荷连续。

- 选定流: 废弃笔记本电脑
- 流属性/单位: 质量 / 外运时 kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_laptop_waste)
  - 上限：max(H_laptop_waste)
  - 单位：kg at dispatch
  - 基准：每参考流，按 qa_matched_records 独立核对 laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `native_attribution` | 所有过程 | 阶段归属为原始记录 -> 原生单位换算 -> 互斥归属 -> 原生 B -> 仅一次 B/Q。直接或已归属记录须标记以绕过再次分摊。共享资源采用分别计量的活动驱动量，分母含全部受益者、失败返工任务及空闲能力。驱动量单位须相容；费用、租金、物业价值或代收租金不得作为通用实物分配。先细分服务；对剩余因果或其他关系作论证并披露敏感性。来源：ghg-product-2011。 相除前要求直接及共享数量已知、有限且非负。若 shared_j=0，则 B_j=direct_j，且不计算 d/D（D 可为零或缺失）。若 shared_j>0，则要求目标及完整受益者、失败、空闲驱动量有限非负，有限 D_all=sum(全部驱动量)>0，且 0<=d_target<=D_all；再计算 B_j=direct_j+shared_j*d_target/D_all。共享数量或驱动池未知、无效时阻断归属，不得置零。此分支前先作原生换算；直接或已归属数量绕过再次分摊。 | ghg-product-2011 |
| `capital_phase` | 所有过程 | 采用原始资产当量份额，不假设质量或寿命。每阶段将剩余原始负荷份额 F 与有证据的剩余能力 C 一起冻结。按 F*d/C 分配给互斥、有限且非负的驱动量 d；每项受能力上限约束且 sum d <= C，保留空闲、其他服务及失败工作。阶段关闭的 Fnext = F - sum(全部阶段入账)，含本阶段已分配量。寿命修订要么一致重述所有受影响既往入账，要么以守恒剩余及修订后剩余能力开启新阶段；不得重置全部原始负荷。原始整项资产供应商向量使用原始规模 R，不使用分配后楼面面积。翻新为独立定年增量，保留既往及阶段账并核对最终退役剩余。来源：rics-wlc-2024；ghg-product-2011。 | rics-wlc-2024, ghg-product-2011 |
| `supplier_expansion` | 所有过程 | 保持原生 B_j 与展开向量 I 的区别。选择 Q 后展开：q_j=B_j/Q，对每项互斥采购产品供应商向量 V_j 作 (q_j/R_j)*V_j，R_j 为正且单位相容。处理归属方仅展开实际已处理的原生 T_k/Q，并使用正的自身 R_k。直接采集基本流 E_e/Q 不作供应商展开，继承的已展开向量 H/Q 不再展开。因此 I = sum_j(B_j/(Q*R_j))*V_j + sum_k(T_k/(Q*R_k))*W_k + E/Q + H/Q；集合互斥，排除参考输出。不得将 I 回灌 B 或重复相除。已外运未处理保留明确缺口或标记情景，实际处理到达后替换。来源：ghg-product-2011。 三项明确的具体路径处理产品卡仅属集合 k，排除于 j；外运废物流行本身不触发展开。不匹配或未知路径、缺失下游供应商覆盖保留未解决。 | ghg-product-2011 |


## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终交换数量。各流卡的必须执行数量推导及协议采集方法仍是规范要求，包含全部条件、计算规则引用、原始量、库存平衡及Q归一化。汇总规则标识交付结果基准，不是原始观测基准。计量基准检查不验证这些推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_reference` | `management` | management_output | 合同范围与已验收区间登记 | 物业 ID；地块及建筑边界；合同组成版本；质量；分层；UTC 起止；窗口；验收；失败秒数；空置期义务 | 核对合同与完成或可用性证据；范围或质量变更时分段；计数前合并同一物业范围及管理组合的重叠区间；裁剪至观察窗口。保留所有失败、取消及暂停区间及负荷。 | seconds; Item(s) | 逐次变更及区间结束 | 整个观察窗口，UTC；公历及实际闰日 | 每个不重叠物业范围及一个功能等效分层 | Q = 验收的互斥实逝秒数之和 /3600；仅计实际交付义务。部分区间按确切秒数计，不计合同未来剩余 Q。失败及空闲工作负荷保留在同一服务池。Q 未知或为零时阻断归一化。 | 签署范围矩阵；验收日志；时间戳；重叠及空置核查 |
| `cp_admin` | `management` | admin_electricity; paper | 电表与消耗批次账 | 电表起止；kWh；打印纸质量；批次 ID；期初质量；期初已入账状态；收货；退回；期末质量；受益者驱动量；全部驱动量；直接标记；未入账期初；新增未入账收货；U_used；U_irrecoverable_unused_loss；U_unused_return；U_closing；继承的使用及损失 剩余账户标识及原生单位或向量；完整受益服务池标识；保留能力/因果w；转移入账标识；未分配余量 | 读取表计、库存及采购退回记录；分开标识供应商已覆盖电量；称纸质量或采用核实单张质量及张数。 交付前必须执行的推导及核对：实体消耗质量 = 期初 + 收货 - 未用退回 - 期末 - 分别计量的未用损失；保留整批质量平衡。逐原始批次分别保留已入账或继承与未入账子数量。U0+新增未入账收货 = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing。新增上游 B = 可归属 U_used + 可归属 U_irrecoverable_unused_loss，然后才采用 normalize_once 及供应商展开。既往已入账或继承的使用、损失质量仅转移既有负荷，不新增上游制造；未使用且未入账的期末或退回保留未入账状态，不新展开也不另给退回抵扣。下游废物去向另立账，不替代上游损失归属。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kWh; kg; 因果驱动量单位 | 每月及批次变化 | 同一窗口及可归属的前期准备 | 供应方行政回路及库存批次 | 每参考流 | 表计校准；发票；批次核对；供应商重叠图 |
| `cp_assets` | `assets` | laptop_capital; office_capital | 原始资产及能力阶段登记 | 资产 ID；原始规模；供应商 R；初始向量边界；原始份额；既往入账；阶段起点；F；C；能力速率；剩余秒数；全部驱动量；空闲；修订；退役 | 取得建造制造及维护记录；核对原始实物规模及覆盖组成；按实际计划或使用限制推导有证据的剩余能力；同时冻结阶段 F 与 C；记录全部入账。 交付前必须执行的推导及核对：按原始资产当量采用 capital_phase；维护翻新增量另列；保留未分配剩余并记录寿命终结归属；面积供应商仅乘一次原始规模。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | Item(s); 原始面积m2; 容量小时 | 购入、阶段变更、翻新及退役时 | 既往历史加选定窗口；未来情景另列 | 供应方原始整项资产及全部受益者 | 每参考流 | 资产原始规模证据；寿命及能力理由；不可篡改阶段账；供应商覆盖 |
| `cp_digital` | `digital` | vm_service; data_service | 预置及流量区间记录 | 资源 ID；vCPU；内存；预置起止；忙碌秒数；空闲秒数；发送及接收字节；预留；全部受益者；供应商覆盖 | 采集计费区间及预置日志，含预留空闲；标识网络端点及方向字节归属；核对供应商数据边界。 交付前必须执行的推导及核对：采用 digital_partition；预留、其他、未归属的所有权分区互斥；各分区内忙碌 + 空闲 = 预置。不得将预置与忙碌或预留与忙碌相加。秒 /3600 -> h；字节 /10^9 -> GB；GiB=2^30 字节。价格折扣不等于能力预留。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | vCPU h; bytes; GB | 按实际计费区间 | 裁剪至窗口，保留公历计费日期 | 实际供应方数字租户及共享能力 | 每参考流 | 预置日志；账单核对；单位及边界声明 |
| `cp_travel` | `travel` | rail_travel | 行程目的及乘客登记 | 行程 ID；人员；方式；起终点；km；管理目的份额；客户增量行程；供应商乘员边界 | 采集票据、路线距离及目的日志；区分租户普通独立出行与本服务造成的到场。 交付前必须执行的推导及核对：旅客 km 仅乘一次目的份额；若起于车辆 km，则采用有证据乘员转换为与供应商相容的旅客服务，不得二次分摊乘员。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | passenger km; 无量纲用途份额 | 每次行程 | 全部可归属行程，包括失败访问 | 供应方及必要增量参与者 | 每参考流 | 票据；行程目的；乘员及原生单位核查 |
| `cp_physical` | `physical` | onsite_electricity; tap_water; hypochlorite | 自行交付任务表计及批次账 | 任务 ID；组成 ID；责任归属；kWh；水 m3；溶液 kg；浓度；批次期初；既往入账；未用退回；期末；损失；直接标记；全部驱动量；未入账期初；新增未入账收货；U_used；U_irrecoverable_unused_loss；U_unused_return；U_closing；继承的使用及损失 | 将工单匹配责任矩阵；读取任务表计及化学品称量领用；取得供应商覆盖以排除采购服务资源重复。 交付前必须执行的推导及核对：化学品实体消耗 = 期初 + 收货 - 未用退回 - 期末 - 分别计量的未用损失；保留浓度及损失废物去向。逐原始批次分别保留已入账或继承与未入账子数量。U0+新增未入账收货 = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing。新增上游 B = 可归属 U_used + 可归属 U_irrecoverable_unused_loss，然后才采用 normalize_once 及供应商展开。既往已入账或继承的使用、损失质量仅转移既有负荷，不新增上游制造；未使用且未入账的期末或退回保留未入账状态，不新展开也不另给退回抵扣。下游废物去向另立账，不替代上游损失归属。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kWh; m3; kg溶液 | 每项任务及库存区间 | 窗口内全部完成及失败任务 | 建筑或仅土地物业的实际自行养护 | 每参考流 | 任务验收；校准表计；浓度证明；批次及组成归属 |
| `cp_physical_assets` | `physical` | pump_capital | 交付设备能力阶段登记 | 水泵 ID；原始数量；原始 R；供应商边界；既往入账；阶段 F；阶段 C；能力速率；剩余秒数；全部任务驱动量；空闲；退役 | 核对原始设备及全部用途；同时推导剩余能力并记录守恒剩余份额；区分客户生产抽水与本交付组成。 交付前必须执行的推导及核对：采用 capital_phase 后再采用 normalize_once；不假设泵质量或寿命，所有权变更后不重新分配全部负荷。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | Item(s); 容量小时 | 每阶段及任务 | 历史与窗口；未来情景另列 | 同一原始水泵全部受益者 | 每参考流 | 设备身份；能力证据；阶段平衡；责任协议 |
| `cp_procurement` | `physical` | cleaning_service; boundary_inspection; tree_pruning | 已验收组成服务采购记录 | 工单；委托主体；实际执行方；物业范围；服务类型；事件 ID；验收数量；原生单位；树木类别；供应商 R；覆盖资源；重叠；失败工作 | 按责任矩阵检查交付、采购及验收；取得供应商生命周期向量及参考维度；区分付款代理与本输出供应方。 交付前必须执行的推导及核对：按独立原子服务及匹配维度采集原生 B。采用 normalize_once 仅一次作原生 q=B/Q，再按 supplier_expansion 作 (q/R)*V；不得对展开 I 再采用 normalize_once。保留失败返工负荷及直接共享分支校验；面积长度树木数不互换。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | m2·清洁事件; km·巡检事件; 树木·作业事件 | 每项委托任务 | 窗口内全部可归属验收及失败工作 | 合同交付实体组成；包括裸地 | 每参考流 | 工作验收；供应商清单及 R；防重复登记 |
| `cp_physical_waste` | `physical` | sewage | 清洁污水排放及处理记录 | 流 ID；产生；期初储存；外排；期末储存；其他流出；已处理；处理归属；供应商覆盖；待处理 | 计量外排或追踪实际污水表关系；保留表征及处理凭证。区分供应商已包含废物。 交付前必须执行的推导及核对：采用 waste_ledger；以实测外排为主，储存平衡仅核对；实际处理体积仅有一个展开归属方，待处理另列。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | m3 | 每次外排及处理 | 分别记录产生、外排及处理日期 | 自行交付实体组成 | 每参考流 | 表计；外排及处理凭证；污染物证据 |
| `cp_waste` | `waste` | paper_waste; laptop_waste | 废物库存、外运及处理账 | 流 ID；资产或批次 ID；产生 kg；期初储存；外运 kg；期末储存；其他流出；已处理 kg；处理归属；待处理；供应商覆盖 | 外运时逐种具体废物流称重；核对储存质量并取得实际处理记录；标识既有资产寿命终结覆盖。 交付前必须执行的推导及核对：采用 waste_ledger；不得再次套用库存平衡改变实测外运。处理恰好展开一次；不自动给予避免生产抵扣。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | 每种具体废物流的kg数量 | 每次外运及处理 | 保留产生、外运、处理期间及期初库存 | 供应方控制流；供应商组成另分 | 每参考流 | 称重票；储存账；处理凭证；原始覆盖图 |
| `cp_sewage_treatment` | `physical` | sewage_treatment | 具体路径实际处理及覆盖登记 | 流 ID；废物行 ID；路径；凭证 ID；处理日期；实际 T；原生单位；供应商 R；处理归属；供应商已含标记；待处理；下游部分覆盖 | 读取实际处理验收及供应商生命周期边界；匹配具体路径流卡及原始废物流；分开外运储存记录及待处理情景。核对资产或服务供应商是否已含同一处理。 交付前必须执行的推导及核对：T 仅来自路径匹配的实际已处理数量及唯一归属；仅一次 qT=T/Q 后作 (qT/R)*W，且仅进入 k。排除供应商已含处理，不将外运当作 T；保留未知路径覆盖及待处理缺口。实际处理到达后以实际凭证替换待处理情景，不得两者叠加。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | m3 | 每项处理凭证及情景替换 | 分别保留处理日期及原始外运窗口 | 匹配的实际废物流及供应商已含全部部分 | 每参考流 | 匹配路径的处理凭证；供应商范围及 R；原始资产服务寿命终结覆盖；下游去向证据 |
| `cp_paper_treatment` | `waste` | paper_repulping | 具体路径实际处理及覆盖登记 | 流 ID；废物行 ID；路径；凭证 ID；处理日期；实际 T；原生单位；供应商 R；处理归属；供应商已含标记；待处理；下游部分覆盖 | 读取实际处理验收及供应商生命周期边界；匹配具体路径流卡及原始废物流；分开外运储存记录及待处理情景。核对资产或服务供应商是否已含同一处理。 交付前必须执行的推导及核对：T 仅来自路径匹配的实际已处理数量及唯一归属；仅一次 qT=T/Q 后作 (qT/R)*W，且仅进入 k。排除供应商已含处理，不将外运当作 T；保留未知路径覆盖及待处理缺口。实际处理到达后以实际凭证替换待处理情景，不得两者叠加。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg | 每项处理凭证及情景替换 | 分别保留处理日期及原始外运窗口 | 匹配的实际废物流及供应商已含全部部分 | 每参考流 | 匹配路径的处理凭证；供应商范围及 R；原始资产服务寿命终结覆盖；下游去向证据 |
| `cp_laptop_treatment` | `waste` | laptop_dismantling | 具体路径实际处理及覆盖登记 | 流 ID；废物行 ID；路径；凭证 ID；处理日期；实际 T；原生单位；供应商 R；处理归属；供应商已含标记；待处理；下游部分覆盖 | 读取实际处理验收及供应商生命周期边界；匹配具体路径流卡及原始废物流；分开外运储存记录及待处理情景。核对资产或服务供应商是否已含同一处理。 交付前必须执行的推导及核对：T 仅来自路径匹配的实际已处理数量及唯一归属；仅一次 qT=T/Q 后作 (qT/R)*W，且仅进入 k。排除供应商已含处理，不将外运当作 T；保留未知路径覆盖及待处理缺口。实际处理到达后以实际凭证替换待处理情景，不得两者叠加。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg | 每项处理凭证及情景替换 | 分别保留处理日期及原始外运窗口 | 匹配的实际废物流及供应商已含全部部分 | 每参考流 | 匹配路径的处理凭证；供应商范围及 R；原始资产服务寿命终结覆盖；下游去向证据 |


### 计算规则

| rule_id | 适用对象 | 规则 | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reference_q` | management_output | Q = 在同一不变物业范围、组成组合、质量及分层内，对验收、合并且裁剪至窗口的区间求 sum_s elapsed_seconds_s/3600；服务项为本方法定义的 1 小时约定。不得将重叠组成加为额外物业输出。 | elapsed_seconds_s; cp_reference | 参考 Item(s) 下的 Q | ghg-product-2011 |
| `native_attribution` | 所有清单行 | 相除前要求直接及共享数量已知、有限且非负。若 shared_j=0，则 B_j=direct_j，且不计算 d/D（D 可为零或缺失）。若 shared_j>0，则要求目标及完整受益者、失败、空闲驱动量有限非负，有限 D_all=sum(全部驱动量)>0，且 0<=d_target<=D_all；再计算 B_j=direct_j+shared_j*d_target/D_all。共享数量或驱动池未知、无效时阻断归属，不得置零。此分支前先作原生换算；直接或已归属数量绕过再次分摊。 | direct_j; shared_j; direct_flag; d_target; all_driver_records; D_all; cp_admin; cp_assets; cp_digital; cp_travel; cp_physical; cp_physical_assets; cp_procurement; cp_physical_waste; cp_waste | Q 前原生 B_j | ghg-product-2011 |
| `normalize_once` | 所有清单行 | Q>0 时 q_j = B_j/Q；B_j 为可归属原生数量，不是已展开环境向量；参考输出固定为 1 Item(s)。Q 未知或为零时停止相除，保留服务池及未解决输出状态。 归一化前执行residual_assignment；已归属失败闲置份额仅纳入一次。即使Q为正，非零未分配剩余也阻断完整结果。 | B_j; Q; cp_reference | 每个参考服务项的原生单位 q_j | ghg-product-2011 |
| `capital_phase` | laptop_capital; office_capital; pump_capital | alpha_target = F*d_target/C；下阶段 F = F - sum(本阶段全部入账)。能力 C = 有证据的剩余计划秒数/3600 乘以可用能力速率。F 与 C 一起冻结至阶段关闭；使用原始实物参考，不使用分配后规模。 | F; C; d_target; all_phase_postings; cp_assets; cp_physical_assets | 守恒的原始资产当量 B | ghg-product-2011 |
| `digital_partition` | vm_service; data_service | B_vm = integral provisioned_vCPU*dt_seconds/3600，在互斥预留、其他及空闲能力间归属一次；B_net = 归属的不重叠字节/10^9。仅扣有证据的供应商已含传输；零流量不取消真实预留。 | provisioned_vCPU; dt_seconds; bytes; reservation; cp_digital | 分别保留原生 vCPU h 与 GB | ghg-product-2011 |
| `waste_ledger` | sewage; paper_waste; laptop_waste | 期初 + 产生 = 实测外运或外排 + 期末 + 其他流出。实测外运外排为主；已处理由独立凭证及归属方记录。待处理 = 已外运但尚未确认处理，按流与期间核对；实际到达时替换情景，不得两者叠加。 | opening; generated; measured_dispatch; closing; other_outflow; treated; cp_waste; cp_physical_waste | 互斥外运及处理账 | ghg-product-2011 |
| residual_assignment | 失败、闲置及退役剩余账户 | 首次全受益者拆分后，失败、闲置及退役剩余账户与最终交付服务分子分开保留。逐项剩余原生量或继承向量A，按有证据的保留能力或因果工作量w_s识别受益的相容服务池。A非零时要求完整、有限、非负w_s及正sum(w_all)；只一次将A*w_s/sum(w_all)转入各池，同时从剩余账户移除相同量，原总量守恒。不得漏其他产品或混合不相容层，不得将全设施负担摊给一项管理输出，也不得仅按成功产出数量分配。零剩余跳过除法；无合理归属时保留未分配A并阻断完整归一化结果。Q=0池保留绝对负担，按有据后续队列结转或保持未解决，不产生零强度。已归属B或H跳过本转移；剩余重新归属不重复计资产原始份额。 | 剩余A；完整因果w；服务池入账标识；Q | 守恒最终B/H及明确未分配余量 | ghg-product-2011 |
| `supplier_expansion` | 所有清单行 | I = sum_j(B_j/(Q*R_j))*V_j + sum_k(T_k/(Q*R_k))*W_k + E/Q + H/Q；j 为采购产品，k 为归属处理，E 为直接采集基本流向量，H 为继承已展开向量；集合互斥，R 为正且维度相容；排除参考输出。 具体路径 sewage_treatment、paper_repulping、laptop_dismantling 仅进入 k，j 排除三者。qT=T/Q 先于 qT/R 展开；仅外运不触发展开。 | B_j; T_k; Q; R_j; R_k; V_j; W_k; E; H; cp_reference; cp_admin; cp_assets; cp_digital; cp_travel; cp_physical; cp_physical_assets; cp_procurement; cp_physical_waste; cp_waste; cp_sewage_treatment; cp_paper_treatment; cp_laptop_treatment | 每个参考服务项的展开 I | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | 所有过程 | 逐项组成及功能分层保留签署责任矩阵，包括无建筑农林地块；设施独立经营另列。 | 合同；组成归属；实际交付验收 |
| `dq_quantity` | 所有清单行 | 采用可追溯的正原生参考规模及确切换算；不得假设物业规模、默认寿命、未测质量或将缺失投入记零。条件流卡须有发生或未发生证据。 | 表计；库存及供应商记录；未发生证据 |
| `dq_time` | management_output | 分开已完成服务区间、期间资源记录、继承准备工作、未来义务及寿命终结情景；披露地域、公历、时间戳、验收及质量。 | 窗口核对；协议版本；服务投诉及整改 |
| `dq_lifecycle` | assets; physical; digital; waste | 记录供应商地域、技术、年份及建造制造、运行、维护、寿命终结覆盖；明确来源替代。不得由建筑方法推断未知农林排放或干预。 | 供应商向量边界；缺口及不确定性登记 |


### 合成一致性示例

以下虚构数字仅检验维度及守恒，不是实证系数。(1) 同一范围验收区间为 [00:00,02:00) 与 [01:00,03:00)，并集 Q=3，而非 4 个服务项。随后失败的 1 小时访问不产生验收 Q，但保留投入。共享 24 kWh 的驱动小时为目标 2、其他 3、空闲 1，则目标为 8 kWh=28.8 MJ；直接 1.5 kWh 另加 5.4 MJ，不再次分摊；B=34.2 MJ，B/Q=11.4 MJ/项。供应商向量按 R=3.6 MJ 时，展开为 11.4/3.6 倍 V，不再除 Q。(2) 原始整栋 1200 m2 办公楼向量的既往总入账为 0.30。开启修订阶段 F=0.70，剩余 C=4 小时/日*200 个实际计划日=800 能力小时；目标 120 小时、其他 180 小时、空闲 100 小时得到份额 0.105、0.1575、0.0875。本阶段入账合计 0.35，阶段剩余 0.35。下阶段修订剩余能力须采用剩余 0.35 及有证据剩余计划，不再用 F0.70。本阶段入账后退役核对为既往 0.30+本阶段 0.35+剩余 0.35=1。若供应商 V 为原始整栋建筑，目标 Q 前贡献为 0.105V；若 V 为每 1m2，则用 1200*0.105V=126V，不用 126*0.105V。(3) 预留 2vCPU 持续 5400 秒，即使零流量仍为 3vCPU h；独立 2500000000 字节=2.5GB。库存期初 2kg+产生 7kg、外运 6kg、期末 3kg 达到平衡；仅已确认处理的 4kg 作实际处理展开，另 2kg 待处理。外运仍为 6kg。
新增合成修复核查：(R1) 窗户清洁原生 B=18m2，Q=3 个服务项，供应商 R=2m2，则 q=6m2/项，再展开为每项3V；禁止将展开后的3V再除以 Q。(R2) 直接4MJ、已知共享0且 D0 时，不计算 d/D，B为4MJ。正共享6MJ、目标1小时、其他1小时及空闲1小时，则 D3小时，B=4+6*1/3=6MJ；Q3时每项2MJ。同一正共享池若 D0、D未知、驱动量负值或非有限、遗漏受益者或目标>D，则拒绝计算，不产生零结果。(R3) 未入账期初4kg+新增收货8kg=使用5+不可回收未用损失2+未用退回1+期末4=12kg。新增上游 B=7kg，包含损失；退回1及期末4保留未入账。另一个既往已入账2kg批次为使用1、损失0.5、未用期末0.5kg：使用与损失的1.5kg携带既有负荷，不新增制造。总量14kg=使用6+损失2.5+退回1+期末4.5。下游损失处理与该上游入账分开。(R4) 废纸外运6kg，其中实际再制浆4kg、待处理2kg，Q3且路径供应商 R2kg，则 qT=4/3kg/项，再仅在 k 中展开为每项(2/3)W；不得展开外运6kg、再加一个 j 项或重复待处理情景。若笔记本处理已含于资产供应商，即使有真实外运凭证也排除本地 k 贡献。


剩余归属例（合成）：上文共享24 kWh首次分给目标8、其他12、闲置4。有证据的剩余驱动2/3时，闲置转移1.6/2.4 kWh；最终目标9.6加直接1.5=11.1 kWh=39.96 MJ。Q3得13.32 MJ/项；11.4仅为剩余归属前分量，不是完整服务强度。最终共享总量仍24 kWh。

以上共享资源算例首先展示residual_assignment之前的初次分配；这些目标分量不是完整服务强度。须完成有证据的剩余转移，否则保留不完整结果；已最终归属份额不再转移。

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_and_identity` | 所有过程 | 核对符合 CPC 的分层及排除项、原始 PCR 身份、全部参考限定信息及确切输出行。参考服务 UUID 仍未解决；数量支持不等于服务身份。缺失身份阻断获批的下游匹配。 |  |
| `reference_and_time` | 所有过程 | 核查区间并集、窗口裁剪、验收及范围变化。Q 须已知且为正；保留失败、空闲及准备负荷。仅比较功能等效的物业范围、时长、组成质量及责任；公顷、m2、物业数、租金及已完成任务不得靠算术成为等价。 |  |
| `stage_conservation` | 所有过程 | 核查每项原始、原生、归属、B、Q 阶段归属、协议过程绑定及供应商 R。核对含失败空闲的共享总量、守恒资产阶段剩余、批次既往入账、废物外运与已处理记录及供应商重叠；禁止二次除 Q 或重复展开。 检查零共享绕过；正共享时拒绝为零、未知、负值、非有限或不完整的 D 或驱动量，要求 d<=D。将未入账使用及不可回收未用损失与余额、退回及继承入账核对。每项处理卡专属 k，有路径凭证匹配，与外运、待处理及供应商既有寿命终结互斥。 检查residual_assignment：失败闲置退役转移移除原剩余入账，只一次进入相容最终服务B/H；非零未解余量阻断完整性。 |  |
| `coverage_and_uncertainty` | 所有过程 | 分别报告已执行及跳过检查、缺失路径、来源范围、UUID 缺口、不确定性及待处理。本规则规定生命周期清单采集，不表示全影响或科学批准。复杂时间及资产代数可能超出有限检查器覆盖，须人工审查；结构通过不验证实证活动。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 合同范围内前景管理服务生命周期清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 独立审查及身份解决后，用于原生单位相容且管理组成、质量及物业范围等效的匹配；气候评价须明确选定表征方法 |
| excluded_use | 通用费用价值租金系数；整项物业或农林生产足迹；替代设施经营；由本草案作批准或比较优越性声称 |
| required_metadata | 全部参考限定信息；范围质量版本；Q 及窗口；验收失败空闲输出；实际责任矩阵；来源及供应商参考与 R；分阶段数量归属 |
| required_quality_disclosure | 缺失 UUID、来源限制、条件未发生、实体干预缺口、供应商覆盖、阶段库存处理剩余及已执行跳过检查 |
| update_trigger | 合同范围质量变化、资产能力寿命修订、供应商边界变化、新实体活动或身份及证据更新 |


## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, original PDF394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅完整72212范围及邻近类别排除；不提供数量、因子或生命周期分配 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF29–31,37–40,60–66 (printed27–29,35–38,58–64). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能参考流、可归属生命周期过程、分配及透明数据缺口；为温室气体方法，并非全影响 LCA。本文件方程与示例为作者记账设计，不是来源规定的类别系数。 |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment,2nd edition, Version3 August2024; PDF17–20,25–29,210–213; Figure2 and AppendixP. https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | 仅建筑资产生命周期组成区别及办公楼责任示例。仅气候；不提供通用管理方分配、裸地覆盖、实证寿命或资产阶段系数。 |
| uk-fms001-2022 | official_guidance | UK Government Property Function, Facilities Management Standard001: Management and Services,16March2022; §§1.1–1.2,3.2,7.12–7.17,7.21. https://www.gov.uk/government/publications/facilities-management-standards-for-govs-004-property/facilities-management-standard-001-management-and-services | 有限公共物业设施管理角色、责任及交付服务示例。第3.2节排除纯商业回报持有物业。不构成通用商业农林管理覆盖、现行法律声称、LCA 边界或数值因子。 |
