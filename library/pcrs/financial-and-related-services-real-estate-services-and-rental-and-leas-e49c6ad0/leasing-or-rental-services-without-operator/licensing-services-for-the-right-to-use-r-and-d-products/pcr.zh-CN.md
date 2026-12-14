---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-r-and-d-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 研发产出使用权许可服务


## 1. 范围与适用性

本类别涵盖研发产出利用权许可：物质构成或组成、工艺、机械装置、电气及电子电路和器件、药物配方，以及人工培育生物新品种。范围不依品牌或是否取得专利划定；专利电路仅是一种情形。[来源：`un-cpc3-2025`，完整组733及子类73330。]

排除作为所购服务的研发执行（811）、随商品附带的有限最终用户许可、法律起草及认证（82130）、工业产权管理（85999）、电影权利管理（96140）、艺术权利管理（96290）；被许可方商品的独立生产亦排除，除非明确责任将指定活动列入本许可。外购811研发服务可作为原件上游证据，但本PCR输出仍是许可服务。

按实际合同和一手活动证据筛查上述六个功能层：干式或计算设计；材料合成及分析测试；机械样机；电路制造测试；化学或生物药物研发；以及生物品种育种、繁殖和保存。权利无形不能据此假设物理研发、失败试验、样机、冷藏、试样、支持及未来义务不存在。下列卡是有条件原子示例，不是完整技术配方；研究完整前必须补齐每种实际物质、材料、燃料、排放及路线。

本候选稿原生量路由、历史及守恒算法属于自编前景采集规则，并非来源给出的公式。WIPO2015仅提供不同权利授予、未完成开发、交付、地域、支持及更新的历史商业功能背景，不提供LCA因子、实证配方、寿命、默认单位、法律结论或当前司法辖区法律权威；不受支持的方法关系保留人工审查。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-r-and-d-products |
| classification_refs | CPC 3.0:73330；分类用于范围证据，不决定身份 |
| covered_products | 物质、工艺、机械、电路器件、药物配方及人工培育生物新品种的研发产出利用权 |
| excluded_products | 独立研发执行、商品销售、产品有限最终用户许可、法律和权利管理服务、被许可方独立制造 |
| representative_product | 针对明确研发产出及完整许可期限的一份可比且已验收使用权包 |
| production_route | 原件溯源及来源路由→授权交付验收→完整支持保存义务→实际及未来处理核对 |
| market_state | 商业利用许可；声明技术完成或未完成及验收状态，不假设产品质量 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 授予指定研发产出的明确使用权；技术移交、样本及支持仅在约定纳入时计入 |
| How much | 1份可比已验收权利包；前景输出Q>0 Item(s)，按已验收许可包当量计量 |
| How well | 匹配对象及版本、允许行为及应用领域、地域、独占性、验收规范及披露的剩余义务 |
| How long or cycle | 明确起止的完整许可期限及约定期后义务；报告截止不消除未来责任 |
| reference_flow_link | right_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收研发产出使用权许可包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 对象及发明版本；权利行为与应用领域；地域及独占性；许可起止；验收证据和Q当量定义；完整支持开发保存义务及日期；原件版本溯源；分配动因及全体受益方；供应商原生参考与重叠；废物阶段去向及历史Q；实际情景待完成状态；证据缺口 |

验收计量的是权利授予交付，不是所有持续义务均已完成；完整期数据集须将未来义务保留为情景或待完成，不得声称完整服务全部为实际完成。全部限定信息须写入前景数据包元数据；计数支持不证明未解决的服务产品流；期限义务或输出身份不完整须披露。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `m_reference` | 参考输出 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q按已验收等效权利包实计，先匹配功能限定再求和；失败、撤销或未授予权利不计完成输出，但其责任活动仍留在对应分子；Q=0不可归一。 |
| `m_native` | 每项来源交换 | 按角色声明的原生属性 | 按角色声明的原生单位 | 仅相容新购量x与供应商R须同一原生单位，x/R为无量纲调用；直接排放废物kg、验收输出及库存结转释放不作新供应展开；保留原生坐标、路由历史并最终按自身Q归一一次。 |
| `m_energy` | 电力行 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 所属协议采集原始kWh，按E_MJ=3.6 E_kWh换算一次；供应商R须匹配MJ及供应边界；流UUID不证明供应因子。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定原件版本、当期许可群组、完整合同义务及已知期初库存资产废物；须取得来源责任前序清单 |
| starting_condition_role | 前景记账边界；不使此前研发或期初库存无负担 |
| product_classification_scope | 研发产出利用权；区分来源生产和被许可方制造 |
| recursive_input_rule | 前序外购许可按边界明确的一项原生供应交换记录，明确权利对象、溯源、R及向量；不递归虚构原件，不重复纳入活动 |
| upstream_dataset_requirement | 每项组件、服务、材料及资产须匹配原生供应清单；生产数据缺失是披露缺口，不是零 |
| disclosure | 披露纳入的原件创建、当期开发、支持、生物维护、出行、设施、废物、完整未来责任、排除及重叠 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `b_scope` | 全部许可 | 使用完整UN733父类及73330叶；分清纯授权、独立研发执行、管理法律服务及下游制造，逐项筛查合同关联物理活动。 | `un-cpc3-2025`; `wipo-stl-2015` |
| `b_route` | 每个原生来源区间 | 权利受益方分配前，以唯一路由标识分到original_vintage:v、current_duty:d、other、失败闲置及残余；记录因果责任及全体受益方；设施交换不得既入原件又直接入其许可；供应商已包含作业材料资产不再直接重复。 |  |
| `b_future` | 纳入义务 | 保留至duty_end的完整实际合同未来事件清单，包括更新、培训、样本、品种保存及最终废物义务；情景、待完成和实际完成分开；未知数量路线保留不完整，当前报告期或寿命摊销捷径不能取消责任。 | `un-cpc3-2025`; `wipo-stl-2015` |
| `b_chemistry` | 物理路线 | 指定卡仅适用于实测实际化学和技术；实际组分、酸碱、前体、燃料、包装、试样、废物及基本流物种逐项增卡；不能把所有药物设为乙醇路线或所有品种设为琼脂路线；须实际供应商工艺及处理阶段证据。 |  |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `original` | 原件创建与版本汇集 | conditional | 创建、外购研发或组件及测试确与本原件相关；许可份额前先列全受益方。 | 前景责任台账 | Q份验收等效许可包 |
| `grant` | 授权及验收交付 | required | 权利登记、许可利用范围和可比许可包验收。 | 前景责任台账 | Q份验收等效许可包 |
| `support` | 合同支持及保存 | conditional | 完整纳入约定期限内支持、培训、维护、培养保存、变更及终止事件。 | 前景责任台账 | Q份验收等效许可包 |
| `assets` | 共享设施与可重复使用资产 | conditional | 实际来源责任活动及资产；分开原件版本与当期履约路线。 | 前景责任台账 | Q份验收等效许可包 |
| `treatment` | 已表征废物处理及义务 | conditional | 实际范围内废物义务、指定阶段及完整未来事件清单；下游去向未完则仍待完成。 | 前景责任台账 | Q份验收等效许可包 |

### 过程：原件创建与版本汇集（`original`）

#### 输入

##### 产品流

###### 交流电（`original_electricity`）

仅计量属于指定研发原件版本的研究、设计、合成、样机、测试或培养用电；原件创建与当期约定开发分开。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：cp_original_electricity保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_original_electricity`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_original_electricity)
  - 上限：max(H_original_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 original_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 无水乙醇（`ethanol`）

仅实际物质组成、工艺或药物研发路线中已识别的乙醇合成、提取或清洗试剂；记录纯度及实测质量。

- 选定流：无水乙醇
- 流属性/单位：质量 / kg
- 数量规则：cp_ethanol分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_ethanol`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 304不锈钢板（`steel`）

仅机械样机中实际耗用或不可逆损失的实称304钢板；可重复使用夹具另列资产，不作为耗用钢板。

- 选定流：304不锈钢板
- 流属性/单位：质量 / kg
- 数量规则：cp_steel分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_steel`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 未加工单晶硅晶圆（`silicon`）

仅实际电路或器件研究使用的未加工晶圆；记录实测质量、直径及厚度，不假设通用晶圆质量；掺杂剂、光刻胶及蚀刻剂分别增卡。

- 选定流：未加工单晶硅晶圆
- 流属性/单位：质量 / kg
- 数量规则：cp_silicon分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_silicon`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 无水D-葡萄糖（`glucose`）

仅实测培养或生物药物路线中的葡萄糖；区分培养底物、活体输出及碳去向。

- 选定流：无水D-葡萄糖
- 流属性/单位：质量 / kg
- 数量规则：cp_glucose分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_glucose`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 琼脂粉（`agar`）

仅人工培育品种培养中实际称量使用的琼脂；盐、生长调节剂及其他培养基成分分别增设实际化学品卡。

- 选定流：琼脂粉
- 流属性/单位：质量 / kg
- 数量规则：cp_agar分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_agar`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 去离子水（`water`）

仅实测实验室补充水；在同一边界下区分循环、排水、培养物留存及蒸发。

- 选定流：去离子水
- 流属性/单位：质量 / kg
- 数量规则：cp_water保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液氮（`nitrogen`）

仅人工培育品种或生物材料实际保存所用称量液氮；范围内的储存蒸发按物种及去向单独记录。

- 选定流：液氮
- 流属性/单位：质量 / kg
- 数量规则：cp_nitrogen分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_nitrogen`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

#### 输出

##### 废物流

###### 废含水乙醇溶液（`ethanol_waste`）

仅称量研发溶剂废液；保留乙醇、水及污染物组成、原产生版本及产生义务和Q，即使以后才处理。

- 选定流：废含水乙醇溶液
- 流属性/单位：质量 / kg
- 数量规则：实测产生保管批次kg直接路由为W_kr，保留组成、物理质量平衡及原产生责任Q；不作供应展开、不推定排放处理；原件W责任坐标按cp_original_vintage_history提现但不改变保管总量；外购已完成处理另列服务行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_ethanol_waste`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol_waste)
  - 上限：max(H_ethanol_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃琼脂植物组织培养物（`culture_waste`）

仅实际品种研发培养废物，保留水分、生物质、琼脂及生物危害表征；不假设通用灭活路线。

- 选定流：废弃琼脂植物组织培养物
- 流属性/单位：质量 / kg
- 数量规则：实测产生保管批次kg直接路由为W_kr，保留组成、物理质量平衡及原产生责任Q；不作供应展开、不推定排放处理；原件W责任坐标按cp_original_vintage_history提现但不改变保管总量；外购已完成处理另列服务行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_culture_waste`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_culture_waste)
  - 上限：max(H_culture_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 culture_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：授权及验收交付（`grant`）

#### 输入

##### 产品流

###### 交流电（`grant_electricity`）

仅实际授权、文档移交及验收作业用电；失败移交耗电留在分子，失败许可不增加Q。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：cp_grant_electricity保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_grant_electricity`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grant_electricity)
  - 上限：max(H_grant_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 grant_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 非涂布印刷纸（`paper`）

仅许可交付技术文档实际印刷纸；纯电子交付可用证据证明不适用。

- 选定流：非涂布印刷纸
- 流属性/单位：质量 / kg
- 数量规则：cp_paper分开物理q_use/q_loss与M_rem_open及C_open；按a_stock将C_use/C_loss直接释放到责任版本义务，不再展开物理提现或已释放向量；制造当量原生m及原非单位R仅留作历史等价证据，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_paper`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

#### 输出

##### 产品流

###### 已验收研发产出使用权许可包（`right_output`）

输出Q计指定发明及版本、权利范围、地域、质量和完整期限的可比且已验收许可包；该服务流未解决，不能由计数属性推断。

- 选定流：已验收研发产出使用权许可包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_right_output`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合同支持及保存（`support`）

#### 输入

##### 产品流

###### 交流电（`support_electricity`）

仅合同责任内的培训、试验协助、文档更新、新版本交付或保存监控用电；未来所含义务至duty_end仍分别记情景或待完成。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：cp_support_electricity保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_support_electricity`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 城际电力铁路旅客运输服务（`rail`）

仅许可技术培训或支持实际人员出行，按行程旅客距离及席别记录；不得由许可费推算出行。

- 选定流：城际电力铁路旅客运输服务
- 流属性/单位：旅客距离 / person-km
- 数量规则：cp_rail保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rail`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

### 过程：共享设施与可重复使用资产（`assets`）

#### 输入

##### 产品流

###### 交流电（`infra_electricity`）

仅实测共享实验室、办公室、保存室或IT用电；分配前扣除分表范围重叠，不能把部门全部用电归许可。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：cp_infra_electricity保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_infra_electricity`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_infra_electricity)
  - 上限：max(H_infra_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 infra_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 指定配置工程工作站（`workstation`）

仅实际用于设计、文档或许可履约的指定配置可重复使用工作站；有自身供应商清单及完整历史和剩余原生台账。

- 选定流：指定配置工程工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按自身a_assets剩余原生量及向量历史，n_r及保留B_r路线仅记一次；相容未变供应商n_r/R_h展开仅是B_r等价表达，不能另加调用；原件份额按cp_original_vintage_history提现，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_workstation`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 指定配置实验室离心机（`centrifuge`）

仅实际支持配方、培养研发或所含支持义务的可重复使用离心机；自身容量和历史不能借工作站。

- 选定流：指定配置实验室离心机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按自身a_assets剩余原生量及向量历史，n_r及保留B_r路线仅记一次；相容未变供应商n_r/R_h展开仅是B_r等价表达，不能另加调用；原件份额按cp_original_vintage_history提现，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_centrifuge`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 指定配置替换离心机转子（`rotor`）

仅实际独立采购、可重复使用的替换转子，另有采购、适配、原生R及使用历史；排除已包含在原离心机清单中的转子。

- 选定流：指定配置替换离心机转子
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按自身a_assets剩余原生量及向量历史，n_r及保留B_r路线仅记一次；相容未变供应商n_r/R_h展开仅是B_r等价表达，不能另加调用；原件份额按cp_original_vintage_history提现，最终责任份额仅除Q一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rotor`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

#### 输出

##### 基本流

###### 1,1,1,2-四氟乙烷排入空气（`r134a`）

仅对核实含R134a的保存设备，按c_nonco2记录有证据的物种空气释放。设备转移、回收、非空气去向和未解释差额不是空气释放；不得套CO2化学计量式。

- 选定流：1,1,1,2-四氟乙烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：按物种介质实测排空气损失kg，直接路由原生G_kr=x_kg beta_kr，不设供应商参考或展开；原件路线的G坐标按cp_original_vintage_history提现，当期义务实际责任kg按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_r134a`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a)
  - 上限：max(H_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：已表征废物处理及义务（`treatment`）

#### 输入

##### 产品流

###### 废含水乙醇溶液精馏处理服务（`ethanol_recovery`）

仅已表征且相容溶剂批次在指定运营商实际精馏阶段，按已完成进料kg及供应商R_t进料kg；接收不等于完成，回收馏分和污染釜残需后续去向记录。

- 选定流：废含水乙醇溶液精馏处理服务
- 流属性/单位：质量 / kg
- 数量规则：cp_ethanol_recovery保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_ethanol_recovery`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 琼脂植物组织培养物蒸汽灭活处理服务（`culture_deactivation`）

仅已表征且相容培养物批次的指定运营商验证蒸汽灭活阶段；保留实际时间、温度及装载验证，不设默认周期；灭活不等于最终处置。

- 选定流：琼脂植物组织培养物蒸汽灭活处理服务
- 流属性/单位：质量 / kg
- 数量规则：cp_culture_deactivation保留实测原生采购x及相容供应商R，先路由x_kr=x beta_kr再仅作一次B_kr=(x_kr/R)V展开；原件路线只入J_v并按a_original从剩余提现，当期义务只入自身账；互斥最终责任贡献仅按自身Q归一一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_culture_deactivation`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`

###### 专用含水乙醇溶液精馏容量预留服务（`dedicated_capacity`）

仅独立采购的耐久固定容量义务，自有原生L0/R_t及供应商固定容量向量，与每kg可变处理作业分开；当前处理发票不能变成寿命资产；合同或拆分无证据则路线不可用。

- 选定流：专用含水乙醇溶液精馏容量预留服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按独立a_obligation原生L0/R_t及剩余固定T_rem，实际l_r/T_r仅记一次；等价供应表达不是第二次调用；保留自身容量历史及原Q，不重复另计已完成可变处理。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_dedicated_capacity`
- 来源：`un-cpc3-2025`; `wipo-stl-2015`


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `a_two_stages` | 互斥来源及权利 | 先按ledger_role分类来源。仅新购产品服务先路由实测原生x_kr=x_k beta_kr，再作一次相容供应展开B_kr=(x_kr/R_k)V_k；库存结转路线按a_stock直接释放向量，不再展开。实测基本流按物种介质kg直接路由为G_kr；已表征废物产生保管按批次kg直接路由为W_kr，与外购已完成处理分开。参考输出Q/Q=1，不设供应商R或展开。互斥beta之和=1且含其他失败闲置残余。唯一transfer_id（来源、区间、角色、路线、版本义务、向量版本）防重记。原件路线汇集J_v=(B_v,G_v,W_v)，分清展开上游清单、直接物种排放及废物责任坐标；当期义务只入自身台账。第二级仅按a_original和cp_original_vintage_history从期初剩余J_rem_open提现，不以theta乘原始J_v。互斥实际提现与当期义务各坐标合计后仅除自身Q一次；物理保管事件保持不变，W被分配并不使废物成为排放。 |  |
| `a_original` | 非竞争性原件 | 原件台账归cp_original_vintage_history：原始J_v=(B_v,G_v,W_v)、此前实际P_open_v、期初剩余J_rem_open=J_v-P_open_v。经支持的剩余动因计划记录D_rem_open>0，当期内部免费非许可失败闲置退役等各实际实现受益方d_vj及未来预留d_vf，总和须=D_rem_open。theta_vj=d_vj/D_rem_open仅是期初剩余的份额；新增实际提现DeltaJ_vj=theta_vj J_rem_open逐坐标计算，不乘原始J_v。P_close_v=P_open_v+实际DeltaJ_vj之和；J_rem_close=J_rem_open-实际提现之和。未来F_vf=(d_vf/D_rem_open)J_rem_open已在J_rem_close内，不能同时记实际。以后实现按届时期初剩余及动因基准消耗对应预留一次；前瞻修订只作用剩余清单动因计划，保留历史并明确退役未用残余。原始及期末台账分清B、每物种介质G和每废物批次阶段W；W责任份额不改变保管kg。无限权利或未知未来受益方不能虚构有限动因基准，theta或历史无支持保留人工审查；新开发另建版本或当期义务，不重置旧账。 | `un-cpc3-2025`; `wipo-stl-2015` |
| `a_assets` | 每项可重复使用组件 | 原始原生N0 [Item(s)]、供应商R_h [Item(s)]及B0=(N0/R_h)V_h只建一次；P_N及P_B记录原生和向量入账，N_rem=N0-P_N、B_rem=B0-P_B。自身原K0、区间使用及修订K_rem用相容资源时间，覆盖所有用户、失败闲置及退役残余。实际阶段动因d_r对应n_r=N_rem d_r/K_rem [Item(s)]、B_r=B_rem d_r/K_rem；n_r/R_h才是无量纲调用数；仅未变均匀供应清单证明等价时如此展开，否则保留向量历史；寿命修订不重置N0；每转子夹具保存设备自身采集历史，不能借母设备容量；未来使用先预留，实现才记一次。 |  |
| `a_stock` | 耗材及期初库存 | 每材料批次采用直接结转向量路线。物理期初q_open+入库=耗用q_use+不可逆未用损失q_loss+期末q_close。新入库以原生M0/R_s及V_s仅建立一次自身原制造清单；以后旧库存提现不再调用活跃供应商。保留原制造当量原生M0、此前已记P_M、未记M_rem_open=M0-P_M及原始已记结转向量B0/P_B/C_open；制造当量kg是台账量，不是物理库存kg。经证明均匀且无入库的期初批次，f_use=q_use/q_open、f_loss=q_loss/q_open；m_use=M_rem_open f_use、m_loss=M_rem_open f_loss、m_close=M_rem_open(1-f_use-f_loss)；直接释放C_use=C_open f_use及C_loss=C_open f_loss，C_close=C_open-C_use-C_loss。保留历史P_M/P_B，仅将m_use+m_loss和C_use+C_loss加入新增已记，保留期末剩余。释放向量在第二级提现前路由到责任版本义务；物理耗用损失另报，不能再展开q_use+q_loss。m/R_s乘未变V_s仅可作等价诊断，不能另入清单。多次入库或非均匀批次分别识别子批次，不平均无支持历史；原始已记结转历史未知保留缺口，不可逆未用损失仍归责任受益方。 |  |
| `a_treatment` | 废物及合同事件 | 区分产生、储存、发运、运营商接收、指定阶段完成及最终去向；库存废物保留原产生版本义务及历史Q；实际事件替换对应情景，或版本化差额V_actual-V_scenario在原Q下只记一次，并保留完整剩余未来事件；当期处理作业仅取实际投入，不能取得任意设备或原件寿命份额；不自动计回收收益，回收输出各有质量、品质、所有权及单独边界决策。 |  |
| `a_obligation` | 仅独立耐久处理容量 | 仅可证明固定合同容量清单与可变已完成作业分离时，才可用原生L0 [Item(s)]、R_t [Item(s)]、原T0=(L0/R_t)V_fixed及历史P_L/P_T；L_rem=L0-P_L、T_rem=T0-P_T；其自身kg容量C_rem与实际受益动因g_r给出l_r=L_rem g_r/C_rem [Item(s)]、T_r=T_rem g_r/C_rem；l_r/R_t才是无量纲调用。全体受益方、闲置失败和退役残余闭合C_rem及剩余历史；未来仅预留不入账，修订仅剩余；当期kg处理事件与固定预留向量用重叠键分开。独立原生义务清单容量无证据则摊销不可用，完整逐事件责任仍在。 |  |


## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

卡片来源链接仅用于类别功能筛查；数量及分配历史公式来自本稿前景协议，UN和WIPO均不提供物理配方或算法。每指定过程逐行拥有独立协议，包含原生单位及完整来源区间受益历史。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_original_electricity` | `original` | `original_electricity` | 一手记录及归属计算 | 电表ID；原始kWh起止；目标MJ；因子3.6；电表范围；换算ID；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 核对校准仪表、作业房间预留及供电区间，去除供应商已含作业范围重叠。 交付前必须执行的推导及核对：E_MJ=3.6×(kWh末-kWh初)仅换算一次，按证据校正范围；随后先路由MJ再展开。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 原始kWh → MJ | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_ethanol` | `original` | `ethanol` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_steel` | `original` | `steel` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_silicon` | `original` | `silicon` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_glucose` | `original` | `glucose` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_agar` | `original` | `agar` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_water` | `original` | `water` | 一手记录及归属计算 | 水表；取水；回流排水；蒸发；留存；期初期末；如按体积则密度；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 读取质量水表，或体积水表配温度密度；核对水箱培养记录。 交付前必须执行的推导及核对：期初+取水=回流排水+蒸发+留存+期末；不重复计循环。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; 仅在有密度依据时使用原始体积量 | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_nitrogen` | `original` | `nitrogen` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_grant_electricity` | `grant` | `grant_electricity` | 一手记录及归属计算 | 电表ID；原始kWh起止；目标MJ；因子3.6；电表范围；换算ID；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 核对校准仪表、作业房间预留及供电区间，去除供应商已含作业范围重叠。 交付前必须执行的推导及核对：E_MJ=3.6×(kWh末-kWh初)仅换算一次，按证据校正范围；随后先路由MJ再展开。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 原始kWh → MJ | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_paper` | `grant` | `paper` | 一手记录及归属计算 | 批次ID；身份纯度；物理q_open/入库/use/loss/close；M0制造当量原生；原R_s/单位；原V_s；原B0；历史P_M；历史P_B；M_rem_open；C_open；均匀性证据；f_use/f_loss；m_use/m_loss/m_close；C_use/C_loss/C_close；期末P_M/P_B；仅诊断调用；无新供应调用；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 逐一称量实际材料批次，核对入库、实验样机耗用及处置；按a_stock审历史。 交付前必须执行的推导及核对：每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 C_use/C_loss按beta直接路由责任原件当期其他台账；仅原件坐标按a_original从剩余提现，再对最终责任路线按自身Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_right_output` | `grant` | `right_output` | 一手记录及归属计算 | 合同ID；发明版本；权利地域独占；期限；验收Q_Item(s)；失败撤销；当量；未来事件清单；输出ID；无供应展开；输出责任方；合同ID；Q；实际与未来义务；无采购路线 | 读取签署权利附件及验收交付，核对原件版本、完整义务清单及登记；不相容包不合计。 | Item(s) | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | Q=可比验收授予当量之和，归一输出Q/Q=1 Item(s)；此参考输出不设供应商参考、不从原件提现、不作供应展开；未来义务另保留情景待完成。 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_support_electricity` | `support` | `support_electricity` | 一手记录及归属计算 | 电表ID；原始kWh起止；目标MJ；因子3.6；电表范围；换算ID；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 核对校准仪表、作业房间预留及供电区间，去除供应商已含作业范围重叠。 交付前必须执行的推导及核对：E_MJ=3.6×(kWh末-kWh初)仅换算一次，按证据校正范围；随后先路由MJ再展开。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 原始kWh → MJ | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_rail` | `support` | `rail` | 一手记录及归属计算 | 旅客ID；行程；实际距离；席别；目的；义务ID；供应商参考；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 核对车票、出席培训及实际路线，每旅客路段记一次，不虚构载客率换算。 交付前必须执行的推导及核对：合计责任义务实际旅客公里；供应商R须匹配person-km，再分配归一一次。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | person-km | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_infra_electricity` | `assets` | `infra_electricity` | 一手记录及归属计算 | 电表ID；原始kWh起止；目标MJ；因子3.6；电表范围；换算ID；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 核对校准仪表、作业房间预留及供电区间，去除供应商已含作业范围重叠。 交付前必须执行的推导及核对：E_MJ=3.6×(kWh末-kWh初)仅换算一次，按证据校正范围；随后先路由MJ再展开。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 原始kWh → MJ | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_workstation` | `assets` | `workstation` | 一手记录及归属计算 | 资产组件ID；配置；N0_Item(s)；R_h_Item(s)；V_h；B0；K0；P_N；P_B；N_rem；B_rem；阶段K_rem；全资源时间；闲置失败；未来预留；退役残余；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 读取采购和供应配置清单；采集该资产组件自身排程实测使用及全部历史，审已含组件。 交付前必须执行的推导及核对：按a_assets使用剩余原生量及向量；所有实际闲置失败退役阶段份额之和闭合相容剩余容量；不重置历史、不借组件容量。 保留剩余向量路线仅用一次；未变原生/R等价表达不是额外供应调用；原件路线按c_original及cp_original_vintage_history，当期义务仅除自身Q一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；资源小时驱动量 | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_centrifuge` | `assets` | `centrifuge` | 一手记录及归属计算 | 资产组件ID；配置；N0_Item(s)；R_h_Item(s)；V_h；B0；K0；P_N；P_B；N_rem；B_rem；阶段K_rem；全资源时间；闲置失败；未来预留；退役残余；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 读取采购和供应配置清单；采集该资产组件自身排程实测使用及全部历史，审已含组件。 交付前必须执行的推导及核对：按a_assets使用剩余原生量及向量；所有实际闲置失败退役阶段份额之和闭合相容剩余容量；不重置历史、不借组件容量。 保留剩余向量路线仅用一次；未变原生/R等价表达不是额外供应调用；原件路线按c_original及cp_original_vintage_history，当期义务仅除自身Q一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；资源小时驱动量 | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_rotor` | `assets` | `rotor` | 一手记录及归属计算 | 资产组件ID；配置；N0_Item(s)；R_h_Item(s)；V_h；B0；K0；P_N；P_B；N_rem；B_rem；阶段K_rem；全资源时间；闲置失败；未来预留；退役残余；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 读取采购和供应配置清单；采集该资产组件自身排程实测使用及全部历史，审已含组件。 交付前必须执行的推导及核对：按a_assets使用剩余原生量及向量；所有实际闲置失败退役阶段份额之和闭合相容剩余容量；不重置历史、不借组件容量。 保留剩余向量路线仅用一次；未变原生/R等价表达不是额外供应调用；原件路线按c_original及cp_original_vintage_history，当期义务仅除自身Q一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；资源小时驱动量 | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_r134a` | `assets` | `r134a` | 一手记录及归属计算 | 物种；介质；期初充注；补充；期末充注；回收移交；泄漏日志；不确定性；原生排放kg；G坐标；无供应商参考；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history；带气设备气量转入／转出；非空气退出／转化；独立空气释放证据；未解释差额；配对转移标识 | 验证制冷剂标签和物种充注回收称量、维修证据及责任，去除供应商已含泄漏。 按c_nonco2核对设备转移及非空气去向；未解释差额不能推定为空气排放。 交付前必须执行的推导及核对：仅采用c_nonco2认可的有证据空气释放质量，排除非空气去向及未解释差额；物种介质kg直接G_kr=air_kg beta_kr，不设R或供应调用；原件G按c_original及cp_original_vintage_history，当期G仅除自身Q一次；保留物种身份，排除供应商已含泄漏重复。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_ethanol_waste` | `original` | `ethanol_waste` | 一手记录及归属计算 | 批次ID；组成；危险性；产生方版本义务；历史Q；产生；期初期末；发运；接收；阶段完成；待完成；下游去向；原生废物kg；W坐标；无供应商参考；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 称量产生及每次保管转移；读取运营商凭证和实际阶段证据，追溯产生责任及旧Q。 交付前必须执行的推导及核对：按c_waste闭合产生方运营商物理保管平衡；已表征产生保管kg直接路由为W_kr，保留原责任Q；不设R、不供应展开、不推定处理排放；原件W责任份额按c_original而不改物理保管；另购已完成阶段处理服务有自身相容R。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_culture_waste` | `original` | `culture_waste` | 一手记录及归属计算 | 批次ID；组成；危险性；产生方版本义务；历史Q；产生；期初期末；发运；接收；阶段完成；待完成；下游去向；原生废物kg；W坐标；无供应商参考；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 称量产生及每次保管转移；读取运营商凭证和实际阶段证据，追溯产生责任及旧Q。 交付前必须执行的推导及核对：按c_waste闭合产生方运营商物理保管平衡；已表征产生保管kg直接路由为W_kr，保留原责任Q；不设R、不供应展开、不推定处理排放；原件W责任份额按c_original而不改物理保管；另购已完成阶段处理服务有自身相容R。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_ethanol_recovery` | `treatment` | `ethanol_recovery` | 一手记录及归属计算 | 批次组成；供应商运营商；阶段；R_t_kg；已完成进料kg；阶段凭证；待完成；输出去向；原Q；义务起止；全部未来事件；情景实际版本差额；重叠；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 匹配化学危险性与运营商实际技术，称量实际完成阶段进料，区分接收、指定阶段证明和最终去向，保留全部纳入未来事件。 交付前必须执行的推导及核对：仅已完成进料/R_t展开实际阶段向量；待完成和未来量另有情景或缺失向量；在原Q下匹配情景替换或唯一版本差额一次。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 处理完成投入量kg；无量纲供应调用=kg/R_t_kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_culture_deactivation` | `treatment` | `culture_deactivation` | 一手记录及归属计算 | 批次组成；供应商运营商；阶段；R_t_kg；已完成进料kg；阶段凭证；待完成；输出去向；原Q；义务起止；全部未来事件；情景实际版本差额；重叠；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 匹配化学危险性与运营商实际技术，称量实际完成阶段进料，区分接收、指定阶段证明和最终去向，保留全部纳入未来事件。 交付前必须执行的推导及核对：仅已完成进料/R_t展开实际阶段向量；待完成和未来量另有情景或缺失向量；在原Q下匹配情景替换或唯一版本差额一次。 仅新购量按beta分配原生x并对相容供应商R展开一次；原件路线仅入J_v，按c_original从剩余台账提现，当期路线仅入自身义务；最终责任贡献仅按Q归一一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 处理完成投入量kg；无量纲供应调用=kg/R_t_kg | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_dedicated_capacity` | `treatment` | `dedicated_capacity` | 一手记录及归属计算 | 义务ID；签署范围；L0_Item(s)；R_t_Item(s)；V_fixed；T0；原C0_kg；P_L；P_T；L_rem；T_rem；阶段C_rem_kg；自身g_r_kg；全受益方；固定可变重叠；未来预留；退役；source_id；区间起止；ledger_role；route_id/kind；vintage_id/duty_id；transfer_id；beta；全受益方；实际或未来预留；Q_owner；overlap_key；原件历史协议=cp_original_vintage_history | 读取独立采购固定容量义务、范围单独供应清单、自身容量使用及历史记录，不以普通处理发票代替。 交付前必须执行的推导及核对：仅独立原生量、R及固定向量有证据时按a_obligation；闭合历史+实际+未来未记+残余；可变处理事件及完整未来义务仍另计。 保留剩余向量路线仅用一次；未变原生/R等价表达不是额外供应调用；原件路线按c_original及cp_original_vintage_history，当期义务仅除自身Q一次。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；自身以kg容量计的驱动量 | 每批事件及区间结账 | 原件创建历史及完整合同期限和未来义务 | 指定供应商场址配置及责任版本义务 | 每参考流 | 签署或校准记录、供应清单边界、重复审计、历史结转情景轨迹及不确定性 |
| `cp_original_vintage_history` | `original` | original_vintage_beneficiary_withdrawal | 版本化原件台账及实际受益记录 | vintage_id；互斥transfer_id；J_v_B_G_W；P_open_v；J_rem_open；剩余计划版本；D_rem_open；全部实际受益方d_vj；未来d_vf；theta；实际DeltaJ；P_close_v；J_rem_close；剩余内未来F；实现ID；退役残余；物理保管批次链接；自身Q；无当期路线重叠 | 核对指定原件登记、来源路线移交、历史受益记账及有支持的剩余动因计划与实际许可内部失败闲置事件；保留未来预留及不可变保管链接。 | B向量原生坐标；G物种介质kg；W已表征批次阶段kg；经支持动因单位；Item(s) Q | 每次实现及前瞻修订 | 原件建立至全部实际未来受益事件 | 指定原件版本及全体受益登记 | J_rem_open=J_v-P_open_v；theta_vj=d_vj/D_rem_open；DeltaJ_vj=theta_vj J_rem_open；P_close_v=P_open_v+实际DeltaJ_vj之和；J_rem_close=J_rem_open-实际提现之和；未来F_vf=(d_vf/D_rem_open)J_rem_open保留在J_rem_close内未记。要求实际d_vj之和+未来d_vf之和=D_rem_open；对B、每G物种介质及W批次阶段逐坐标应用，保留物理保管，采用cp_original_vintage_history。 | 哈希绑定来源移交、历史入账、实际验收使用、动因支持及守恒期末账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_native` | 每采集行 | 先定ledger_role：purchase→x_kr=x_k beta_kr，一次B_kr=(x_kr/R_k)V_k；stock_carried→c_stock直接C_use/C_loss，不重调；elementary→G_kr=实测物种介质kg×beta_kr直接入账；waste→W_kr=产生保管批次kg×beta_kr直接入账，不推断处理；reference_output→Q/Q=1。原件路线仅入J_v=(B_v,G_v,W_v)，按a_original从剩余提现；当期义务有自身互斥B/G/W。最终责任B/G/W=(实际DeltaJ_vj之和+互斥当期坐标)/Q；排放、废物kg、输出或已释放结转向量均不作供应展开。 | ledger_role；原生来源区间；相容采购R/V；beta；transfer_id；原件历史剩余；实际未来动因；自身Q | 唯一归一向量 |  |
| `c_original` | 每次原件版本受益提现 | J_rem_open=J_v-P_open_v；theta_vj=d_vj/D_rem_open；DeltaJ_vj=theta_vj J_rem_open；P_close_v=P_open_v+实际DeltaJ_vj之和；J_rem_close=J_rem_open-实际提现之和；未来F_vf=(d_vf/D_rem_open)J_rem_open保留在J_rem_close内未记。要求实际d_vj之和+未来d_vf之和=D_rem_open；对B、每G物种介质及W批次阶段逐坐标应用，保留物理保管，采用cp_original_vintage_history。 | cp_original_vintage_history; J_v; P_open_v; J_rem_open; D_rem_open; d_vj; d_vf; own Q | 新增实际DeltaJ、期末历史及未记未来预留 |  |
| `c_energy` | 电力 | E_MJ=3.6(E_kWh_close-E_kWh_open)，先按证据校正电表范围；按原生MJ路由，匹配供应商MJ参考，最终路线仅除Q一次。 | 电表区间、重叠、MJ/R_s、Q | 分配MJ及展开向量 |  |
| `c_history` | 资产及固定义务 | 使用a_assets/a_obligation的剩余原生量和向量公式、自身阶段容量及全体受益方，要求正且相容剩余容量；前瞻修订保留原值和全部历史。 | N0或L0、R、B0/T0、历史P、剩余、容量和阶段动因 | 守恒原生及向量历史 |  |
| `c_stock` | 每材料批次 | 每已识别且无入库均匀子批次，q_open=q_use+q_loss+q_close；M_rem_open=M0-P_M；C_open=B0-P_B。m_use/loss=M_rem_open×q_use/loss/q_open，C_use/loss=C_open×q_use/loss/q_open。新增制造原生量及向量只入一次，m_close/C_close仍未记；另报物理kg，直接用C释放，不再展开物理q或m；非单位R_s仅留原采购及等价审计；新入库分为新原始台账子批次。 | 物理q_open/use/loss/close；M0；P_M；M_rem_open；B0；P_B；C_open；原R_s；均匀性；Q | 库存闭合及一次释放向量 |  |
| `c_waste` | 每废物批次和义务 | 期初库存+产生=发运+期末库存；运营商期初+接收=指定阶段完成+待完成+记录移交；阶段完成不等于最终去向；保留旧Q，匹配情景替换或差额仅记一次，保留每项未来义务事件。 | 批次、组成、保管阶段凭证、事件版本、情景实际、Q | 完成待完成未来保管及负担 |  |
| `c_nonco2` | R134a及其他物种 | 对核实含R134a的保存设备，在同一相容区间记录期初／期末充注、实际补充、带气设备气量转入／转出、回收、其他有证据非空气退出／转化及独立物种空气释放证据。候选差额=期初充注+补充+带气设备转入-期末充注-回收-带气设备转出-其他有证据非空气退出／转化。该差额不自动等于空气排放。仅在完整边界和所有其他去向有证据、物种泄漏记录支持且不确定性已核对时，才允许差额法估算空气释放。否则保留差额为manual_review，不进入r134a，也不假设为零。库存／充注／回收内部转移须配对，库存及回收环节的空气释放与设备内释放须互斥。其他物种须有自身实测／模型依据、物种、介质和不确定性；不得以CO2质量或GWP代原生质量。 | 物种充注泄漏回收 | 具体排放kg |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| `dq_function` | 全部输出 | 用合同、对象版本及验收证据；不相容权利分开，不假设一专利等于一研发项目。 | 签署合同及交付登记 |
| `dq_complete` | 全部实际路线 | 核对来源物理量及全部责任路线，包括失败闲置及未分配；覆盖研发层均须实际试剂、试样及保存清单。 | 仪表、物料清单、实验及保管记录 |
| `dq_temporal` | 完整义务期 | 记录准确原件阶段义务日期、期初历史、未来事件清单及版本化结算；不因仅报当年而消除责任。 | 版本化资产库存原件义务台账 |
| `dq_supplier` | 每次展开 | 固定供应商参考量单位、向量范围及地域时间技术；识别已含电力资产处理及缺失下游清单。 | 供应商清单及重叠矩阵 |
| `dq_gaps` | 未解决身份方法 | UUID未解决留空并逐字段列审查；语法检查不能宣称完整LCA或方法审批；本稿不建立实证范围或因子。 | 身份凭证、前景证据及不确定性评估 |

### 合成非单位闭合检验

以下数字均为合成记账检验，不是实测、默认值、排放因子或推荐寿命。设当期相容群组Q=4 Item(s)，历史废物Q_old=2 Item(s)；向量仅含两个示意环境坐标[MJ, kg水]，原生过程用电MJ与展开环境向量中的MJ不同。

1. 可重复使用工作站：N0=2 Item(s)，R_h=2 Item(s)，每R_h的V_h=[200,20]，得B0=[200,20]。原K0=100资源小时，历史已记40对应P_N=0.8 Item(s)、P_B=[80,8]；有支持的前瞻剩余K_rem=60、N_rem=1.2、B_rem=[120,12]。实际阶段original_vintage:v1使用10→0.2 Item(s)/[20,2]；current_duty:d1使用20→0.4/[40,4]；其他20→0.4/[40,4]；失败闲置5→0.1/[10,1]；退役未用5→0.1/[10,1]。原生合计1.2、向量合计[120,12]，加历史恢复2/[200,20]。原件路线调用0.2/R_h2=0.1，不能当0.2 Item(s)；不重置N0，不借转子历史。

2. 共享用电来源区间：电表差50 kWh→180 MJ仅换算一次；beta分配原件90 MJ、当期54 MJ、其他36 MJ，和180。明确合成供应商R_s=2 MJ、每R_s向量V_s=[2,0.2]，得原件[90,9]、当期[54,5.4]、其他[36,3.6]。原件B_v=[200,20]仅由原件直接活动[90,9]、路由原件用电[90,9]及工作站原件路线[20,2]组成；当期54和工作站40不入B_v。历史原件P_v=[80,8]，余[120,12]；按cp_original_vintage_history，J_rem_open的B=[120,12]、D_rem_open=12及当期d=6给出theta=6/12和DeltaB=(6/12)[120,12]=[60,6]，不能算(6/12)[200,20]；同一期初剩余计划分为当期实现6→[60,6]、内部实现1→[10,1]、失败闲置实现2→[20,2]、未来预留3→[30,3]。新增实际[90,9]使P_v=[170,17]，仍未记[30,3]，和[200,20]；经支持实际动因6+1+2=9加未来3闭合D_rem_open12；期末D_rem=3及B_rem_close=[30,3]，以后实现d=3按届时期初剩余(3/3)[30,3]仅提现一次，消耗预留且不改变历史170。仅这些已闭合路线的当期最终贡献=([60,6]+[54,5.4]+[40,4])/Q=[38.5,3.85]每包；其他、失败、历史及未来不静默归Q。

3. 独立固定溶剂处理预留：L0=2 Item(s)、R_t=2 Item(s)、V_fixed=[100,10]，得T0=[100,10]。原容量100 kg，历史完成40 kg已记P_L=0.8、P_T=[40,4]，余L_rem=1.2、T_rem=[60,6]、C_rem=60 kg。实际旧废物义务10 kg→0.2/[10,1]；当期20→0.4/[20,2]；其他20→0.4/[20,2]；失败闲置5→0.1/[5,0.5]；退役5→0.1/[5,0.5]。原生合计1.2、向量[60,6]，加历史恢复2/[100,10]；原始及全部阶段容量100 kg闭合。当期固定份额[20,2]/Q=[5,0.5]；旧固定[10,1]/Q_old=[5,0.5]。仅固定预留，不是可变处理作业或通用寿命规则。

4. 乙醇库存，直接结转路线且非单位供应商R_s=2 kg、每R_s的V_s=[4,0.4]：原制造当量M0=10 kg仅一次建立B0=(10/2)[4,0.4]=[20,2]。物理期初q_open=10 kg、无入库；历史已记制造P_M=4 kg/P_B=[8,0.8]，余M_rem_open=6 kg/C_open=[12,1.2]。均匀物理耗用6 kg、不可逆未用损失1 kg、期末3 kg，10=6+1+3。f_use=0.6、f_loss=0.1、f_close=0.3；直接结转释放C_use=[7.2,0.72]、C_loss=[1.2,0.12]、C_close=[3.6,0.36]；对应未记制造当量m_use=3.6 kg、m_loss=0.6 kg、m_close=1.8 kg，6=3.6+0.6+1.8。此前制造4 kg+新增4.2 kg+剩余1.8 kg恢复M0=10；此前向量[8,0.8]+新增[8.4,0.84]+剩余[3.6,0.36]=[20,2]。耗用损失期末物理批次的历史制造当量份额分别2.4/0.4/1.2 kg及[4.8,0.48]/[0.8,0.08]/[2.4,0.24]，合计保留P_M4/P_B[8,0.8]，不是新增入账。诊断m_new/R_s=4.2/2=2.1乘V_s虽等于[8.4,0.84]，但不是额外供应调用；仅直接结转释放进入当期d_stock，物理7 kg不得再展开为14 MJ。自身Q=4时，耗用直接[7.2,0.72]/4=[1.8,0.18]加损失[1.2,0.12]/4=[0.3,0.03]，每包[2.1,0.21]；此独立库存义务示例不并入示例2已闭合路线。

5. 旧含水乙醇废液：期初库存10 kg+产生2=发运8+期末4；运营商期初1+接收8=指定精馏完成6+待完成3。完成进料6 kg产生回收馏分4 kg+釜残2 kg，分别需下游去向记录；待完成3及库存4未完成此阶段。Q_old=2的历史义务H0原情景[12,1.2]，实际阶段H0=[15,1.5]替换原值，或差额[3,0.3]仅记一次，按Q_old归一差额为[1.5,0.15]。其与独立证明固定容量另计并排除重叠；约定未来H1保留情景[8,0.8]，H2数量路线未知，故完整义务仍不完整；固定容量示例不能将未来义务归零。

6. 水区间：期初水箱1 kg+取水10=回流排水6+蒸发2+培养物留存2+期末1；记取水10 kg而非循环量。R134a设备：期初充注2 kg+补充0.5=期末2+回收0.3+独立证据支持的排空气损失0.2，且设备转移及其他去向有证据证明不存在。若相反0.2 kg为有证据非空气退出，则空气坐标为零；若去向无法解释，则保留0.2 kg差额，不推定空气坐标。在第一种有独立证据的空气释放情形中，0.2 kg作为当期义务原生G坐标，直接得0.2/Q4=0.05 kg R134a排空气每包，无供应商R或调用。独立原件排放历史检验用G_v=0.2 kg、P_open_G=0.08 kg、G_rem_open=0.12 kg及D_rem_open12：当期6→0.06 kg、内部1→0.01 kg、失败闲置2→0.02 kg、未来3→0.03 kg；新增实际0.09加此前0.08，余未来0.03，守恒0.2；当期原件份额0.06/Q4=0.015 kg。这是独立替代台账情形，不是同一泄漏记两次；物理参考输出Q=4 Item(s)得Q/Q=1 Item(s)，绝不供应展开。物种kg不是CO2或GWP。其他每种组分、燃料、排放、资产及事件仍须实际证据，才可宣称研究完整。

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `v_function` | 参考及范围 | 要求Q>0且完整期权利限定相容；当量、原件受益基准、历史或重要范围缺失均人工审查。 | `un-cpc3-2025`; `wipo-stl-2015` |
| `v_native` | 清单及分配 | 审查每项原生单位、R与无量纲调用、互斥来源→版本义务transfer_id、全体受益方、剩余历史及最终仅除Q一次；拒绝原件及直接设施重复和已耗库存重复制造。 |  |
| `v_duties` | 处理及完整合同 | 区分实际情景待完成，旧废物保留旧Q；指定阶段完成和最终去向分别证明；每未来事件保留，实际替换或差额匹配且一次；固定耐久容量须独立原生L0/R及自身历史容量。 |  |
| `v_atomic` | 双语流及协议 | 每行一个实际原子流，有所属过程协议、来源角色、原生单位及采集法；仅确认UUID使用正式双语名称；补齐缺失物理路线，不能把条件示例当通用。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按每份验收等效包归一的类别前景许可服务清单 |
| downstream_use | secondary_dataset；background_dataset |
| allowed_use | 仅对象版本、权利范围、地域、期限、质量、边界及义务责任匹配且来源审查时使用 |
| excluded_use | 不作每专利、许可费、研发小时、药物剂量或制成品默认足迹，不作方法审批或法律认证 |
| required_metadata | 对象及发明版本；权利行为与应用领域；地域及独占性；许可起止；验收证据和Q当量定义；完整支持开发保存义务及日期；原件版本溯源；分配动因及全体受益方；供应商原生参考与重叠；废物阶段去向及历史Q；实际情景待完成状态；证据缺口 |
| required_quality_disclosure | 身份方法缺口；原件来源及义务历史；实际情景待完成；完整未来义务；排除、不确定性及缺失下游去向 |
| update_trigger | 新版本或权利期限变更；物理技术化学或供应商变更；容量修订；实际事件情景结算；发现缺失来源、历史已记或受益方 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30Jun2025, PDF402–404, group733 and73330. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅完整父叶功能及排除，不提供环境因子、物理配方或分配公式。 |
| `wipo-stl-2015` | official_guidance | WIPO, Successful Technology Licensing, second edition2015, PDF4,7–9,17–19,21–25,30–33 (printed2,5–7,15–17,19–23,28–31). https://www.wipo.int/edocs/pubdocs/en/licensing/903/wipo_pub_903.pdf | 对象权利地域、未完成技术、交付、支持培训更新的历史商业功能背景；不是LCA数据、现行法、寿命、通用清单或方法公式。 |
