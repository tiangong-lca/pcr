---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-water-sewerage-and-drainage-projects
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 给水、污水及排水项目工程服务

## 1. 范围与适用性

本类别覆盖以下四个层次的项目设计、方案、研究及相关工程：(a) 饮用水输配、泵站、水库与储水、输配水干管、主要用于地方饮水供应的水坝及海水淡化；(b) 雨水管理、排水与滞蓄、主要用于防洪的水坝；(c) 非工业废水收集、处理与处置；(d) 灌溉系统、输水管道及主要用于灌溉的水坝。范围不受服务商品牌及交付技术限制。示例清单可以扩展，不将类别限于示踪中试。`un-cpc-2025` 仅支持分类。

排除工业废水工程（83326）、主要用于水力发电的工程（83324）、主要用于运输的水坝与运河（83323）、独立于具体项目的咨询（83310）、施工执行及供水或处理服务销售运营。多用途水坝或工业与市政混合废水合同须明确用途并细分，披露未解决范围。工程验收不构成监管项目批准。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-water-sewerage-and-drainage-projects |
| classification_refs | CPC 3.0 83327 |
| covered_products | 第 1 节全部四类项目工程层次 |
| excluded_products | 工业废水工程；客户施工与设施全寿命运营；第 1 节排除项 |
| representative_product | 一个边界明确且已验收的工程任务；声明项目子类 |
| production_route | 确定任务书；调查、建模与设计；条件性勘测试验；技术复核；交付并结算有限职责 |
| market_state | 专业服务交付件，可为数字或实物；不设通用设施容量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 具有记录交付件的特定给水、污水或排水项目工程 |
| How much | 一个已验收任务，声明项目规模与范围 |
| How well | 合同完整性、技术复核与验收条件；不暗示超出工程职责的水力性能 |
| How long or cycle | 记录启动至验收日期，并明确有限合同纠正或试验事件及关闭条件 |
| reference_flow_link | engineering_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 给水、污水及排水项目工程服务任务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 项目层次与主要用途; 位置; 技术规模; 交付件列表; 纳入与排除范围; 研究日期; 验收条件; Q 责任组; 有限试验与纠正职责; 存在时的中试化学性质及路线; 供应方已含范围; 待完成事件 |

上述限定信息必须在数据包元数据或等效说明中声明。计数属性支持不能确定服务流身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| assignment_basis | engineering_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q 为有限正数且兼容的已验收任务数量；各行每参考流数量仅在责任分配后除以 Q 一次。验收输出为零时阻止独立归一化结果。 |
| energy_basis | office_electricity; field_electricity; followup_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh = sum(W*h)/1000，MJ = 3.6*kWh；保留校准电表增量及边界。 |
| mixture_basis | pilot_water; sodium_chloride; brine; brine_treatment | 体积或已识别组分的混合物总质量 | m3; kg | 质量体积换算采用实际密度及条件。氯化钠组分质量不能代替盐水总质量或已完成处理投入。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原始任务书及已取得证据、实测期初库存、资产阶段历史与原始产生责任组 |
| starting_condition_role | 已声明工程服务生产边界，不预设零负荷起点 |
| product_classification_scope | 四层次特定给水、污水与排水项目工程；排除工业废水 |
| recursive_input_rule | 外购同类别任务保留为边界不重叠且 S 兼容的供应方投入；不得自递归 |
| upstream_dataset_requirement | 单位、参考数量 S、地域、时期、技术、交付及已含范围矩阵兼容；身份与性能缺口保持明确 |
| disclosure | 分别披露客户模型情景与真实工程资源、遗漏、待完成职责、库存状态及供应方重叠 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_resources | foreground_service | 纳入真实可归属的工程办公、计算、现场、实验室或中试、复核与交付资源，以及一致披露的共用资产和间接活动。下列条件性计量卡为作者提出的候选前景协议，不是通用工程配方。`ghg-product-2011` 仅支持一般单位、边界与披露原则。 | ghg-product-2011 |
| boundary_client | foreground_service | 客户设施数量、设计水吞吐量、全寿命泵送预测、处理药剂与运行排放属于研究输出，不自动构成本工程服务的交换。独立客户施工或运营研究须选择自身合理的目标、范围与方法；避免影响声明须有另行支持的反事实。联合国分类不具有生命周期评价或反事实方法授权。 |  |
| boundary_routes | foreground_service | 为未列出的每种实际化学品、燃料、制冷剂、纸张或试片废物、基本排放物种及具体处理路线增加独立原子卡与协议。判定缺席须有证据，未知不等于零；不能仅靠单位兼容选择化学身份、技术与实际去向。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| office | 任务、建模与设计 | required | 全部任务 | 服务生产 | 每参考流 |
| field | 调查、现场及中试 | conditional | 存在真实合同勘测、试验、中试或调试职责 | 计量支持工作 | 每参考流 |
| delivery | 复核、交付及有限后续工作 | required | 全部任务；后续投入仅在实际履行时纳入 | 参考交付及事件结算 | 每参考流 |

### 过程：任务、建模与设计（`office`）

#### 输入

##### 产品流

###### 办公用电（`office_electricity`）

强制数量确定规则：分别计量设计与模型运行、办公照明及实际内部后续工作的用电；剔除已含于云服务供应方的重复用电。应用 electricity 后仅归一化一次。

分别计量设计与模型运行、办公照明及实际内部后续工作的用电；剔除已含于云服务供应方的重复用电。应用 electricity 后仅归一化一次。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_office_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_office_electricity)
  - 上限：max(H_office_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 office_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 可重复使用工作站制造（`workstation`）

强制数量确定规则：仅对同一台式配置中符合条件且尚未展开的制造阶段应用 asset_ledger；已携带负荷的物理移动不调用供应方。

仅对同一台式配置中符合条件且尚未展开的制造阶段应用 asset_ledger；已携带负荷的物理移动不调用供应方。

- 选定流：台式工程工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_workstation`
- 来源：`ghg-product-2011`

###### 图纸用纸消耗（`paper`）

身份适用限定：此 UUID 只识别本卡声明的实际物料及其原生质量基准，不选择供应过程，也不证明经验因子或地域适用性。实际品级、含水状态、规格、供应商 S 及到货运输和包装边界仍按原协议核验；不相符的变体须另建原子行或保持身份未解决。本绑定仅适用于经实际规格证实符合该流未涂布无木纸等级的图文用纸，不用于废纸、包装或已印刷成品；保留原有化学浆限定，不能把官方名称理解为不含化学木浆。原已声明克重（包括适用时的80 g/m2）及实测面积、张数和质量条件不变；该 UUID 不证明特定克重或成品裁切规格。

强制数量确定规则：依据 stock_ledger 称量实际耗用纸张及不可逆损失；化学浆基不构成通用组分比例。

依据 stock_ledger 称量实际耗用纸张及不可逆损失；化学浆基不构成通用组分比例。

- 选定流：无涂层无木纸 `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper)
  - 上限：max(H_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外购专业任务（`specialist`）

记录实际外购且边界明确的复核单元、供应方 S 与范围；不得递归回到同一任务。内部后续工作使用真实办公或现场资源行，不得虚构外购次数。

- 选定流：特定给水工程设计复核服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：记录实际外购且边界明确的复核单元、供应方 S 与范围；不得递归回到同一任务。内部后续工作使用真实办公或现场资源行，不得虚构外购次数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specialist`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_specialist)
  - 上限：max(H_specialist)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 specialist
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：调查、现场及中试（`field`）

#### 输入

##### 产品流

###### 现场及试验用电（`field_electricity`）

强制数量确定规则：仅纳入合同工程任务真实发生的勘测、水力台架、泵试验或调试用电；不纳入客户设施全寿命预测。应用 electricity。

仅纳入合同工程任务真实发生的勘测、水力台架、泵试验或调试用电；不纳入客户设施全寿命预测。应用 electricity。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_field_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_field_electricity)
  - 上限：max(H_field_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 field_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 可重复使用压力记录仪制造（`logger`）

强制数量确定规则：对原始记录仪组件制造阶段应用 asset_ledger；区分租赁已含供应、自有制造与实际运行用电。

对原始记录仪组件制造阶段应用 asset_ledger；区分租赁已含供应、自有制造与实际运行用电。

- 选定流：电子水压数据记录仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_logger`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_logger)
  - 上限：max(H_logger)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 logger
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 实际现场出行（`rail`）

仅计实际合同勘测、试验或复核行程；使用真实乘客距离与兼容供应方 S，不重复加入牵引用电。

- 选定流：电力城际铁路旅客运输服务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：仅计实际合同勘测、试验或复核行程；使用真实乘客距离与兼容供应方 S，不重复加入牵引用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rail`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_rail)
  - 上限：max(H_rail)
  - 单位：passenger-km
  - 基准：每参考流，按 qa_matched_records 独立核对 rail
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 供应试验用水（`pilot_water`）

仅当此供应等级真实进入合同水力、示踪或中试试验时纳入；采用校准水表体积，或实测质量及相匹配密度，不采用客户供水吞吐量。

- 选定流：市政饮用自来水
- 流属性/单位：体积 / m3
- 数量规则：仅当此供应等级真实进入合同水力、示踪或中试试验时纳入；采用校准水表体积，或实测质量及相匹配密度，不采用客户供水吞吐量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pilot_water`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pilot_water)
  - 上限：max(H_pilot_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 pilot_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性示踪盐（`sodium_chloride`）

仅用于有证据的氯化钠示踪方案；称量产品总质量，记录纯度与库存部分；不设通用化学配方，不以营养元素代替。

- 选定流：工业级固体氯化钠
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：仅用于有证据的氯化钠示踪方案；称量产品总质量，记录纯度与库存部分；不设通用化学配方，不以营养元素代替。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sodium_chloride`
- 来源：`ghg-product-2011`

###### 条件性管材试片（`pe_coupon`）

强制数量确定规则：仅计实际破坏性试验的试片质量；使用 stock_ledger 并检查供应方已含范围，不采用客户干管设计公里数。试片实际废物路线须有独立原子路线卡。

仅计实际破坏性试验的试片质量；使用 stock_ledger 并检查供应方已含范围，不采用客户干管设计公里数。试片实际废物路线须有独立原子路线卡。

- 选定流：PE100 聚乙烯给水管试片
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pe_coupon`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pe_coupon)
  - 上限：max(H_pe_coupon)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pe_coupon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性已完成盐水处理（`brine_treatment`）

强制数量确定规则：仅用于运营方核证的兼容盐水：入口为接收的氯化钠水溶液；阶段为热蒸发、结晶及冷凝水与盐分离；出口为实测分离冷凝水和盐。必须采用已完成处理投入基准 S。运输、冷凝水最终排放或回用、盐处置仅在供应方明确证实时纳入，否则增加准确路线卡并披露缺口。不假定产率、抵扣或通用路线。应用 treatment_register。

仅用于运营方核证的兼容盐水：入口为接收的氯化钠水溶液；阶段为热蒸发、结晶及冷凝水与盐分离；出口为实测分离冷凝水和盐。必须采用已完成处理投入基准 S。运输、冷凝水最终排放或回用、盐处置仅在供应方明确证实时纳入，否则增加准确路线卡并披露缺口。不假定产率、抵扣或通用路线。应用 treatment_register。

- 选定流：氯化钠示踪盐水热蒸发结晶处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_brine_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_brine_treatment)
  - 上限：max(H_brine_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 brine_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 产生的示踪盐水（`brine`）

计量产生的混合物总质量，在存储与后续处理期间保留原始产生责任 Q；此废物输出不调用供应方。真实处理为独立 brine_treatment 投入。

- 选定流：氯化钠水溶液示踪盐水废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：计量产生的混合物总质量，在存储与后续处理期间保留原始产生责任 Q；此废物输出不调用供应方。真实处理为独立 brine_treatment 投入。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_brine`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_brine)
  - 上限：max(H_brine)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 brine
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：复核、交付及有限后续工作（`delivery`）

#### 输入

##### 产品流

###### 实际内部后续工作用电（`followup_electricity`）

强制数量确定规则：连接原始任务 Q 与事件编号的真实交付复核或有限合同纠正用电；待完成估算保持分离。应用 electricity 与 event_register。

连接原始任务 Q 与事件编号的真实交付复核或有限合同纠正用电；待完成估算保持分离。应用 electricity 与 event_register。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_followup_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_followup_electricity)
  - 上限：max(H_followup_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 followup_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已完成工程任务（`engineering_output`）

每参考流固定为 1 Item(s)，即交付件及有限职责明确的已完成验收任务。Q 计数兼容的已验收任务，不是水立方米、工程工时或客户资产寿命。

- 选定流：给水、污水及排水项目工程服务任务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_engineering_output`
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

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_shared | foreground_service | 先细分。正值共用池须在上游展开前依据有限非负因果驱动量分配至所有受益方，包括失败、返工与闲置。正值池要求驱动量总和为有限正数。已知零池跳过除法；未知为缺口。失败和闲置责任须到达实际负责的已验收责任组，不得终结于零输出中间账户。无已核证接收方时阻止完成。GHG 第 9 章支持一般细分与物理关系层级，不支持下列候选台账算法的具体规定。 | ghg-product-2011 |
| allocation_asset | foreground_service | 逐原始制造阶段记录互斥的已最终记账历史、符合条件且未展开的原生剩余量 R，或已展开的有符号环境向量 V。每个分支前均验证有限非负 N0、R、C、d，0<=R<=N0，0<=d<=C，原始历史已核对且 V 各分量有限。合法 d=0 时不除法并保持 R、V、C 与历史，即使 C=0 且仍有剩余负荷也如此。正 d 要求 C>0。原生 D=R*d/C、R_next=R-D；携带 D_V=V*d/C、V_next=V-D_V；两者均 C_next=C-d。已知零 R 或 V 在状态验证后跳过除法，但正使用仍扣减容量。仅原生 D 可调用兼容制造供应方；携带 D_V 仅直接记账一次；已记账实物移动不新增调用。前瞻容量修订保持剩余 R/V 及全部历史。退役将每项残余归于已核证负责组，否则保持阻断缺口；不设任意寿命，不抹去负荷。 |  |
| allocation_stock | foreground_service | 逐材料批次核对期初实存加收货等于使用加不可逆损失加结存；区分历史实物耗用与仅制造已最终记账。识别实物部分属于已最终记账、未展开原生或携带状态。仅新增合格制造原生量展开一次；相关携带向量仅直接记账一次；纳入不可逆未使用损失并另计真实具体处理。不自动给予再生成分或客户避免影响抵扣。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | office | 办公用电 | collected_record | 电表编号；起止千瓦时；运行与任务编号；办公占用；后续事件编号；云服务已含范围 | 经校准分表读数或已验证的功率时间记录，核对账单及所有受益任务。 | MJ | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_workstation | office | 可重复使用工作站制造 | collected_record | 序列号；中央处理器；内存；存储；已含显示器与组件；N0；R；C；d；阶段历史；有符号 V；受益方；退役 | 配置与原始采购制造记录，结合运行和剩余容量台账；不得推定设备质量。 | Item(s) | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_paper | office | 图纸用纸消耗 | collected_record | 等级；批次；期初实存；收货；历史实物耗用；制造已记账、原生未展开及携带部分；使用；损失；结存；去向 | 校准称重、领纸和打印任务记录，盘点并分别核证废物去向。 | kg | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_specialist | office | 外购专业任务 | collected_record | 合同；交付件；复核覆盖范围；完成单元；S；已含范围矩阵；任务编号 | 核对供应方交付件、验收、合同与兼容定量参考。 | Item(s) | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_field_electricity | field | 现场及试验用电 | collected_record | 台架；电表；起止千瓦时；瓦；小时；试验编号；失败试验；闲置；合同职责 | 校准电表或经验证的负荷时间积分，并连接见证试验与场址记录。 | MJ | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_logger | field | 可重复使用压力记录仪制造 | collected_record | 记录仪序列号；传感范围；精度；外壳；已含电池；N0；R；C；d；使用、失败与闲置历史；V；供应方 S | 资产登记、校准证书、带时间戳部署及退役证据；不设默认寿命。 | Item(s) | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_rail | field | 实际现场出行 | collected_record | 车票；起点；终点；实际乘客人数；距离；取消记录；供应方边界 | 核对有效车票、实际出行证明与路线距离；取消车票不证明出行。 | passenger-km | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_pilot_water | field | 供应试验用水 | collected_record | 水质等级；水表编号；起止立方米；质量；密度；温度；试验编号；循环；盐水去向 | 校准水表；称重换算须有记录条件下密度；核对封闭试验质量平衡。 | m3 | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_sodium_chloride | field | 条件性示踪盐 | collected_record | 批次；纯度；毛质量；皮重；库存台账；试验编号；溶解盐；残余盐；盐水样本 | 校准天平及试剂领用回收记录；分别核对氯化钠组分与盐水总质量。 | kg | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_pe_coupon | field | 条件性管材试片 | collected_record | 管材等级；批次；试片尺寸；皮重与净重；历史已记账制造；破坏性耗用；切割损失；剩余；实际废物路线 | 校准试片称重与见证机械试验记录；仅凭尺寸不能确定质量。 | kg | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_brine_treatment | field | 条件性已完成盐水处理 | collected_record | 产生责任组；原始 Q；废物批次；化学性质；产生；存储；发运；接收；完成；运营方；技术；S；冷凝水与盐质量及实际去向；版本；被替换情景 | 签署的运营方完成证明及过程质量平衡证据，另存交接收据、情景版本和下游去向证明。 | kg | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_brine | field | 产生的示踪盐水 | collected_record | 试验编号；原始 Q；水质量；氯化钠质量；浓度；盐水总质量；留样；泄漏与去向证据；存储、发运、接收与完成编号 | 校准总质量称重与化学采样；水与氯化钠组分平衡不能确定未知实物去向。 | kg | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_followup_electricity | delivery | 实际内部后续工作用电 | collected_record | 事件编号；原始责任组与 Q；职责；到期；实际时间；电表；千瓦时；原情景；结算版本 | 实际复核工时与分表或已验证功率时间记录；对应预测仅替换一次。 | MJ | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |
| cp_engineering_output | delivery | 已完成工程任务 | collected_record | 合同；交付件编号；项目层次；范围；验收日期；兼容验收数量 Q；有限职责；修订；失败与取消责任 | 核对签署验收、交付登记及原合同范围；防止重复计算修订。 | Item(s) | 每次读数、批次或事件 | 完整任务责任组及相关历史库存、资产和事件记录 | 具名执行办公室、现场或实际运营方 | 每参考流 | 带时间戳原始记录；校准或合同；单位与范围核对；披露未解决字段 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| electricity | office_electricity; field_electricity; followup_electricity | kWh=sum(W*h)/1000 或校准电表增量；MJ=3.6*kWh。先分配可归属 MJ 再 normalize_once。 | W; h; kWh; 电表边界 | 原生用电 MJ | ghg-product-2011 |
| normalize_once | 所有清单行 | q_reference=已分配实际原生量 / 原始有限正数 Q。环境向量采用相同原始 Q，但与原生交换分离。参考输出=1 Item(s)。 | 已分配数量; Q | 每参考流数量 | ghg-product-2011 |
| supplier_expand | office_electricity; workstation; paper; specialist; field_electricity; logger; rail; pilot_water; sodium_chloride; pe_coupon; brine_treatment; followup_electricity | 仅符合条件的未展开上游产品或服务输入调用供应方：n=q_native/S，供应方参考 S 必须为相同单位范围且兼容的有限正数。V 为有符号环境向量，绝非 S。先分配原生量，再展开一次，最后归一化一次。废物产生、直接基本排放与参考输出不调用供应方；真实处理为独立具体服务投入。 | q_native; S; 供应方已含范围矩阵 | 供应方调用次数或明确缺口 | ghg-product-2011 |
| asset_ledger | workstation; logger | 每次提取前应用 allocation_asset；保留原始 N0、已最终记账量、R 或 V、C、d、全部受益历史、容量修订版本及退役责任。不使用与零负荷为不同分支。 | N0; R; V; C; d; 历史 | 互斥原生 D 或直接携带 D_V 及剩余状态 | ghg-product-2011 |
| stock_ledger | paper; sodium_chloride; pe_coupon | 按实测实物部分及原始制造历史应用 allocation_stock；不展开已最终记账或携带移动。 | 期初库存; 收货; 使用; 损失; 结存; 阶段历史 | 合格原生制造量及另行直接记账的携带向量 | ghg-product-2011 |
| treatment_register | brine; brine_treatment | 产生废物保留原始产生责任组与 Q。核对产生、存储、发运、接收、完成量及化学性质。接收不等于完成。当前处理采用实际已完成投入范围；历史存储废物可按历史 Q 处理。待完成与情景记录分离；真实版本替换对应情景部分或仅记一次版本差额，不得两者并计。运行处理不能取得资产寿命份额或通用持久义务。 | 原始 Q; 批次; 化学性质; 交接保管; 完成; S; 版本 | 仅一次真实处理及明确待完成范围 | ghg-product-2011 |
| event_register | followup_electricity | 非交换事件登记将有限真实合同复核、试验或纠正职责绑定原始责任组与 Q，以及真实执行资源行和协议。记录待完成范围及真实与情景版本；以替换或一次差额结算。不得制造外购支持次数。 | 事件; 原始 Q; 职责; 执行资源行; 版本 | 已绑定实际资源与未解决待完成职责 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_scope | 全部记录 | 匹配项目层次、地点、时期、用途与供应方已含范围；量化真实相关资源并披露不确定性。不设默认设施寿命或资源强度。 | 合同；原始记录；边界矩阵 |
| quality_fate | 化学品与废物 | 守恒混合物总量并单独核对氯化钠组分。平衡残余不等于空气排放：各物种实测或模型排放须有环境介质及去向证据；未知保留缺口。 | 称重；纯度；采样；完成与去向记录 |
| quality_history | 资产、库存与事件 | 保留不可改写的原始责任组、已最终记账历史与量纲台账；披露未解决 UUID 与待完成范围。不自我批准，不夸大来源支持范围。 | 版本台账与原始收据 |

### 合成演算检查（非默认值）

以下数值均为合成。令 Q_A=2 个兼容验收任务，Q_B=1。30 MJ 办公池的驱动为 A=4 小时、B=2 小时，则 A=20 MJ、B=10 MJ，各责任组均为每参考流 10 MJ。兼容电力供应方 S=5 MJ：归一化前分别调用 4 次与 2 次，各为每参考流 2 次。直接物种排放绝不使用该供应方公式。已知零池跳过除法；未知池或驱动阻止计算。

原生记录仪阶段：原始 N0=2 Item(s)，已最终记账历史=0.8，合格 R=1.2，C=120 记录仪小时。A 使用 30 小时成功任务与 10 小时失败任务；B 承担 20 小时闲置。总 d=60，D=0.6：A=0.4、B=0.2；R_next=0.6、C_next=60。兼容制造 S=2 Item(s) 得 0.2 与 0.1 次调用，随后各为每参考流 0.1 次。0.8+0.4+0.2+0.6=2。前瞻 C 从 60 修订为 90 时，R=0.6 与已最终记账 1.4 不变；若选择退役，则残余 0.4 归 A、0.2 归 B，闭合 N0=2。责任未知则保留缺口。同一未记账阶段的替代携带表示（绝不叠加）：V=(12,-3) 为抽象环境分量单位 (E1,E2)，C=120，同样 d=60 得 D_V=(6,-1.5)、A=(4,-1)、B=(2,-0.5)、V_next=(6,-1.5)；制造调用为零。这些抽象分量仅演示记账，不是二氧化碳或排放因子。修订保持 V_next；退役逐个有符号分量守恒。合法 d=0 且 C=0 时保留剩余负荷，不进行 0/0。历史负值、非有限量或 d>C 均在零负荷捷径前阻止处理。

纸张批次：原始 20 kg 中 8 kg 制造已最终记账，其中期初前仅 5 kg 已发生实物耗用。期初实存=15 kg（3 已记账+12 原生未展开）。当前 A 使用 6 kg（3 已记账+3 原生），不可逆损失 1 原生 kg，结存 8 原生 kg：15=6+1+8。仅 4 kg 新制造可调用 S=5 kg 供应方，总调用 0.8 次，即每参考流 0.4 次；3 kg 已记账移动新增调用为零。制造历史变为 12 已最终记账+8 剩余=20；实际损失处理须另计，没有具体路线不能宣称处理完成。

原始 A 责任组的封闭合成氯化钠示踪试验：100 kg 供应水在实测合成密度 1000 kg/m3 下为 0.1 m3，加 1 kg 氯化钠得到 101 kg 盐水，氯化钠质量分数为 1/101；按 Q_A=2，每参考流为 0.05 m3 水、0.5 kg 氯化钠及 50.5 kg 盐水总量。封闭容器计量证明无损失，故不推定空气排放。部分结算时，发运并接收 80 kg，已完成 60 kg，现场存 21 kg（101-80=21），运营方存 20 kg（80-60=20）：101=60+21+20。已完成处理 S=10 kg 得真实调用 6 次或每参考流 3 次；待完成 41 kg 单列，不记为真实调用 10.1 次。最终见证完成全部 101 kg，实测得到 100 kg 冷凝水及 1 kg 盐；本例供应方证据包含冷凝水最终回用及盐处置，无未交代去向。最终 10.1 次调用或每参考流 5.05 次替换先前 6 次，或仅追加一次差额 4.1 次。删除匹配批次的 41 kg 待完成情景。若最终去向未核证，路线仍不完整，不得默默闭合。旧存储批次的后续处理保留其原始 A/Q_A，不转为当前运营责任组。

A 的有限内部纠正事件 E 预测 4 kWh，实际已完成工作 1 kWh，另有 3 kWh 待完成。真实 followup_electricity=3.6 MJ，供应方 S=5 MJ 得 0.72 次调用，随后为每参考流 1.8 MJ、0.36 次。E 最终真实总量=3 kWh，替换先前 1 kWh 真实总量（或仅追加一次 2 kWh 差额），关闭预测职责并删除其 3 kWh 待完成情景；最终为 10.8 MJ、2.16 次调用，即每参考流 5.4 MJ、1.08 次。内部工时及工作站提取量仍连接实际执行协议；不虚构外购专业复核次数。未解决或逾期的合同试验职责保持明确，并阻止全面关闭声明。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | foreground_service | 要求一个固定输出、有限正数原始 Q、全部限定信息及一致分母；服务 UUID 缺口须明确，不用计数属性代替。 |  |
| validate_conservation | foreground_service | 核对每项原生、携带及实物历史、零使用分支、全部责任接收方、剩余容量、阶段互斥、供应方 S 及仅一次归一化。未知、负值或非有限实物操作数、无法匹配的正值池均阻止完成。 |  |
| validate_route | foreground_service | 核对真实化学性质、水表、混合物与组分平衡、产生与交接与完成状态、运营技术、原始 Q、真实与情景版本及全部下游去向。未知排放或去向、未完成事件保持不完整；不默认零或通用处置。 |  |
| validate_translation | foreground_service | 两种语言保持行、规则、来源及过程身份、单位、数量、限定信息与执行条件一致。新增真实清单须有原子具体行与所属过程协议。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 工程服务生产数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 范围已声明的兼容特定项目工程服务清单 |
| excluded_use | 自动计算客户施工或全寿命运营、监管批准、通用水处理因子或避免影响 |
| required_metadata | 全部参考限定信息、原始 Q、来源与供应方范围、事件与库存历史、真实与情景版本 |
| required_quality_disclosure | UUID 缺口、计量不确定性、排除与待完成过程、处理去向缺口及比较限制 |
| update_trigger | 范围或验收交付变更；实际完成；库存或容量修订；供应方或路线证据变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pages 422–425, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅支持完整四层次类别及相邻用途与排除边界；不支持清单因子、技术配方或生命周期分配授权 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pages 28,31,36,42,62–63 (PDF 30,33,38,44,64–65), https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般服务功能单位与参考、边界及排除披露、细分与分配关系。该温室气体标准不能验证全环境影响生命周期评价、具体路线、候选容量库存事件算法或合成数值 |
