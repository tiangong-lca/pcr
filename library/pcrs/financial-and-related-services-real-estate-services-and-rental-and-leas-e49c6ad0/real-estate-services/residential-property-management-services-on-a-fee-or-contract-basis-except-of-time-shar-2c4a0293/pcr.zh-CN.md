---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.residential-property-management-services-on-a-fee-or-contract-basis-except-of-time-shar-2c4a0293
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 按收费或合同提供的住宅物业管理，不含分时所有权物业

## 1. 范围与适用性

本跨服务商类别覆盖按收费或合同提供的房屋及其他住宅物业、公寓楼、以住宅为主的混合用途建筑、住宅移动房屋场地、共同所有住宅的管理，以及独立租金代收。排除分时所有权物业管理。联合国定义决定适用职能，并不规定本核算模型（un-cpc3-2025）。

保留三个功能分层：仅代收委托；行政或协调管理；实际提供或委托物理物业运行的管理。仅代收委托不得被改写为完整设施管理。场地、整栋建筑、单套住宅、共有公共物业及代收委托是不同的管理对象，须声明数量、尺寸和组件责任。共同所有权不得将一次公共服务按每位共有人重复计数。移动房屋场地管理不必包含住户移动房屋的制造或所有权。比较须保持相同分层、对象定义、义务、质量和期限；同一CPC代码并不足以合并不同服务包。

本PCR规定服务清单架构。GHG Protocol支持功能定义、生命周期归属和分配原则；RICS提供建成资产生命周期阶段检查框架。两者针对气候核算，不证明全环境影响LCA完整性、住宅法定责任、经验数量或通用数字分配公式。下述等式是作者制定的核算要求，须用实际前景记录核验；缺失影响覆盖必须披露。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.residential-property-management-services-on-a-fee-or-contract-basis-except-of-time-shar-2c4a0293 |
| classification_refs | CPC 3.0 72211；范围对应类型为exact。映射接受状态以规范分类映射及其记录的决策为准，与方法学批准分开。 |
| covered_products | 房屋、公寓、住宅为主混合物业、住宅移动房屋场地及共同所有住宅的仅代收委托、行政管理和物理管理 |
| excluded_products | 分时所有权管理；自营物业出租或买卖；作为独立产出的估价或经纪；作为独立产出的施工；租户独立家居活动 |
| representative_product | 对一个已识别对象、按指定义务提供的一份住宅管理服务包 |
| production_route | 合同与组件责任审查；履行委托；实际协调或物理运行；采购；结项和废物链 |
| market_state | 已交付的收费或合同服务；观测期清单与明确区分的未来义务情景 |

## 3. 参考流

为保持机器解析，表中保留字段键：What（服务内容）、How much（数量）、How well（质量）、How long or cycle（期限或周期）、Inputs（计算输入）、Output（计算输出）、Requirement（要求）、Evidence（证据）、Source id（来源标识）、Type（来源类型）、Reference（文献引用）。采集协议字段依次为protocol_id（协议标识）、process_id（过程标识）、flow_role（流角色）、record_type（记录类型）、raw_fields（原始字段）、collection_method（采集方法）、unit（单位）、frequency（频次）、temporal_coverage（时间覆盖）、site_scope（场址范围）、aggregation_rule（汇总规则）、quality_evidence（质量证据）。这些字段键、规则标识、受控值和标准单位符号保留原样；下列说明及内容采用中文。

| 字段 | 值 |
| --- | --- |
| What | 对一个明确管理对象履行规定的住宅管理义务；声明仅代收、协调或物理运行分层 |
| How much | 一份服务包；同质连续委托为一个对象在声明期限D_ref内的服务；离散代收委托为一次已完成的合同代收工作流程，不以收回金额定义 |
| How well | 合同规定的交付物、响应或检查要求、公共区域范围和完成证据；区分未履行工作并披露质量缺陷 |
| How long or cycle | 声明以经过秒数计的D_ref及带时区的日历起止点；离散模式声明工作流程起止点和已完成范围 |
| reference_flow_link | managed_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 住宅物业管理服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 管理分层; 对象类型、标识、数量及尺寸; 共同或公共所有权组件边界; 服务责任矩阵; 连续或离散模式; D_ref或工作流程规格; 观测窗和时区; 质量与交付物; 空置或闲置义务; 实际物理服务和供应商边界; 地域和年份; 资产剩余容量和既往记账基准; 影响覆盖及缺口 |

数量支持仅说明可计数的服务包，不验证尚未解决的服务UUID，也不将件数转换成面积、时间或租金。具体数据集须附所有限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | managed_service | 物品数量 | Item(s) | 连续Q=sum_j观测窗内对象j经核验的合同义务覆盖秒数/D_ref，D_ref须为有限正数；仅除一次。时钟计量实际维持的合同待命覆盖，包括空置且无事件的期间，不是员工劳动秒数或住户在场时间。同对象同义务规格的覆盖区间先取并集去重，再排除未履约或暂停区间；同一服务包内同时存在的义务不得重复乘计。只汇总同质对象和义务。离散Q计去重和去撤销后的指定已完成流程数；两模式分开。归一化前Q须为有限正数。 |
| time_boundary | managed_service | 经过时间 | s | 用半开区间[start,end)并裁剪到观测窗，采用含闰日的实际公历和实际时区偏移；1 h=3600 s，1日=86400经过秒数。日历月和年按实际端点，不自动替换为30日或365日。声明有限正数D_ref。覆盖待命及暂停、未履约、取消端点须与员工出勤分开核验；同对象同义务重叠区间取并集，扣除排除区间后再计覆盖秒数。 |
| energy_conversion | management_power,common_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 读取kWh后按1 kWh=3.6 MJ转换一次；保留正式属性名称作为电力能量参考，并不表示燃烧。 |
| native_basis | 所有清单行 | 供应商原生参考 | 原生单位 | 区分m2建筑面积、m2-pass清洁、资产件数、vCPU h、GB-month、乘客公里、kg、m3和服务包。换算须有原始尺寸与正数供应商参考R；金额、费用、租金及物业价值不是物理分母。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别管理委托、观测义务、继承资产和组件登记，以及带既往记账标记的期初材料和废物库存 |
| starting_condition_role | 服务生命周期核算边界；不假定继承资产或期初库存无负担 |
| product_classification_scope | 联合国适用的全部住宅收费或合同管理职能，保留独立分层 |
| recursive_input_rule | 同类别分包按实际原生服务投入和一个供应商边界记录，不递归重复其内部资源 |
| upstream_dataset_requirement | 实际公用资源、资本制造或施工、维护、办公场所、数字服务、出行和处理的供应商清单向量；匹配声明的参考数量、生命周期阶段、地域和时间 |
| disclosure | 责任与组件矩阵将每项物理服务、资产阶段和处置指定给唯一清单归属方；披露遗漏或未知组件，分开披露未来情景义务 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_responsibility | 采集前将每项合同组件归入服务商协调、服务商运行、服务商委托或业主及租户独立范围，并附实际交付记录和供应商包含内容。合同付款路径本身不决定物理负担归属。按归属使用量纳入管理服务商场所、设备、数字和出行资源。 | ghg-product-2011 |
| physical_lifecycle | 纳入实际委托或运行的公共区域能源、水、清洁、维修、更换、基础设施容量及废物。对交付物理运行所用公共结构、场地道路和设备，纳入有证据的施工或制造、维护及寿命末期归属部分；仅协调服务纳入协调资源，不自动纳入被维护资产。整套住宅施工及租户家居消耗不自动成为管理投入。合同实际交付的其他组件须新增原子卡片纳入。 | rics-wlc-2024,ghg-product-2011 |
| supplier_ownership | 各组件选择供应商完整服务或自营拆分，禁止同时采用。记录阶段重叠，不扣减假想的建筑节能。租户或业主独立活动虽排除在管理产品外，仍须在矩阵中可见，不得据此声称物业无环境影响。 | ghg-product-2011,rics-wlc-2024 |
| occurrence_boundary | 下列卡片是具体采集候选，并非穷尽物料表。逐卡记录发生或不存在；真实未列出的热、燃料、化学品、替换件、制冷剂、废物和直接排放须分别新增具体卡片。未测发生项为缺口，不能记为not_applicable。不得以通用剩余流代替缺失原子身份。 | ghg-product-2011 |
| period_future | 观测期记账与未来或尚未履行义务分开。完整寿命模型须用自身一致的寿命Q和清单；不得把完整未来资产或处理情景追加到已记账生命周期份额上。 | ghg-product-2011,rics-wlc-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| management | 委托履行与协调 | required | 所有分层 | 合同服务、行政和服务商资源 | 同质观测服务包Q |
| physical | 合同物理运行 | conditional | 责任矩阵范围内实际运行或采购 | 公共设施或场地及物理维护 | 归属同一Q的原生记录 |
| treatment | 下游处理 | conditional | 归属废物已实际处理 | 唯一处理归属方 | 归属同一Q的实际处理质量或体积 |

### 过程：委托履行与协调（`management`）

#### 输入

##### 产品流

###### 管理用电（`management_power`）

必须执行的数量推导：不重叠归属后的办公和设备计量用电；排除供应商已包含电力。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


不重叠归属后的办公和设备计量用电；排除供应商已包含电力。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_power)
  - 上限：max(H_management_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 management_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 办公场所容量（`office_capacity`）

必须执行的数量推导：按原始供应商基准记录实际占用或预留办公容量服务；仅在该服务向量不含电力时单列用电。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


按原始供应商基准记录实际占用或预留办公容量服务；仅在该服务向量不含电力时单列用电。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：管理办公室使用服务
- 流属性/单位：占用建筑面积时间 / m2 h
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_office_capacity)
  - 上限：max(H_office_capacity)
  - 单位：m2 h
  - 基准：每参考流，按 qa_matched_records 独立核对 office_capacity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 笔记本电脑容量（`laptop_capacity`）

必须执行的数量推导：由原始制造及寿命末期向量计算资本件数份额，守恒既往分配；采用供应商电脑服务时替换本卡。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


由原始制造及寿命末期向量计算资本件数份额，守恒既往分配；采用供应商电脑服务时替换本卡。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011

###### 云计算（`cloud_compute`）

必须执行的数量推导：实际预留积分，包括归属的闲置预留容量；采用一个明确硬件和电力边界的计算向量。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


实际预留积分，包括归属的闲置预留容量；采用一个明确硬件和电力边界的计算向量。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：预留虚拟中央处理器计算服务
- 流属性/单位：预留计算容量时间 / vCPU h
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloud_compute)
  - 上限：max(H_cloud_compute)
  - 单位：vCPU h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 云存储（`cloud_storage`）

必须执行的数量推导：按实际日历计费区间的字节量除以10^9；GiB=2^30字节。采用实际计费期限及明确的供应商容量基准。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


按实际日历计费区间的字节量除以10^9；GiB=2^30字节。采用实际计费期限及明确的供应商容量基准。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：云数据存储服务
- 流属性/单位：存储容量时间 / GB-month
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011

###### 公交出行（`bus_travel`）

必须执行的数量推导：员工及必要参与者实际归属公交行程；车辆公里仅换算一次乘坐人数，不得再次用于乘客公里。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


员工及必要参与者实际归属公交行程；车辆公里仅换算一次乘坐人数，不得再次用于乘客公里。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：公共汽车客运服务
- 流属性/单位：乘客距离 / passenger km
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011

###### 办公纸（`office_paper`）

必须执行的数量推导：逐纸张批次用kg核对：期初 + 接收 + 转入 = 文件使用 + 不可逆未用损坏 + 未用退回 + 转出 + 期末，各子量去向互斥。先拆分已入账/未入账状态再计算。新增上游原生量U_new = 未入账文件使用 + 未入账不可逆未用损坏；仅归属一次进入B，Q归一化只由normalize_service执行一次。已入账使用/损坏子质量仅携带守恒的原始已展开向量H，明确来源责任方并从原库存/责任账户移除，不再展开制造。未用期末、退回及转移保留入账状态和剩余向量，不另给退回抵扣。实测使用量不再扣未用退回，也不能替代独立损坏量。废物交运及实际处理有独立数量和责任方，均不替代造纸制造。历史未知、负量或不明残差阻断完整性。

原始采集及归一化条件：每参考流


含失败或重印行政工作的纸张消耗质量；期初批次既往记账状态防止重复上游负担。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：未涂布不含机械木浆印刷纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_office_paper)
  - 上限：max(H_office_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 office_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 管理服务（`managed_service`）

必须执行的数量推导：参考产出为1 Item(s)；按cp_service和service_basis采集Q；本产出不作供应商展开。

原始采集及归一化条件：每参考流


参考产出为1 Item(s)；按cp_service和service_basis采集Q；本产出不作供应商展开。

- 选定流：住宅物业管理服务包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_service
- 来源：un-cpc3-2025
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 废办公纸（`waste_paper`）

必须执行的数量推导：计量归属的外运废纸；产生与临时库存另行核对；仅在treatment过程计处理。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


计量归属的外运废纸；产生与临时库存另行核对；仅在treatment过程计处理。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：废办公印刷纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_management
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：合同物理运行（`physical`）

#### 输入

##### 产品流

###### 公共用电（`common_power`）

必须执行的数量推导：计量服务商实际运行的公共照明或水泵电力；分开租户计量和已纳入采购清洁服务的供应商电力。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


计量服务商实际运行的公共照明或水泵电力；分开租户计量和已纳入采购清洁服务的供应商电力。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_common_power)
  - 上限：max(H_common_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 common_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 公共用水（`common_water`）

必须执行的数量推导：实际公共运行供水，排除租户独立使用和清洁服务内含水。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


实际公共运行供水，排除租户独立使用和清洁服务内含水。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_common_water)
  - 上限：max(H_common_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 common_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁服务（`cleaning_service`）

必须执行的数量推导：实际完成面积乘清洁次数；供应商向量须覆盖指定方法与污物条件，不能假定每次到访均清洁全部公共面积。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


实际完成面积乘清洁次数；供应商向量须覆盖指定方法与污物条件，不能假定每次到访均清洁全部公共面积。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：住宅公共区域地面清洁服务
- 流属性/单位：每次清洁地面面积 / m2-pass
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning_service)
  - 上限：max(H_cleaning_service)
  - 单位：m2-pass
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 公共门厅容量（`common_hall_capacity`）

必须执行的数量推导：公寓或共同物业物理服务范围适用：用完整原始面积和原资产向量计算归属结构容量份额；不得将已分配面积作为供应商分母。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


公寓或共同物业物理服务范围适用：用完整原始面积和原资产向量计算归属结构容量份额；不得将已分配面积作为供应商分母。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：住宅公共入口门厅结构
- 流属性/单位：原始建筑面积 / m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024

###### 场地道路容量（`site_road_capacity`）

必须执行的数量推导：场地运行范围适用：按实际施工、维修、寿命末期阶段及所有公共受益方计算原始道路归属份额，不假定移动房屋制造。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


场地运行范围适用：按实际施工、维修、寿命末期阶段及所有公共受益方计算原始道路归属份额，不假定移动房屋制造。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：住宅移动房屋场地通道
- 流属性/单位：原始铺装表面积 / m2
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024

###### 水泵容量（`pump_capacity`）

必须执行的数量推导：自有或公共水泵运行适用：资本份额与实际维护或更换分开，无默认水泵质量、寿命或负荷。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


自有或公共水泵运行适用：资本份额与实际维护或更换分开，无默认水泵质量、寿命或负荷。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：离心式水泵
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pump_capacity)
  - 上限：max(H_pump_capacity)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 pump_capacity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 公共废水（`common_wastewater`）

必须执行的数量推导：计量送处理废水，不等同于全部购水；排除已纳入采购清洁服务的供应商废水。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


计量送处理废水，不等同于全部购水；排除已纳入采购清洁服务的供应商废水。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：住宅公共区域清洁废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_physical
- 来源：rics-wlc-2024
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_common_wastewater)
  - 上限：max(H_common_wastewater)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 common_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：下游处理（`treatment`）

#### 输入

##### 产品流

###### 废纸回收（`paper_recovery`）

必须执行的数量推导：实际确认回收的废纸，匹配waste_paper标识及供应商范围；外运未处理部分保留缺口或情景。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


实际确认回收的废纸，匹配waste_paper标识及供应商范围；外运未处理部分保留缺口或情景。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：废印刷纸材料回收服务
- 流属性/单位：实际处理废物质量 / kg
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_treatment
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_recovery)
  - 上限：max(H_paper_recovery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_recovery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废水处理（`wastewater_treatment`）

必须执行的数量推导：匹配common_wastewater的实际确认处理量；在采购处理向量与自营处理拆分之间只选择一次。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

原始采集及归一化条件：每参考流


匹配common_wastewater的实际确认处理量；在采购处理向量与自营处理拆分之间只选择一次。由native_posting取得原生B，再通过normalize_service仅作一次B/Q。

- 选定流：住宅公共区域清洁废水处理服务
- 流属性/单位：实际处理废水体积 / m3
- 数量规则：每参考流的已推导交换数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：cp_treatment
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastewater_treatment)
  - 上限：max(H_wastewater_treatment)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 wastewater_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| disjoint_driver | 优先细分。对真正共享的原生量b，B_c=b*d_c/D；D纳入所有互不重叠的受益方、其他产品、失败工作及闲置容量，并在可审计守恒台账保留各自分配。d和D须为有限非负物理或时间驱动量，D为正且不超过有证据的容量。直接或已归属B不再分摊。不自动按费用、租金或物业价值分配。 | ghg-product-2011 |
| asset_phase | 将各阶段的剩余原始负担比例F_p与剩余容量C_p同时冻结。各受益或闲置段按F_p*d/C_p计原始资产向量份额；阶段全部d之和不得超过C_p。以后修订须在扣除所有已完成阶段及当前阶段记账后，从守恒剩余比例建立新的冻结剩余容量；或使用版本化追溯重述替代旧版，禁止相加。提前退役显式计剩余份额；无默认寿命、质量或无负担继承。 | ghg-product-2011,rics-wlc-2024 |
| no_duplication | 自有资产份额与已包含该资产的办公、清洁或云服务不得同时拥有其负担；记录范围排除。共同所有权受益方仅分配一次实际公共服务。不推断避免消耗、回收或物业升值收益。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终交换数量。各流卡的必须执行数量推导及协议采集方法仍是规范要求，包含全部条件、计算规则引用、原始量、库存平衡及Q归一化。汇总规则标识交付结果基准，不是原始观测基准。计量基准检查不验证这些推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | management | 参考产出 | 合同委托及交付台账 | 对象标识、类型、数量、尺寸；分层；模式；合同与交付起止时间及时区；有限正数D_ref；交付物及义务规格；待命覆盖区间；空置或无事件标记；单独员工活动时间；暂停、未履约、中断、取消、撤销标识及生效端点；已完成流程标识 | 核对签署范围、维持的合同待命及实际交付和验收；保留实际提供的空置无事件覆盖；区分员工出勤、住户在场和服务覆盖；核验排除项；租金违约与服务完成分开 | s；Item(s) | 每次变更及结项 | 完整观测窗及期初期末委托 | 各同质对象或委托群组 | 覆盖区间裁剪到观测窗；同对象同义务覆盖取并集后扣除经核验未履约或暂停区间；连续Q=所得覆盖对象秒数之和/D_ref；同时发生的服务包义务不重复计数；离散Q=唯一已完成指定流程数；不同模式和对象分开；失败或暂停工作资源保留在B | 签署合同、待命及值守记录、服务事件和空置记录、检查或代收尝试记录、投诉、暂停未履约及取消审计 |
| cp_management | management | 服务商投入及废纸 | 计量、采购、资产、数字、行程及废物记录 | 行标识；原始量及单位；计量端点；供应商R及向量边界；资产原始尺寸；F_p/C_p及既往记账；受益方及闲置驱动；预留时间戳和vCPU；字节和计费端点；距离及乘坐人数；纸张期初、购入、期末和外运；既往记账标记 纸张批次子量标识；期初；接收；转入转出；文件使用；不可逆未用损坏；未用退回；期末；已入账未入账标志；原向量责任方；H；明确残差 剩余账户标识及原生单位或向量；完整受益服务池标识；保留能力/因果w；转移入账标识；未分配余量 | 发票与计量日志追溯实际资源；区分直接、共享及供应商内含数量；检查原始容量、废物票据及数字预留 交付前必须执行的推导及核对：原始量到原生换算、不重叠归属再到B；上游阶段不使用Q；废物库存核对计量外运，不重复修正外运 逐纸张批次用kg核对：期初 + 接收 + 转入 = 文件使用 + 不可逆未用损坏 + 未用退回 + 转出 + 期末，各子量去向互斥。先拆分已入账/未入账状态再计算。新增上游原生量U_new = 未入账文件使用 + 未入账不可逆未用损坏；仅归属一次进入B，Q归一化只由normalize_service执行一次。已入账使用/损坏子质量仅携带守恒的原始已展开向量H，明确来源责任方并从原库存/责任账户移除，不再展开制造。未用期末、退回及转移保留入账状态和剩余向量，不另给退回抵扣。实测使用量不再扣未用退回，也不能替代独立损坏量。废物交运及实际处理有独立数量和责任方，均不替代造纸制造。历史未知、负量或不明残差阻断完整性。 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kWh；MJ；m2 h；Item(s)；vCPU h；GB-month；passenger km；kg | 每事件及期间核对 | 含失败工作与闲置资源的完整观测窗 | 服务商场所及归属行程或资源 | 每参考流 | 计量校准、供应商声明、资产登记、预留导出、行程记录、库存及废物票据 |
| cp_physical | physical | 公共运行及废水 | 责任矩阵、计量、服务完成及组件登记 | 行标识；发生或不存在；运行方或委托方；供应商边界及R；原始单位；清洁面积与次数；门厅或道路原始尺寸；水泵标识；F_p/C_p；驱动量；期初期末废物；外运及处理标识 | 检查实际管理组件；采集计量、已验证工作完成和原资产记录；区分协调方与物理服务方 交付前必须执行的推导及核对：原生换算与归属仅产生一次B；原资产参考保持原始尺寸；计量废水外运为主，库存独立核对 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kWh；MJ；m3；m2-pass；m2；Item(s) | 每次工作或变更及期末 | 完整观测物理委托，附既往历史和未来情景标签 | 实际建筑或场地组件，所有受益方及闲置范围 | 每参考流 | 范围矩阵、组件检查、计量证据、竣工数量、供应商生命周期覆盖及外运票据 |
| cp_treatment | treatment | 实际下游服务 | 处理接收台账 | 废物来源行或外运标识；期初待处理量；实际处理量及日期；处理方法；供应商R及向量；期末待处理量；情景替换标识 | 按废物流核对外运和实际处理收据；选择采购向量或自营拆分；调查不匹配记录 交付前必须执行的推导及核对：记录损失或转移后，期初待处理+外运-已处理=期末待处理；不自动外运等于处理；产生过程不再展开处理 按该行必须执行的数量推导完成后，才交付每声明参考流的行特定交换数量，保留完整范围限定及从原始记录、归属到归一化的追溯链。Q为本PCR定义的实际相容交付产出，不是接收量、尝试次数或新增分母。原始／原生批次数量与已归一化结果分开；已归一化结果不得再次除Q。输入未知或Q<=0不能形成完整归一化结果，应保留负担及未解决状态。供应展开与结转向量仍遵循各自类型路径；本交付约定不允许新增展开。 | kg；m3 | 每次处理及期末 | 实际处理日期关联来源群组 | 具名处理设施及其运输边界 | 每参考流 | 接收收据、实际处理量记录、待处理平衡及供应商清单 |

### 计算规则

| rule_id | 适用对象 | 规则 | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_quantity | managed_service | 用cp_service执行service_basis：空置无事件期间实际维持的合同待命计入覆盖；同对象同义务区间取并集并排除暂停未履约期间。这不是员工劳动时间或住户在场时间。D_ref须为有限正数；分开同质分层和连续或离散模式；不将租金、面积或共有人数转换成服务包。未履行或失败工作保留在B；Q缺失或为零禁止归一化结果。 | 经核验覆盖区间; 排除区间端点; D_ref; 流程标识; cp_service | Q Item(s)及未解决服务失败 | ghg-product-2011 |
| native_posting | 所有清单行 | 原始记录仅换算一次为原生库存或使用量，再不重叠归属产生对应行原生单位的B；直接或已归属B绕过共享分配。期初材料保留既往记账状态；未记账子数量消耗时仅计该子数量负担，未用余量守恒。计量废物外运不再按库存平衡修改。 逐纸张批次用kg核对：期初 + 接收 + 转入 = 文件使用 + 不可逆未用损坏 + 未用退回 + 转出 + 期末，各子量去向互斥。先拆分已入账/未入账状态再计算。新增上游原生量U_new = 未入账文件使用 + 未入账不可逆未用损坏；仅归属一次进入B，Q归一化只由normalize_service执行一次。已入账使用/损坏子质量仅携带守恒的原始已展开向量H，明确来源责任方并从原库存/责任账户移除，不再展开制造。未用期末、退回及转移保留入账状态和剩余向量，不另给退回抵扣。实测使用量不再扣未用退回，也不能替代独立损坏量。废物交运及实际处理有独立数量和责任方，均不替代造纸制造。历史未知、负量或不明残差阻断完整性。 | cp_management; cp_physical; cp_treatment; 范围矩阵; 原始单位; 驱动量 | 原生B台账，与展开清单向量I不同 | ghg-product-2011 |
| digital_integrals | cloud_compute,cloud_storage | H=sum预留vCPU*经过秒数/3600；GB-month以字节/10^9及实际日历计费区间份额计算，GiB从2^30字节换算。预留、忙闲使用和流量驱动分开建账；零流量可保留真实预留负担。折扣不证明预留容量。 | 预留记录; 时间戳; 字节; 计费端点; cp_management | 一次归属后的计算或存储原生B | ghg-product-2011 |
| capital_posting | laptop_capacity,common_hall_capacity,site_road_capacity,pump_capacity | 原生B=原始资产参考数量*阶段份额F_p*d/C_p。供应商R为完整原始资产尺寸或件数，不是已分配B。退役剩余=1减所有已记份额，包括当前阶段，禁止负剩余。制造或施工、维护和寿命末期各计一次，实际更换事件分开。 | 原始资产尺寸; 原始向量; F_p; C_p; 全部当前及既往驱动; cp_management; cp_physical | 守恒原生资产B及剩余台账 | ghg-product-2011,rics-wlc-2024 |
| normalize_service | 所有清单行 | 非参考原生行仅作一次x=B/Q；供应商完整购入产品集合P与下游处理集合T互不重叠。I=sum_P x_k*V_k/R_k + sum_T x_t*V_t/R_t + E/Q + H_inherited/Q。R>0且原生单位兼容；V为供应商展开清单，E为直接采集基本流量，H_inherited为尚未除Q的已展开继承向量。已归一化继承向量另加标签，不再除Q。参考产出和废物外运不展开供应商向量；仅在T中展开实际处理。 归一化前执行residual_assignment；已归属失败闲置份额仅纳入一次。即使Q为正，非零未分配剩余也阻断完整结果。 | B; Q; 供应商V/R; 直接E; 继承H; cp_treatment | 每服务包展开清单向量I及未解决处理或影响缺口 | ghg-product-2011 |
| future_replacement | 所有清单行 | 待处理或未来资产义务用单独标签情景，直至实际记录替换同一情景标识。禁止同义务的实际与情景相加，或将完整寿命资产负担加到期间份额。 | 待处理台账; 情景和实际标识; 记账历史 | 分开的实际与前瞻清单 | ghg-product-2011,rics-wlc-2024 |
| residual_assignment | 失败、闲置及退役剩余账户 | 首次全受益者拆分后，失败、闲置及退役剩余账户与最终交付服务分子分开保留。逐项剩余原生量或继承向量A，按有证据的保留能力或因果工作量w_s识别受益的相容服务池。A非零时要求完整、有限、非负w_s及正sum(w_all)；只一次将A*w_s/sum(w_all)转入各池，同时从剩余账户移除相同量，原总量守恒。不得漏其他产品或混合不相容层，不得将全设施负担摊给一项管理输出，也不得仅按成功产出数量分配。零剩余跳过除法；无合理归属时保留未分配A并阻断完整归一化结果。Q=0池保留绝对负担，按有据后续队列结转或保持未解决，不产生零强度。已归属B或H跳过本转移；剩余重新归属不重复计资产原始份额。 | 剩余A；完整因果w；服务池入账标识；Q | 守恒最终B/H及明确未分配余量 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| q_function | managed_service | 保留全部联合国职能，区分质量、对象、分层、模式和责任。仅代收产出取决于合同规定且已交付的代收流程，不以成功收款定义。 | 联合国定义、合同、实际交付证据 |
| q_boundary | 所有清单行 | 各真实资源或组件须有原子卡片或具名缺口；条件项不存在须有证据。供应商阶段覆盖和清单归属明确。 | 发生矩阵、资源登记及供应商阶段声明 |
| q_identity | 所有清单行 | 数据集使用前确认各选定流及属性单位链；服务及其他流身份未解决时禁止自动构建Tiangong数据。数量支持不确认服务身份。 | 正式对象直读证据及精确行缺口表 |
| q_data | 所有清单行 | 须有计量、采购或实际工作记录、有限单位、含失败和闲置的完整期间、原始资产尺寸及守恒阶段历史。本PCR无经验默认数量或寿命。 | 原始记录、校准、平衡、不重叠及来源适用性检查 |
| q_impact | 所有清单行 | 披露缺失供应商阶段、地域、年份和影响覆盖。仅碳方法不验证全影响研究。 | 各来源具体范围和不确定性说明 |

### 合成核算检查

以下虚构数字只检查量纲与守恒逻辑。对D_ref=10经过日的同质连续服务包，一个对象履约10日、另一对象履约5日，Q=1.5 Item(s)；第三委托取消且无实际交付时贡献零Q，但失败准备资源留在B。完成的代收尝试流程可在未收回租金时计数；撤销的重复项不得重复计数。不得混合离散流程Q与连续Q。

对同一义务规格的一个空置对象，D_ref=10经过日，记录的覆盖区间[0,6)和[4,9)日取并集为[0,9)，不是11日。经核验暂停区间[6,7)扣除后，实际维持覆盖8日，故Q=8/10=0.8 Item(s)。其余覆盖期间即使无事件且员工只工作2 h，也计入覆盖；劳动小时和住户在场时间不能代替覆盖时间。暂停期间不贡献连续产出，但其归属资源仍保留在B。此处日偏移按86400经过秒/日计算；离散流程计数仍单独处理。

共享50 kWh的驱动为目标6 h、其他委托2 h、闲置2 h，则原生B=50*3.6*6/10=108 MJ；x=108/1.5=72 MJ/服务包。已归属9 MJ直接进入B，不再乘6/10。原始1200 m2门厅向量R=1200 m2。第一阶段已记原始负担0.25。第二阶段同时冻结F_2=0.75和C_2=6000 m2 h；目标使用200 m2*6 h产生d=1200 m2 h及份额0.75*1200/6000=0.15，故原生B=180 m2，供应商展开系数为(180/1.5)/1200。第二阶段其他受益方已记0.20、闲置已记0.10，提前退役剩余1-0.25-0.15-0.20-0.10=0.30；不得只扣第一阶段。不推断寿命或材料质量。

已确认外运废纸7 kg，期初暂存1 kg、期末2 kg，推得产生8 kg，并不改变计量外运7 kg。若实际处理5 kg，本批外运仍有2 kg待处理。只展开5/Q处理；2 kg待处理情景单独保留，以后由实际处理替换。已包含水的清洁服务向量不得再加同一份水。

剩余归属例（合成）：上文50 kWh首次拆分目标/其他/闲置为30/10/10 kWh。有证据的剩余驱动目标6/其他2时，将闲置10拆为7.5/2.5 kWh；最终目标37.5 kWh=135 MJ，Q1.5得90 MJ/包，而非首次分配的72。两最终功能合计50 kWh，闲置账户归零。未入账纸张10kg=使用6+未用损坏2+期末2，新增供给8kg，独立于损坏废物处理。

以上共享资源算例首先展示residual_assignment之前的初次分配；这些目标分量不是完整服务强度。须完成有证据的剩余转移，否则保留不完整结果；已最终归属份额不再转移。

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_scope | 缺少分层或对象、义务、质量、期限或模式、责任或发生矩阵时拒绝；防止比较不兼容服务包。保留移动房屋场地、共同所有及仅代收范围。 | un-cpc3-2025,ghg-product-2011 |
| validate_measurement | 须有唯一managed_service产品产出、有限正数同质Q及单位兼容原生R。Q缺失或失败、闲置覆盖不完整时不能产生零负担或完整结果。 | ghg-product-2011 |
| validate_conservation | 检查唯一归属、原始/原生/归属/B/Q/向量阶段类型、所有受益方分母、阶段剩余与容量配对、材料既往记账和处理平衡。真实流新增原子项；缺失身份或数据保持显式。 检查residual_assignment：失败闲置退役转移移除原剩余入账，只一次进入相容最终服务B/H；非零未解余量阻断完整性。 逐子量入账状态核对纸张使用、未用损坏、退回转移及期末；制造量包含未入账损坏，独立于废物处理。 | ghg-product-2011,rics-wlc-2024 |
| validate_limits | 报告已执行、跳过、错误、警告及未解决方法或影响覆盖。合成示例与有限结构检查不批准方法选择，也不测量实际物业表现。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个带完整限定的住宅管理服务包的二级清单 |
| downstream_use | secondary_dataset；仅匹配服务范围及实测参考基准时用于background_dataset |
| allowed_use | 服务商具体管理服务清单；在适用审查后作相同限定的研究比较 |
| excluded_use | 无限定整栋建筑或租户足迹；通用物业管理因子；费用、租金或资产价值归一化；法律合规或科学批准声明 |
| required_metadata | 全部参考限定、实际Q及观测窗模式、清单归属、来源原生参考、原始资产及阶段、供应商与影响覆盖、情景或实际标签及未解决身份 |
| required_quality_disclosure | 缺失活动、原生数据、UUID、影响类别、生命周期阶段、地域、年份与不确定性；分开已执行及跳过检查 |
| update_trigger | 合同、组件、质量或模式变化；Q修正；新实际处理替换情景；资产寿命或容量修订；供应商或来源变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025，原PDF第394–396页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 住宅适用职能和分时所有权排除，不支持环境等式 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard, 2011，原PDF第29–31、33、38、44、64–65页；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能、期限、质量、参考及归属分配原则；仅GHG范围，无经验服务数据，不将作者等式声称为来源指定公式 |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition, version 3 August 2024，原PDF第26–29、35、44–45、210页；https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | 建成资产阶段和组件边界检查；办公附录仅说明责任差异，不规定住宅管理归属；无全影响批准或默认寿命 |
