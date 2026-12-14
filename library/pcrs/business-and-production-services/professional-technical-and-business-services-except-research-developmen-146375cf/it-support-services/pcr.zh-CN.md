---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-support-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 信息技术支持服务

## 1. 范围与适用性

本类别覆盖跨供应商的软件、硬件及组合系统技术支持：故障排查、升级补丁、例行测试与清洁、物理维修、客户系统搬迁、不提供建议或其他后续行动的运行审计/评估/记录、损坏或不稳定存储介质的数据找回，以及通过异地待命计算机设备和重复软件使员工迁移并连续运营的灾难恢复。帮助台示例不限定本类别。无建议的审计结果仍属支持；独立技术建议属 IT 咨询，定制方案设计开发属8314，持续托管及数据管理属8315，基础设施日常管理属8316。混合合同须识别可拆分交付物或明确进行边界审查，不得自动改类。[un-cpc-2025]

参考为一个完整规定且已验收的支持合同期。比较前区分事件维修、例行维护、仅审计、主动恢复和灾难待命功能层。规定验收，包括未解决/失败事件、可恢复性及测试结果、承诺时的恢复时间目标与数据损失目标、预留硬件软件配置、异地分离、就绪时长、搬迁及连续性义务。计费工时、工单数、金额及名义 CPU 小时不能单独证明服务等效。不规定通用维修配方、失败率、设备质量、寿命、备件需求、排放强度或待命利用率。下述公式是结合引用生命周期指南及前景协议编写的候选核算要求，不是这些来源的数值观测。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-support-services |
| classification_refs | CPC 3.0 83132 |
| covered_products | 第1节全部跨供应商功能层 |
| excluded_products | 独立建议；方案设计开发；持续托管/数据/系统管理；软件原作 |
| representative_product | 规定配置的月度支持/就绪合同 |
| production_route | 按实际合同进行远程/现场干预、维修物流或异地恢复/待命 |
| market_state | 具有书面义务及例外的已验收合同服务 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一个规定的信息技术支持/就绪服务合同期 |
| How much | 1个已验收同质合同期；批次 Q 以 Item(s) 计 |
| How well | 声明技术验收、事件结果、可恢复性及就绪承诺 |
| How long or cycle | 声明确切起止及可用时段；另关联有限后续期限 |
| reference_flow_link | support_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 信息技术支持服务合同期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层；确切合同期；硬件/软件配置；服务地域及供应方边界；验收与未解决事件；恢复目标；预留容量及就绪时长；搬迁范围；原始 Q；有限后续义务；实际/情景处理；资产历史；供应方参考量 |

计数支持不建立服务流身份。产品 UUID 保持未解决；不得据此发布或替换成通用计数流。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量1 Item(s)，清单分母 Q Item(s)；有限 Q>0 时 x_ref=x_allocated/Q，只做一次。无实际服务定义不得工时换合同。 |
| m_energy | 电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`：1 kWh=3.6 MJ。供应方参考换算只做一次；UUID 不提供发电/供应方因子。 |
| m_freight | repair_freight | 质量距离 | t*km | 实测 kg/1000乘实际 km；明确供应方容量/空返约定。不得虚构机器质量把服务件换 kg。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 合同开始时有记录的客户系统状态、约定义务及既有存货/资产制造历史 |
| starting_condition_role | 前景服务起始条件，不代表资产零负担 |
| product_classification_scope | CPC 3.0 83132 |
| recursive_input_rule | 若有外购支持，需独立明确的供应方服务/参考；不递归展开成本类未限定服务 |
| upstream_dataset_requirement | 身份、单位、边界及质量相容供应方，附已含阶段及原始 R |
| disclosure | 全部功能层、排除/未知资源、供应方重叠、情景/待定范围及实际完成 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | 所有功能层 | 采集实际支持、维修、搬迁、审计、恢复及待命活动；即使无灾难，待命义务仍保留可归属资产、重复软件、就绪测试和能耗。仅在区分支持引起的变化、恢复副本及合同连续性之后排除客户日常运行。 | `un-cpc-2025`; `itu-ict-lca-2024` |
| b_complete | 实际路线 | 卡片是具体示例，并非封闭配方。采用其他零件、清洁剂、燃料、冷却制冷剂、运输方式、包装或废物路线前，增加其化学/物理明确的独立卡、过程所属协议及身份缺口；未知量仍是缺口。实际直接燃烧需另列燃料及物种特定排放，不能把 CO2 公式套给其他气体。 | `itu-ict-lca-2024` |
| b_supplier | 上游 | 每项可展开原生量须列实际相容且有限正供应方参考 R、单位、时空、硬件/质量及已含阶段。分配后原生量/R 只展开一次。已展开结转基本流向量直接记入一次；已记制造的保管/实体移动不能再次展开制造。对账硬件、软件开发维护、电力、冷却、网络及处理边界；不重复加已含辅助负荷。 | `itu-ict-lca-2024` |
| b_treatment | 废物 | 按废物化学组成和原始产生批次 Q 分别追踪产生、储存、发运、接收、实际完成处理及待定/情景。接收不等于完成。运营废物不继承耐用资产寿命比例。匹配实际处置方路线及已完成/已接收输入供应方参考。使用 c_waste仅替换的实际/待定账；每版本原子替换一次，不同时记旧预测和新实际。有限合同处理义务属于原始批次事件义务，不是寿命废物例外。 | `itu-ict-lca-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| support | 诊断、软件支持及运行审计 | required | 所有合同；记录实际功能层 | 服务交付 | Q Item(s) |
| repair | 物理维修、清洁及搬迁 | conditional | 实际硬件维修、清洁或搬迁 | 实体干预 | Q Item(s) |
| recovery | 数据恢复及灾难待命连续性 | conditional | 实际恢复或预留异地硬件与重复软件 | 恢复与预留 | Q Item(s) |
| facility | 共享设施与支持基础设施 | required | 实际支持设施及供应方边界对账 | 支持 | Q Item(s) |
| followup | 有限内部合同后续服务 | conditional | 存在实际有限支持或测试义务 | 事件结算 | Q Item(s) |
| treatment | 已完成运营废物处理 | conditional | 实际产生废物或继承保管；另证完成 | 产生批次结算 | Q Item(s) |


### 过程：诊断、软件支持及运行审计（`support`）

#### 输入

##### 产品流

###### 交流电（`support_electricity`）

计量诊断、补丁、测试及审计工作，包括失败尝试.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：计量诊断、补丁、测试及审计工作，包括失败尝试；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support_electricity`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 诊断用笔记本电脑（`support_laptop`）

实际诊断工作站的资产制造份额；使用制造历史账.

- 选定流：诊断用笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际诊断工作站的资产制造份额；使用制造历史账；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support_laptop`
- 来源：`itu-ict-lca-2024`

###### 固定宽带互联网接入服务（`support_network`）

可归属接入期订阅，声明带宽、时长和供应方参考量.

- 选定流：固定宽带互联网接入服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属接入期订阅，声明带宽、时长和供应方参考量；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support_network`
- 来源：`itu-ict-lca-2024`

#### 输出

##### 产品流

###### 信息技术支持服务合同期（`support_output`）

Q 个同质且已验收合同期，不是工单或保证修复次数；合同允许时验收包含已记录未解决事件.

- 选定流：信息技术支持服务合同期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support_output`
- 来源：`un-cpc-2025`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：物理维修、清洁及搬迁（`repair`）

#### 输入

##### 产品流

###### 交流电（`repair_electricity`）

维修台和清洁设备能耗，扣除单独计量的恢复及设施负荷.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：维修台和清洁设备能耗，扣除单独计量的恢复及设施负荷；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_electricity`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_electricity)
  - 上限：max(H_repair_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固态硬盘（`repair_ssd`）

实际领用具体型号替换硬盘、安装失败及不可逆未使用损失；区分供应方原生与结转制造部分.

- 选定流：固态硬盘
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际领用具体型号替换硬盘、安装失败及不可逆未使用损失；区分供应方原生与结转制造部分；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_ssd`
- 来源：`un-cpc-2025`

###### 异丙醇（`repair_ipa`）

安全数据及领退平衡证明使用时的实际纯异丙醇量；稀释水分列.

- 选定流：异丙醇
- 流属性/单位：质量 / kg
- 数量规则：安全数据及领退平衡证明使用时的实际纯异丙醇量；稀释水分列；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_ipa`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_ipa)
  - 上限：max(H_repair_ipa)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_ipa
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`repair_water`）

计量稀释或清洁自来水；纯干式作业无此量.

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：计量稀释或清洁自来水；纯干式作业无此量；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_water`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_water)
  - 上限：max(H_repair_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚丙烯清洁擦拭布（`repair_wipe`）

称量实际聚丙烯擦拭布；其他纤维化学组成需另列具体卡.

- 选定流：聚丙烯清洁擦拭布
- 流属性/单位：质量 / kg
- 数量规则：称量实际聚丙烯擦拭布；其他纤维化学组成需另列具体卡；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_wipe`
- 来源：`itu-ict-lca-2024`

###### 瓦楞纸板（`repair_board`）

称量搬迁消耗或损失的实际纸板；可重复包装另记历史.

- 选定流：瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：称量搬迁消耗或损失的实际纸板；可重复包装另记历史；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_board`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_board)
  - 上限：max(H_repair_board)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_board
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 道路货运服务（`repair_freight`）

实际客户系统搬迁及维修物流质量距离；记录车型、载荷边界和空返.

- 选定流：道路货运服务
- 流属性/单位：质量距离 / t*km
- 数量规则：实际客户系统搬迁及维修物流质量距离；记录车型、载荷边界和空返；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_freight`
- 来源：`itu-ict-lca-2024`

###### 铁路旅客运输服务（`repair_travel`）

实际技术人员铁路行程及合同归属；其他方式另列原子卡.

- 选定流：铁路旅客运输服务
- 流属性/单位：旅客距离 / person*km
- 数量规则：实际技术人员铁路行程及合同归属；其他方式另列原子卡；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_travel`
- 来源：`itu-ict-lca-2024`

#### 输出

##### 废物流

###### 废弃固态硬盘（`repair_ssd_waste`）

按原始产生批次称量拆除硬盘，区分放行再用与废弃决定及保管状态.

- 选定流：废弃固态硬盘
- 流属性/单位：质量 / kg
- 数量规则：按原产生批次记录废物产生实体质量及保管，分配一次并除其原始 Q；不是制造等效提取，不展开供应方。依处理事件编号仅关联一次独立的实际完成处理服务输入。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_ssd_waste`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_ssd_waste)
  - 上限：max(H_repair_ssd_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_ssd_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）
###### 异丙醇污染聚丙烯擦拭布（`repair_wipe_waste`）

称量实际污染擦拭布；测定残留溶剂并依实际安全及处置方证据分类.

- 选定流：异丙醇污染聚丙烯擦拭布
- 流属性/单位：质量 / kg
- 数量规则：按原产生批次记录废物产生实体质量及保管，分配一次并除其原始 Q；不是制造等效提取，不展开供应方。依处理事件编号仅关联一次独立的实际完成处理服务输入。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_wipe_waste`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_wipe_waste)
  - 上限：max(H_repair_wipe_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_wipe_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流
###### 排入空气的异丙醇（`repair_ipa_air`）

保留、回收和废溶剂配对平衡后的实测或建模挥发量；并非全部领用溶剂.

- 选定流：排入空气的异丙醇
- 流属性/单位：质量 / kg
- 数量规则：将实测物种特定异丙醇质量分配至原责任批次并以原始 Q除一次；直接作为空气基本排放记账。不做制造分配，不调用供应方。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair_ipa_air`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_ipa_air)
  - 上限：max(H_repair_ipa_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_ipa_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：数据恢复及灾难待命连续性（`recovery`）

#### 输入

##### 产品流

###### 交流电（`recovery_electricity`）

实际恢复、待命、测试及切换服务器和存储用电，包含零启用预留期.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：实际恢复、待命、测试及切换服务器和存储用电，包含零启用预留期；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_recovery_electricity`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovery_electricity)
  - 上限：max(H_recovery_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 recovery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机架式服务器（`recovery_server`）

实际恢复或待命服务器制造份额，保留原始容量、所有预留受益者和资产历史.

- 选定流：机架式服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际恢复或待命服务器制造份额，保留原始容量、所有预留受益者和资产历史；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_recovery_server`
- 来源：`itu-ict-lca-2024`

###### 固态硬盘（`recovery_storage`）

实际恢复存储资产份额；区分保留再用恢复介质与替换硬盘.

- 选定流：固态硬盘
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际恢复存储资产份额；区分保留再用恢复介质与替换硬盘；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_recovery_storage`
- 来源：`itu-ict-lca-2024`

###### 灾难恢复软件许可服务（`recovery_software`）

异地实际维持的重复软件授权期；需供应方参考量、开发维护边界及实际可归属容量.

- 选定流：灾难恢复软件许可服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：异地实际维持的重复软件授权期；需供应方参考量、开发维护边界及实际可归属容量；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_recovery_software`
- 来源：`un-cpc-2025`

#### 输出


### 过程：共享设施与支持基础设施（`facility`）

#### 输入

##### 产品流

###### 交流电（`facility_electricity`）

计量支持办公室及异地冷却和供电辅助电力；仅补充供应方边界外负荷.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：计量支持办公室及异地冷却和供电辅助电力；仅补充供应方边界外负荷；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility_electricity`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_facility_electricity)
  - 上限：max(H_facility_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 facility_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 区域供热（`facility_heat`）

存在时记录设施实际购入热量及交付边界；不得套用电力因子.

- 选定流：区域供热
- 流属性/单位：能量 / MJ
- 数量规则：存在时记录设施实际购入热量及交付边界；不得套用电力因子；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility_heat`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_facility_heat)
  - 上限：max(H_facility_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 facility_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出


### 过程：有限内部合同后续服务（`followup`）

#### 输入

##### 产品流

###### 交流电（`followup_electricity`）

实际内部合同后续测试或支持用电，关联原始义务事件和 Q.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：实际内部合同后续测试或支持用电，关联原始义务事件和 Q；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_followup_electricity`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_followup_electricity)
  - 上限：max(H_followup_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 followup_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 诊断用笔记本电脑（`followup_laptop`）

通过制造历史账记录实际后续工作站资产提取；不得用外购支持次数替代内部作业.

- 选定流：诊断用笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：通过制造历史账记录实际后续工作站资产提取；不得用外购支持次数替代内部作业；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_followup_laptop`
- 来源：`itu-ict-lca-2024`

#### 输出


### 过程：已完成运营废物处理（`treatment`）

#### 输入

##### 产品流

###### 废弃固态硬盘拆解及材料分选服务（`treatment_ssd`）

该有证据处置方路线实际完成处理的输入质量；匹配已完成输入供应方参考，不能以接收凭证代替.

- 选定流：废弃固态硬盘拆解及材料分选服务
- 流属性/单位：质量 / kg
- 数量规则：该有证据处置方路线实际完成处理的输入质量；匹配已完成输入供应方参考，不能以接收凭证代替；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_ssd`
- 来源：`itu-ict-lca-2024`

###### 异丙醇污染聚丙烯擦拭布危险废物焚烧服务（`treatment_wipe`）

仅用于有许可且有完成证据的该特定废物实际焚烧和相容已完成输入参考；不设默认路线.

- 选定流：异丙醇污染聚丙烯擦拭布危险废物焚烧服务
- 流属性/单位：质量 / kg
- 数量规则：仅用于有许可且有完成证据的该特定废物实际焚烧和相容已完成输入参考；不设默认路线；以本单位记录分配原生量/Q；供应方展开或向量直接记账遵循 b_supplier 和 a_history
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_wipe`
- 来源：`itu-ict-lca-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_wipe)
  - 上限：max(H_treatment_wipe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_wipe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出


## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | 共享池 | 先拆分计量活动；否则按功能层选因果物理驱动：维修台时间、预留容量时间、计量电力、流量或实际人员设施使用。有限池 x>=0，全部驱动 d>=0，x>0 时所有责任受益者分母 D=sum d 有限且正；份额=x*d/D。包含失败、返工、闲置及预留责任。已知 x=0 跳过除法；未知不等于零。x>0 且 D=0 属未解决，不能设无分配最终汇。记录合理替代方案及敏感性。 | `itu-ict-lca-2024` |
| a_history | 再用资产/软件 | 保留原始实物N0、供应参考R及不重叠制造阶段/份额状态：已结算、未展开可用原生量N、已展开结转向量V。保留原容量C0、历史入账、剩余C/N/V、全部受益用量及版本化前瞻修订。核验已知有限非负实物N0/N/C0/C/u及有限0<=u<=C；核对原生阶段原量及提取历史，并逐分量核对原结转V0=历史入账+剩余V。V0/V/历史分量须有限，允许带符号并保留原物种、方向和单位；它们不是Item(s)数量。先校验操作数历史后，已知u=0或已知阶段负荷为零直接零贡献，不相除。非零负荷提取要求有限C>0；f=u/C在[0,1]，native_draw=N*f、vector_draw=V*f；N_next=(1-f)*N、V_next=(1-f)*V、C_next=C-u。仅制造等效件数native_draw调用相容R；V/Q为独立直接入账，不是Item(s)交换，也不调用制造供应方。C=0且N>0或V非零时须先有据前瞻修订或退役结算。修订守恒全部历史及剩余N/V。退役剩余仅一次分给实际责任最终批次，保留历史正Q并发布更正，不改写历史；责任不清保留缺口。不设通用寿命或质量。 | `itu-ict-lca-2024` |
| a_stock | 备件/化学品 | 每项存货量必须有限非负。期初+接收=领用+期末+不可逆损失，退回配对且份额明确。领用消耗及未用损失均保留原制造历史：未记账原生量可展开相容供应方；已记制造的实体移动不可再展开；结转向量仅将未结算部分记入一次。损失责任须到实际合同，否则明确保留缺口。回收不产生新制造，不假定避免生产抵扣。 | `itu-ict-lca-2024` |
| a_duty | 有限义务 | 维护非交换事件登记：原合同批次/Q、有限义务起止、验收触发、实际资源过程链接、既往情景/实际记账及结算版本。内部后续作业使用实际执行的电力、设备、网络、出行及零件行，不能用外购支持次数占位。待定义务另列范围及情景；cp_followup_duty_register绑定原始 Q及执行行；c_waste每版本替换独立键的实际/待定余额一次，即使活动后期发生亦然。 | `itu-ict-lca-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_support_electricity | support | support_electricity | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter_id:字符串；interval_start/end:日期时间；opening/closing:有限 kWh；measured_or_modelled:枚举；power_W:有限非负；duration_h:有限非负；meter_multiplier:有限正；overlap_exclusions:字符串数组；beneficiary_drivers:有限非负映射；D:正池时有限正；active/idle/reserved_state:枚举；supply_boundary:字符串 | 读取区间计量或核实功率时间模型及校准；区分主动/闲置/预留/失败作业，对账总表小计及已含供应方负荷，分配前采集全部受益驱动。后续作业附原始 duty_event_id 及 resource_posting_key。 | kWh | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_support_laptop | support | support_laptop | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；asset_id:字符串；manufacture_portion_id:字符串；representation:finalized/native_eligible/carried_vector；N0,R:有限正 Item(s)；supplier_stages:字符串数组；C0:有限非负 asset*h；prior_use:有限非负 asset*h；prior_postings:有类型原生等效件或物种向量；remaining_C:有限非负 asset*h；remaining_B:原生N或结转V的分类型别名，不得同时代表两者；remaining_N:有限非负原生物品当量；original_N_initial及native_draw_history:原生单位守恒；original_V0/prior_vector_postings/remaining_V:带原物种方向单位的有限有符号分量；逐分量V0=prior_vector_postings+V；u:有限非负 asset*h；beneficiary_cohort_Q:映射；revision_id/evidence:字符串；retirement_date:日期；residual_responsibility:映射；posting_keys:字符串数组 | 读取资产登记及原始供应方/份额账；每次提取前对账容量与既往/剩余负担，另配对实体移动，记录未来修订证据及对每个原批次/Q的退役更正；拒绝超额提取或混用制造表示。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_support_network | support | support_network | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；subscription_id:字符串；access_start/end:日期；bandwidth:有限正且声明单位；actual_active/idle/reserved_hours:有限非负 h；traffic:有限非负且声明字节单位；beneficiary_drivers:映射；supplier_reference_R:有限正订阅期；接入/路由/能耗边界:字符串 | 读取实际接入合同、区间/会话/流量日志及供应方覆盖；选择有依据服务使用/容量驱动并包含全部闲置/预留受益者。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_support_output | support | support_output | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；contract_id:字符串；cohort_id:字符串；Q:有限正 Item(s)；stratum:枚举；exact_start/end:日期时间；configuration:字符串；acceptance_id/date:编号/日期；accepted/rejected/cancelled/failed/reworked_ticket_ids:字符串数组；unresolved_case_disposition:字符串；reserved_hardware/software_capacity:有类型数量；ready_hours:有限非负 h；activation_log:字符串数组；RTO/RPO承诺及测试结果:有类型记录；原始责任批次链接:映射 | 检查签字合同验收、事件/返工及就绪测试日志；将全部尝试及结果对至实际责任已验收合同，核实 Q及服务同质性。只有合同规定且已验收时，零启用也计就绪输出。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_electricity | repair | repair_electricity | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter_id:字符串；interval_start/end:日期时间；opening/closing:有限 kWh；measured_or_modelled:枚举；power_W:有限非负；duration_h:有限非负；meter_multiplier:有限正；overlap_exclusions:字符串数组；beneficiary_drivers:有限非负映射；D:正池时有限正；active/idle/reserved_state:枚举；supply_boundary:字符串 | 读取区间计量或核实功率时间模型及校准；区分主动/闲置/预留/失败作业，对账总表小计及已含供应方负荷，分配前采集全部受益驱动。后续作业附原始 duty_event_id 及 resource_posting_key。 | kWh | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_ssd | repair | repair_ssd | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；lot/model_id:字符串；opening/receipts/issues/returns/closing/irreversible_unused_loss:有限非负 Item(s)；transaction_ids:字符串数组；each_portion_manufacture_state:finalized/native_eligible/carried_vector；original_supplier_R:有限正 Item(s)；结转向量及既往记账:有类型账；安装/失败/退回/损失日期；责任批次_Q:映射；废弃时实际质量:实测 kg 或未解决；物理去向:枚举/未知 | 检查原始领退记录、序列号及供应方制造记账；分别核对实体件数平衡与可用原生/结转负担。宣称材料闭合前取得损失备件实测废物质量及去向；未知须明确保留。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_ipa | repair | repair_ipa | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；chemical_id/CAS/SDS_revision:字符串；lot_id:字符串；solution_mass:有限非负 kg；propan2ol_mass_fraction:有限[0,1]；opening/issue/closing/recovered/retained_in_waste/emitted/other_fate:有限非负 kg纯异丙醇；paired_transfer_ids:字符串数组；species:字符串；compartment:air；挥发测量或模型方法:字符串；测量/模型参数:有类型记录；不确定性；去向证据编号:字符串数组 | 称量溶液领退，核实安全数据浓度，测量残留/回收溶剂及物种特定挥发或记录已核实模型参数。转移配对并核对纯化学品质量；不得把残差当空气。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_water | repair | repair_water | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter/weighing_id:字符串；opening/received/used/returned/retained/evaporated/discharged:有限非负 kg或未知；use_purpose:字符串；paired_fate_record_ids:字符串数组；废水化学组成及处理路线:记录或未解决 | 计量/称量实际稀释或清洁水，分别测量保留、回收、蒸发及废水去向；不得由投入推断去向。未知去向阻止实体闭合，须补具体输出/处理扩展。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_wipe | repair | repair_wipe | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；lot/fibre_identity:字符串；dry_issued/returned/closing:有限非负 kg；retained_solvent:有限非负 kg；contaminated_waste_id:字符串；回收或再用质量:有限非负 kg；original_supplier_R:有限正 kg | 确认聚丙烯纤维身份并于使用前称干布；将残留溶剂配对至污染擦拭布废物称重，不重复计干料。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_board | repair | repair_board | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；board_lot/grade:字符串；opening/received/issued/returned/closing/lost:有限非负 kg；packaging_reuse_id:字符串或无；客户保留/回收/废物去向:有类型 kg或未知；发运/接收/完成链接:字符串数组 | 称量实际纸板领退及客户包装处置；区分保留包装、再用存货及废弃纸板。称量各实际去向，宣称完整平衡前补具体废物/处理卡。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_freight | repair | repair_freight | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；journey_id:字符串；vehicle/mode:字符串；actual_cargo_mass:有限非负 kg；loaded_distance:有限非负 km；empty_return_distance:有限非负 km；载荷/容量约束质量或体积:有类型；allocation_driver:有限非负；supplier_R:有限正 t*km；included_stages:字符串数组 | 读取托运称重及路线/车辆记录；以实测 kg/1000乘载货 km，核对共享载荷及供应方空返处理。 | t*km | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_travel | repair | repair_travel | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；journey_id/date:字符串；passenger_count:有限非负人数；rail_distance:有限非负 km；class/route:字符串；往返各段:记录；责任合同链接:映射；supplier_R:有限正 person*km | 核查技术人员每段铁路出行记录及路线距离；汇总人数乘 km，归属实际商务目的与原合同；其他方式另分卡。 | person*km | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_ssd_waste | repair | repair_ssd_waste | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；waste_id:字符串；chemistry/model/composition:字符串；generating_event_id/cohort_id:字符串；original_Q:有限正 Item(s)；generated/opening/stored/dispatched/received/completed/pending:有限非负 kg且状态不可加；发运/接收/完成编号及日期:独立记录；transfer_pair_ids:字符串数组；处置方/许可/路线:字符串或未解决；completed_input_supplier_R:有限正 kg；actual_key/scenario_key/version:字符串；实体再用放行:有类型记录 | 按原产生事件称量各废物；用配对转移编号核对保管，不能将状态相加；读取处置方许可、确切路线及独立完成编号/日期。服务仅关联已完成输入量，实际/情景键分开，不展开废物输出。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_wipe_waste | repair | repair_wipe_waste | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；waste_id:字符串；chemistry/model/composition:字符串；generating_event_id/cohort_id:字符串；original_Q:有限正 Item(s)；generated/opening/stored/dispatched/received/completed/pending:有限非负 kg且状态不可加；发运/接收/完成编号及日期:独立记录；transfer_pair_ids:字符串数组；处置方/许可/路线:字符串或未解决；completed_input_supplier_R:有限正 kg；actual_key/scenario_key/version:字符串；实体再用放行:有类型记录 | 按原产生事件称量各废物；用配对转移编号核对保管，不能将状态相加；读取处置方许可、确切路线及独立完成编号/日期。服务仅关联已完成输入量，实际/情景键分开，不展开废物输出。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_repair_ipa_air | repair | repair_ipa_air | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；chemical_id/CAS/SDS_revision:字符串；lot_id:字符串；solution_mass:有限非负 kg；propan2ol_mass_fraction:有限[0,1]；opening/issue/closing/recovered/retained_in_waste/emitted/other_fate:有限非负 kg纯异丙醇；paired_transfer_ids:字符串数组；species:字符串；compartment:air；挥发测量或模型方法:字符串；测量/模型参数:有类型记录；不确定性；去向证据编号:字符串数组 | 称量溶液领退，核实安全数据浓度，测量残留/回收溶剂及物种特定挥发或记录已核实模型参数。转移配对并核对纯化学品质量；不得把残差当空气。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_recovery_electricity | recovery | recovery_electricity | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter_id:字符串；interval_start/end:日期时间；opening/closing:有限 kWh；measured_or_modelled:枚举；power_W:有限非负；duration_h:有限非负；meter_multiplier:有限正；overlap_exclusions:字符串数组；beneficiary_drivers:有限非负映射；D:正池时有限正；active/idle/reserved_state:枚举；supply_boundary:字符串 | 读取区间计量或核实功率时间模型及校准；区分主动/闲置/预留/失败作业，对账总表小计及已含供应方负荷，分配前采集全部受益驱动。后续作业附原始 duty_event_id 及 resource_posting_key。 | kWh | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_recovery_server | recovery | recovery_server | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；asset_id:字符串；manufacture_portion_id:字符串；representation:finalized/native_eligible/carried_vector；N0,R:有限正 Item(s)；supplier_stages:字符串数组；C0:有限非负 asset*h；prior_use:有限非负 asset*h；prior_postings:有类型原生等效件或物种向量；remaining_C:有限非负 asset*h；remaining_B:原生N或结转V的分类型别名，不得同时代表两者；remaining_N:有限非负原生物品当量；original_N_initial及native_draw_history:原生单位守恒；original_V0/prior_vector_postings/remaining_V:带原物种方向单位的有限有符号分量；逐分量V0=prior_vector_postings+V；u:有限非负 asset*h；beneficiary_cohort_Q:映射；revision_id/evidence:字符串；retirement_date:日期；residual_responsibility:映射；posting_keys:字符串数组 | 读取资产登记及原始供应方/份额账；每次提取前对账容量与既往/剩余负担，另配对实体移动，记录未来修订证据及对每个原批次/Q的退役更正；拒绝超额提取或混用制造表示。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_recovery_storage | recovery | recovery_storage | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；asset_id:字符串；manufacture_portion_id:字符串；representation:finalized/native_eligible/carried_vector；N0,R:有限正 Item(s)；supplier_stages:字符串数组；C0:有限非负 asset*h；prior_use:有限非负 asset*h；prior_postings:有类型原生等效件或物种向量；remaining_C:有限非负 asset*h；remaining_B:原生N或结转V的分类型别名，不得同时代表两者；remaining_N:有限非负原生物品当量；original_N_initial及native_draw_history:原生单位守恒；original_V0/prior_vector_postings/remaining_V:带原物种方向单位的有限有符号分量；逐分量V0=prior_vector_postings+V；u:有限非负 asset*h；beneficiary_cohort_Q:映射；revision_id/evidence:字符串；retirement_date:日期；residual_responsibility:映射；posting_keys:字符串数组 | 读取资产登记及原始供应方/份额账；每次提取前对账容量与既往/剩余负担，另配对实体移动，记录未来修订证据及对每个原批次/Q的退役更正；拒绝超额提取或混用制造表示。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_recovery_software | recovery | recovery_software | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；licence_entitlement_id:字符串；software/version/configuration:字符串；duplicate_offsite_location:字符串；period_start/end:日期；预留容量及就绪小时:有类型；active/idle/test_use:有类型；supplier_reference_R:有限正授权期；已含开发/维护/托管阶段:字符串数组；all_beneficiaries:映射 | 将异地重复授权、就绪及实际合同预留对照软件供应方参考；识别已含开发/维护及托管资源，避免重复直接硬件/能耗。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_facility_electricity | facility | facility_electricity | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter_id:字符串；interval_start/end:日期时间；opening/closing:有限 kWh；measured_or_modelled:枚举；power_W:有限非负；duration_h:有限非负；meter_multiplier:有限正；overlap_exclusions:字符串数组；beneficiary_drivers:有限非负映射；D:正池时有限正；active/idle/reserved_state:枚举；supply_boundary:字符串 | 读取区间计量或核实功率时间模型及校准；区分主动/闲置/预留/失败作业，对账总表小计及已含供应方负荷，分配前采集全部受益驱动。后续作业附原始 duty_event_id 及 resource_posting_key。 | kWh | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_facility_heat | facility | facility_heat | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；heat_meter_id:字符串；interval_start/end:日期；delivered_heat:有限非负 MJ；source/delivery_boundary:字符串；面积时间或其他物理驱动:有限非负映射；supplier_included_loads:字符串数组；calibration_id:字符串 | 读取确切交付边界的校准热量表及账单；核对设施范围及分配驱动，仅补供应方服务外的供热。 | MJ | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_followup_electricity | followup | followup_electricity | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；meter_id:字符串；interval_start/end:日期时间；opening/closing:有限 kWh；measured_or_modelled:枚举；power_W:有限非负；duration_h:有限非负；meter_multiplier:有限正；overlap_exclusions:字符串数组；beneficiary_drivers:有限非负映射；D:正池时有限正；active/idle/reserved_state:枚举；supply_boundary:字符串 | 读取区间计量或核实功率时间模型及校准；区分主动/闲置/预留/失败作业，对账总表小计及已含供应方负荷，分配前采集全部受益驱动。后续作业附原始 duty_event_id 及 resource_posting_key。 | kWh | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_followup_laptop | followup | followup_laptop | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；asset_id:字符串；manufacture_portion_id:字符串；representation:finalized/native_eligible/carried_vector；N0,R:有限正 Item(s)；supplier_stages:字符串数组；C0:有限非负 asset*h；prior_use:有限非负 asset*h；prior_postings:有类型原生等效件或物种向量；remaining_C:有限非负 asset*h；remaining_B:原生N或结转V的分类型别名，不得同时代表两者；remaining_N:有限非负原生物品当量；original_N_initial及native_draw_history:原生单位守恒；original_V0/prior_vector_postings/remaining_V:带原物种方向单位的有限有符号分量；逐分量V0=prior_vector_postings+V；u:有限非负 asset*h；beneficiary_cohort_Q:映射；revision_id/evidence:字符串；retirement_date:日期；residual_responsibility:映射；posting_keys:字符串数组；original_duty_event_id:字符串；resource_posting_key:字符串 | 读取资产登记及原始供应方/份额账；每次提取前对账容量与既往/剩余负担，另配对实体移动，记录未来修订证据及对每个原批次/Q的退役更正；拒绝超额提取或混用制造表示。 | Item(s) | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_treatment_ssd | treatment | treatment_ssd | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；waste_id:字符串；chemistry/model/composition:字符串；generating_event_id/cohort_id:字符串；original_Q:有限正 Item(s)；generated/opening/stored/dispatched/received/completed/pending:有限非负 kg且状态不可加；发运/接收/完成编号及日期:独立记录；transfer_pair_ids:字符串数组；处置方/许可/路线:字符串或未解决；completed_input_supplier_R:有限正 kg；actual_key/scenario_key/version:字符串；实体再用放行:有类型记录 | 按原产生事件称量各废物；用配对转移编号核对保管，不能将状态相加；读取处置方许可、确切路线及独立完成编号/日期。服务仅关联已完成输入量，实际/情景键分开，不展开废物输出。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_treatment_wipe | treatment | treatment_wipe | 原始记录+计算账 | contract_id/cohort_id:字符串；original_Q:有限正 Item(s)；process_id:字符串；event_time:日期时间；unit:字符串；uncertainty:有类型；waste_id:字符串；chemistry/model/composition:字符串；generating_event_id/cohort_id:字符串；original_Q:有限正 Item(s)；generated/opening/stored/dispatched/received/completed/pending:有限非负 kg且状态不可加；发运/接收/完成编号及日期:独立记录；transfer_pair_ids:字符串数组；处置方/许可/路线:字符串或未解决；completed_input_supplier_R:有限正 kg；actual_key/scenario_key/version:字符串；实体再用放行:有类型记录 | 按原产生事件称量各废物；用配对转移编号核对保管，不能将状态相加；读取处置方许可、确切路线及独立完成编号/日期。服务仅关联已完成输入量，实际/情景键分开，不展开废物输出。 | kg | 逐事件及区间结账 | 完整原合同期及有限义务/退役更正 | 识别执行过程地点、客户现场及异地预留 | 每参考流 | 有类型运算项的签字/校准原始记录；对账及缺失字段报告；适用时附物种/供应方/路线证据。 |
| cp_followup_duty_register | followup | nonexchange_duty_event | 非交换事件登记 | duty_event_id:字符串；original_contract/cohort_id:字符串；original_Q:有限正 Item(s)；duty_start/end:日期时间；trigger/acceptance_id:字符串；finite_scope:字符串；performing_process_ids:字符串数组；resource_row/protocol/posting_links:字符串数组；actual_key/scenario_key/version:字符串；prior_actual/scenario_values:有类型；completion_evidence_id:字符串；status:pending/partial/completed | 读取原合同/触发及有限期限；将每项实际执行资源行/协议关联至原始 Q。新证据版本下，以独立键原子替换实际及待定情景记录；重复同版本不操作。不以支持次数交换替代内部作业。 | 事件；保留资源原单位 | 触发、每次资源事件及完成时 | 原始有限义务区间 | followup执行过程地点 | 每参考流 | 签字义务、事件/资源链接、完成及版本替换审计 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | 有类型输入及输出 | 只有合格上游产品/服务输入可使用相容供应方展开 x_alloc/R，之后除 Q一次。制造历史仅用于相关资产/存货输入负担份额；结转输入向量按原物种/单位直接记一次。基本流输出直接记物种/介质质量/Q，供应方调用为零。废物流输出只记产生实体质量/Q及保管一次；只有另行关联的实际处理服务输入可展开其相容 R。参考产品输出固定1 Item(s)。 | Q; x; d; D; R | 归一化原生交换或独立环境向量 | `itu-ict-lca-2024` |
| c_chemical | 异丙醇平衡 | 领用+期初=残留+回收+排放+期末+其他有证据去向；转移配对并量化实际物种。未知保持缺口。 | 化学品质量；实测/物种模型 | 特定质量去向 | `itu-ict-lca-2024` |
| c_waste | 废物与义务 | 按原废物/义务 ID及原始 Q，以独立 actual_key及 pending_scenario_key附版本和证据 ID。每个新版本原子替换两本账；重复同版本不操作。实际和预测分开标示，不得相加成两项实际。完成时先移除已替换的待定负担再纳入实际。待定情景量和调用须标为预测，不消耗实际存货/资产容量，也不计为实际供应方调用。本规则不允许标量差额替代。保管状态不能加到产生质量。 | 原Q；保管状态；完成；情景版本 | 实际与待定分开 | `itu-ict-lca-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_trace | 每张卡 | 实际过程所属协议、单位、来源及完整原始历史；明确身份和缺失支持字段 | 原始记录、供应方参考及清单缺口 |
| dq_stratum | 可比性 | 服务承诺不同时须另列输出或证明等效才可聚合；披露数据质量/不确定性及不完整路线 | 合同、测试验收、就绪日志及路线证据 |

### 合成非单位核算示例

以下数值全部是合成算术检查，不是经验默认值。四个同质已验收单月合同期 Q=4 各预留有证据异地硬件/软件配置720 h。其中两个启用、两个从未启用。预留容量份额为720/2880=1/4；零启用不免除预留负担。五张工单包括一次失败尝试，其资源依规定诊断/就绪义务归属这四个已验收合同，而非零输出失败账户。支持、维修、恢复/待命及设施电力分别为12、8、40、20 kWh；合计80 kWh，即20 kWh/参考。下述后续实际再加6 kWh，得到86/4=21.5 kWh，即77.4 MJ/参考。已计量20 kWh 辅助负荷不得再乘 PUE。

一个可再用双件服务器批次原始 N0=2件，相容制造供应方 R=2件，原始容量100资产小时，总可用制造2等效件。过去20 h 已记0.4，剩余80 h/1.6。当期30 h 提取0.6，剩余50 h/1.0。证据仅将未来50 h 修订为40 h；以后10 h 提取0.25，退役时剩余30 h/0.75。将退役0.75 按实际过去/当期/以后受益使用20:30:10分配，更正0.25/0.375/0.125。最终制造归属0.65+0.975+0.375=2件，供应方调用0.325+0.4875+0.1875=1个完整 R。当期最终0.975/4=0.24375等效件/参考，并非每合同两台实体服务器。另一种结转表示：原始已完整展开向量 V=(10 kg CO2,0.02 kg SO2) 最终分数为0.325V/0.4875V/0.1875V，合计 V；当期0.4875V/4=(1.21875 kg CO2,0.0024375 kg SO2)/参考，直接记账且不再调用制造供应方。这是同一制造的两种互斥表示。V 中实际物种来自供应方，不能复制 CO2 公式。已知零池跳过除法；正池配零或未知驱动不通过。修订至40后提取41不通过。

备件存货：期初3件已记制造的 SSD+接收2件未展开原生 SSD=领用3件（2旧+1新）+期末1旧件+不可逆未用损失1新件。两新件合计只调用相容 R=2 供应方一次，包括损失件；三旧件实体移动没有新制造调用。当期责任包含新安装件和损失件，2/4=0.5原生等效件/参考；原记账保留原账，仅在有依据时明确更正归属。异丙醇领用0.10 kg=空气0.06+污染擦拭布残留0.03+回收0.01，不存在不明空气残差。擦拭布干质量0.02形成污染废物0.05 kg。货运0.2 t 行驶50 km=10 t*km；技术人员铁路40 person*km；归一化为2.5 t*km 和10 person*km/参考。自来水0.2 kg 和消耗纸板0.4 kg 得到0.05和0.1 kg/参考。


示例路线在三项确切物理去向上不完整：（i）自来水投入0.2 kg尚无实测保留/退回/回收/蒸发/废水拆分及废水化学组成/路线；（ii）纸板投入0.4 kg尚无实测客户保留/再用/回收/废弃拆分；（iii）未用损失1件 SSD尚无实测单件质量及已确定再用/废物/销毁去向。这些是明确阻止完整使用的前景缺口，不是零输出。拆除硬盘废物0.6 kg不包括该备件损失；不得虚构件到 kg换算或未经测量将其加至0.6 kg。cp_repair_water、cp_repair_board及 cp_repair_ssd要求去向测量；宣称实体完整前，补充由测量确定的具体条件性输出/处理卡及其协议。所列存货件数和异丙醇去向仅闭合各自限定算术。

基本输出非单位检查：空气异丙醇0.06/4=0.015 kg/参考，直接记入空气且供应方调用为零。拆除硬盘产生废物0.6/4=0.15 kg/参考属实体输出，供应方调用也为零；不是第二项购入处理。只有下述实际完成处理输入调用匹配处理供应方。

实际有限后续事件 F 属原始 Q=4，在规定30日义务期后结束，本身不是交换。以事件 F的 F.actual和 F.pending键保留原始 Q=4：版本 F1实际0/待定8 kWh；完成版本 F2替换为实际6/待定0 kWh。重复 F2不操作。实际供应方/能耗记录不得保留旧8 kWh预测；不存在8+6或标量差额路径。执行行 followup_electricity 记录6 kWh；followup_laptop 使用独立诊断电脑，原始原生制造1件/R=1件，剩余可用1件及容量20 h。实际后续4 h 提取0.2件，保留0.8件/16 h。相容供应方展开0.2次及电力6 kWh，只归一化一次为0.05件和1.5 kWh/参考。此合成事件其他实际资源均有缺席证据。完成前待定状态披露义务和情景，不能提前声明实际6。

维修在当期 Q=4产生废弃 SSD0.6 kg；储存/发运/接收0.6不证明完成。已完成0.5+待定0.1=0.6。历史储存0.4 kg 属历史 Q=5，当期完成仍为0.4/5=0.08 kg/历史参考。当期完成0.5/4=0.125 kg/参考，待定0.025 kg/参考另列。相容已完成输入处理供应方 R=2 kg 时，当期调用0.25、历史0.20，合计0.45，对应实际完成0.9 kg。当前废物事件 W以 W.actual/W.pending键及原始 Q=4记录，相容 R=2 kg。版本 W1：实际0 kg/调用0，待定情景0.6 kg/调用0.30。版本 W2原子替换两记录：实际0.5 kg/调用0.25，待定情景0.1 kg/调用0.05。版本 W3最终完成替换为：实际0.6 kg/调用0.30，待定0 kg/调用0。重复同版本不操作；旧情景调用被移除，绝不累计。含预测合计在 W1/W2/W3均单独标为0.30次，而仅实际调用依次为0/0.25/0.30。最终实际0.6/4=0.15 kg/参考，待定0；不得保留待定0.05次调用而重复最终实际。历史加当期最终合计1.0 kg，完成不得重复包含同一废物。擦拭布0.05 kg另有有证据焚烧完成0.05，归一化0.0125 kg/参考；不得替换成通用废物处理。

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_reference | 参考 | 要求完全限定且同质已验收合同期的有限正 Q。对账验收、失败、返工及取消事件，将所消耗资源分至责任已验收批次；Q=0 保持未解决。零启用预留只有在就绪义务和验收有证据时才可有正服务输出。 | `un-cpc-2025` |
| v_balance | 全部清单 | 校验行/过程/协议归属、原子身份及实际供应方量纲相容性；分配后只归一化一次。执行有限数护栏、全部受益者、资产存货历史及退役结算。未知路线、输入身份、边界重叠及输出可比性阻止完整使用。不设无证据默认零或通过声明。 | `itu-ict-lca-2024` |
| v_completion | 事件/废物 | 将每项原始批次义务和废物平衡对至实际完成或明确待定/情景范围。不将保管接收凭证升级为处理完成；不以当期 Q 代历史产生 Q。声明完成前证明独立键实际/待定替换幂等及剩余闭合。 | `itu-ict-lca-2024` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 功能层匹配且规定可比的支持合同期 |
| allowed_use | 仅在解决身份及方法审查后使用已披露时空/配置及验收范围 |
| excluded_use | 通用工单/CPU小时因子、通用维修配方、避免停机效益抵扣或未经等效证明的全部服务类型 |
| required_metadata | 参考限定；Q；全部原生供应方/R；制造历史；实际/待定义务及处理 |
| required_quality_disclosure | 未解决 UUID；路线缺口；来源限制；全部情景假设和完整性 |
| update_trigger | 义务/配置、供应方边界、容量/历史、处理完成或实际数据变化 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 explanatory notes, 30 June2025, PDF pp416–419. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅用于完整类别及相邻边界；不提供环境强度或经验配方 |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), clauses7.2.2.4,7.2.3.5,7.3.2–7.3.3, PDF pp35,44–47,55–60. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT 生命周期/服务边界及分配依据；具体账本/事件公式是编写的候选实现。不提供通用硬件寿命、数量、供应方因子、维修化学品或处理路线；不整体采用其回收分配替代方案。 |
