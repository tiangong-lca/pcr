---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-physical-properties
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 材料物理性能测试与分析服务

## 1. 范围与适用性

面向各供应方的金属、塑料、纺织物、木材、玻璃、混凝土及其他材料物理性能测试，包括强度、延性、电导率、放射性、拉伸、硬度、冲击、疲劳及高温效应。保留力学、电学、热学及放射性分层和破坏性或非破坏性试样去向。服务可组合分层，但须声明实际合同及可比参考。联合国分类仅定义身份（`un-cpc3-2025`）。

区分化学或生物组成和纯度测试（83441）、完整机械或机电系统性能（83443）、定期道路车辆技术检查（83444）及残余测试或缺陷检查（83449）。不得仅因测量非破坏性或涉及放射性而删除明确包含的材料物理性能。临床测试不适用。客户生产或使用决策及避免失效不属于本服务清单。

下述详细账、协议、守恒公式及合成示例明确为待审候选规则。`ghg-product-2011` 仅支持一般服务参考、边界及分配披露原则；其为 GHG 标准，不是完整的多影响物理测试 PCR。`nist-metal-mechanical-2012` 为仅限块体金属力学性能的历史综述，展示不同测试、几何及温度背景，排除非金属，不能证明当前方法符合性，也不提供本类别实测配方。研究须提供实际非金属、电学、热学及放射性方法证据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-physical-properties |
| classification_refs | CPC 3.0 83442 |
| covered_products | 覆盖全部上述材料分层的合同材料物理性能测试 |
| excluded_products | 组成或纯度、完整集成系统测试、道路车辆技术检查、残余缺陷检查及临床分析 |
| representative_product | 一个符合限定并验收的物理性能服务包；无通用测试组合 |
| production_route | 接收、制备或调节、适用测试分层、质量、报告、有限义务及有证据的废物管理 |
| market_state | 已交付的限定测试服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为声明的试样和性能或方法矩阵交付材料物理性能测量结果 |
| How much | 一个验收服务包，明确试样集范围和合同交付物 |
| How well | 实际方法或版本、调节和几何、校准、不确定度及合同验收证据；无通用合格阈值 |
| How long or cycle | 实际测试时段及有界报告、归档或解释终点；不虚构资产寿命 |
| reference_flow_link | output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 符合合同限定的物理性能测试服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 合同试样集及材料牌号; 被测物理性能及功能分层; 有证据的实际方法及版本; 试样几何、方向及制备; 调节温度、湿度及时长; 适用的加载速率、力、波形、周次及温度曲线; 适用的电学或放射性测量几何及仪器设置; 不确定度、校准及验收准则; 破坏性或非破坏性试样去向及保管; 实验室或现场位置及时段; 原始验收批群 Q 及失败、空闲责任; 有限报告、归档及解释终点; 上游试样制造及资产期初状态; 纳入的供应商边界及未解决路径 |

实际数据包须逐项声明限定信息。数量支持不证明尚未解决的服务流身份。原始验收 Q 为有限正值，代表可比参考服务包；测试运行、试样质量和仪器小时为独立驱动量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| measure_reference | output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考输出恰为1 Item(s)；以 cp_output 采集原始 Q 及限定信息；不得从机器推断服务质量。 |
| measure_energy | prepare_electricity, mechanical_electricity, electrical_electricity, thermal_electricity, radiometric_electricity, report_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 能量投入保持 MJ：kWh*3.6；W*h/1000 先得 kWh，再乘3.6。能量不是服务数量。 |
| measure_mass | steel_coupon, pmma_coupon, cotton_specimen, pine_specimen, glass_specimen, concrete_specimen, sic_paper, ethanol, distilled_water, argon, liquid_nitrogen, steel_coupon_waste, pmma_coupon_waste, cotton_specimen_waste, pine_specimen_waste, glass_specimen_waste, concrete_specimen_waste, ethanol_waste, steel_sort_shear, ethanol_air | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按实际材料或牌号进行校准净称重；体积换算须有声明条件下实测密度。总混合物、组分及废物量分开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 披露客户试样保管、购入库存或资产原始制造状态、期初负担及容量 |
| starting_condition_role | 明确的服务前景边界及上游账期初状态，不代表无负担 |
| product_classification_scope | CPC 3.0 83442 |
| recursive_input_rule | 同类别分包测试作为独立限定投入并匹配供应商参考；排除重叠内部资源，禁止将本服务输出递归展开自身 |
| upstream_dataset_requirement | 兼容的实际供应方、参考 S、属性和单位、地域和时段、纳入及排除；未支持身份留空 |
| disclosure | 完整纳入或排除边界、原始负担、待履行或待结算义务、路径及身份缺口；不自动宣称全寿命覆盖或批准 |

- `b_scope`: 包括实际接收、制备、调节、适用的力学、电学、高温和放射性作业、校准、质量复核及重复测试、报告和有限义务，以及其归属上游投入和有证据的废物处理。各路径取决于合同；类别本身不产生通用设备、材料质量、配方、时长或标准符合性。

- `b_identity`: 放射性测量不自动意味着放射源消耗、试样活化、放射性核素释放或电离辐射交换。如实际存在封装参考组件，记录其保管及资产使用；只有有证据时才增加独立的实际同位素、物种及区室卡。材料性能测量可以是非破坏性的；残余缺陷检查及焊缝射线检查与本类明确包含的物理性能仍须区分。

- `b_complete`: 清单卡是具体候选路径，不构成类别边界。实际存在时增加具体材料、试样牌号、液压油、切割介质、冷却或制冷剂、气体、运输或现场差旅、购热、云和网络、包装、校准服务、排放及处理卡，并配置过程自有协议。缺卡或未解决身份是缺口，不是零。无默认排放因子、寿命、处置、回收产率或信用。

- `b_custody`: 区分非废物试样保管与新指定废物量。对每个实际废物种类或牌号及原始 Q，场内期末 = 场内期初 + 新产生 - 发出；在途期末 = 在途期初 + 发出 - 接收；处理商待处理期末 = 处理商期初 + 接收 - 已完成处理。实际退回、转移和损失另记，包含成对记录及已知去向。接收不等于完成。既有贮存废物保留原始产生 Q；不再次产生期初库存，也不再发出已经接收的废物。实际处理是单独的可展开路径投入。

- `b_duties`: 归档、解释、复测及处理后续为有限的非交换事件义务，绑定原始合同和批群 Q、明确执行过程、实际资源行、责任终点、情景或实际版本及结算键。内部工作使用实际电力、仪器或计算机使用和具体其他物料；购买支持次数不能替代内部工作。待履行或待结算义务及情景单列；匹配估计替换一次或入账一次版本差额。合同完成不产生通用的耐用品全寿命废物义务，也不向无限未来服务转移责任。

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare | 试样接收、制备和调节 | required | 实际试样制备和调节 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| mechanical | 力学性能测试 | conditional | 合同约定的强度、延性、拉伸、硬度、冲击和疲劳测试 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| electrical | 电学性能测试 | conditional | 实际电导率测量 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| thermal | 高温性能测试 | conditional | 实际高温暴露或耦合试验 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| radiometric | 放射性测量 | conditional | 实际材料放射性测量 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| report | 质量复核、报告及有限后续工作 | required | 验收报告及实际有界归档或解释义务 | 前景服务阶段 | 原始批群 Q 个限定服务包 |
| waste | 废物保管和有证据的处理 | conditional | 仅实际新指定为废物的物料及有证据的处理 | 前景服务阶段 | 原始批群 Q 个限定服务包 |

### 过程：试样接收、制备和调节 (`prepare`)

#### 输入

##### 产品流

###### 交流电 (`prepare_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_prepare_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_prepare_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_prepare_electricity)
  - 上限：max(H_prepare_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 prepare_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 金相试样切割锯 (`saw`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：金相试样切割锯
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_saw`
- 来源：`ghg-product-2011`

###### 碳钢测试试片 (`steel_coupon`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_steel_coupon；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：碳钢测试试片
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_steel_coupon`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_coupon)
  - 上限：max(H_steel_coupon)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_coupon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚甲基丙烯酸甲酯测试试片 (`pmma_coupon`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_pmma_coupon；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：聚甲基丙烯酸甲酯测试试片
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pmma_coupon`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pmma_coupon)
  - 上限：max(H_pmma_coupon)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pmma_coupon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 棉织物测试试样 (`cotton_specimen`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_cotton_specimen；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：棉织物测试试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_cotton_specimen`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cotton_specimen)
  - 上限：max(H_cotton_specimen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cotton_specimen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 松木测试试样 (`pine_specimen`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_pine_specimen；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：松木测试试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pine_specimen`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pine_specimen)
  - 上限：max(H_pine_specimen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pine_specimen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钠钙玻璃测试试样 (`glass_specimen`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_glass_specimen；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：钠钙玻璃测试试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_glass_specimen`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_glass_specimen)
  - 上限：max(H_glass_specimen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 glass_specimen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 混凝土测试试样 (`concrete_specimen`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_concrete_specimen；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅在为本服务专门购入且上游制造量仍可展开时纳入；客户试样按单独保管账记录，并声明期初负担。破坏试样不自动产生替代制造。

- 选定流：混凝土测试试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_concrete_specimen`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_concrete_specimen)
  - 上限：max(H_concrete_specimen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 concrete_specimen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳化硅砂纸 (`sic_paper`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_sic_paper；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

有条件纳入实际制备或热学物料；无通用配方。包括可展开的已使用量及不可逆损失的未使用库存，不重复已结算或结转制造。

- 选定流：碳化硅砂纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_sic_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sic_paper)
  - 上限：max(H_sic_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sic_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 乙醇清洗溶剂 (`ethanol`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_ethanol；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

有条件纳入实际制备或热学物料；无通用配方。包括可展开的已使用量及不可逆损失的未使用库存，不重复已结算或结转制造。

- 选定流：乙醇清洗溶剂
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_ethanol`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol)
  - 上限：max(H_ethanol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 蒸馏水 (`distilled_water`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_distilled_water；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

有条件纳入实际制备或热学物料；无通用配方。包括可展开的已使用量及不可逆损失的未使用库存，不重复已结算或结转制造。

- 选定流：蒸馏水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_distilled_water`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_distilled_water)
  - 上限：max(H_distilled_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 distilled_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 乙醇排入空气 (`ethanol_air`)

身份限定：该绑定为向未细分空气环境的排放，不是长期排放、室内空气、城市近地空气、高架源或平流层的专用流。保留实际地点、高度、时点及化学物种测量；实际研究需要更具体环境隔室时须重新匹配，不能沿用此一般绑定。

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_ethanol_air；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅记录实际排向声明空气区室的乙醇；不调用供应商。未知损失保持未解决，不能自动作为排放。

- 选定流：乙醇 `08a91e70-3ddc-11dd-9349-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_ethanol_air`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol_air)
  - 上限：max(H_ethanol_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：力学性能测试 (`mechanical`)

#### 输入

##### 产品流

###### 交流电 (`mechanical_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_mechanical_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_mechanical_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mechanical_electricity)
  - 上限：max(H_mechanical_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 mechanical_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 带指定夹具和引伸计的万能材料试验机 (`load_frame`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：带指定夹具和引伸计的万能材料试验机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_load_frame`
- 来源：`nist-metal-mechanical-2012`

###### 指定配置的压痕硬度计 (`hardness_tester`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：指定配置的压痕硬度计
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_hardness_tester`
- 来源：`nist-metal-mechanical-2012`

###### 摆锤冲击试验机 (`impact_tester`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：摆锤冲击试验机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_impact_tester`
- 来源：`nist-metal-mechanical-2012`

###### 电液伺服疲劳试验机 (`fatigue_rig`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：电液伺服疲劳试验机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fatigue_rig`
- 来源：`nist-metal-mechanical-2012`

#### 输出

### 过程：电学性能测试 (`electrical`)

#### 输入

##### 产品流

###### 交流电 (`electrical_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_electrical_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_electrical_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electrical_electricity)
  - 上限：max(H_electrical_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electrical_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 四端电阻测量仪 (`conductivity_meter`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：四端电阻测量仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_conductivity_meter`
- 来源：`ghg-product-2011`

#### 输出

### 过程：高温性能测试 (`thermal`)

#### 输入

##### 产品流

###### 交流电 (`thermal_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_thermal_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_thermal_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_thermal_electricity)
  - 上限：max(H_thermal_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 thermal_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电高温试验炉 (`furnace`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：电高温试验炉
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_furnace`
- 来源：`ghg-product-2011`

###### 氩气 (`argon`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_argon；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

有条件纳入实际制备或热学物料；无通用配方。包括可展开的已使用量及不可逆损失的未使用库存，不重复已结算或结转制造。

- 选定流：氩气
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_argon`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_argon)
  - 上限：max(H_argon)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 argon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液氮 (`liquid_nitrogen`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_liquid_nitrogen；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

有条件纳入实际制备或热学物料；无通用配方。包括可展开的已使用量及不可逆损失的未使用库存，不重复已结算或结转制造。

- 选定流：液氮
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_liquid_nitrogen`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_liquid_nitrogen)
  - 上限：max(H_liquid_nitrogen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 liquid_nitrogen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

### 过程：放射性测量 (`radiometric`)

#### 输入

##### 产品流

###### 交流电 (`radiometric_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_radiometric_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_radiometric_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_radiometric_electricity)
  - 上限：max(H_radiometric_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 radiometric_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 带屏蔽的伽马能谱仪 (`gamma_spectrometer`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：带屏蔽的伽马能谱仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_gamma_spectrometer`
- 来源：`ghg-product-2011`

###### 封装铯137校准参考组件 (`cs137_reference`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：封装铯137校准参考组件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_cs137_reference`
- 来源：`ghg-product-2011`

#### 输出

### 过程：质量复核、报告及有限后续工作 (`report`)

#### 输入

##### 产品流

###### 交流电 (`report_electricity`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_report_electricity；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

计量本过程实际回路，包括启动、校准、失败试验及归属待机；核对共享供电，避免重复总量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_report_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_report_electricity)
  - 上限：max(H_report_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 report_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含显示器的台式计算机 (`desktop`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：本过程按 asset_native 得 D；结转 D_V 单独入账且不调用供应商；仅除原始 Q 一次

有条件纳入指定配置设备；仅记录尚可展开的原生制造份额。已入账或结转制造负担的实物移动不调用供应商；记录容量及原始历史。

- 选定流：含显示器的台式计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_desktop`
- 来源：`ghg-product-2011`

#### 输出

##### 产品流

###### 符合合同限定的物理性能测试服务 (`output`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：1 Item(s)；固定参考输出，禁止供应商展开

一个验收服务参考单位，包括声明的试样集、测试性能及有限合同义务。单个试样或单次拉伸不定义整个类别。

- 选定流：符合合同限定的物理性能测试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_output`
- 来源：`un-cpc3-2025`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：废物保管和有证据的处理 (`waste`)

#### 输入

##### 产品流

###### 未污染碳钢测试废物干式分选及冷剪切服务 (`steel_sort_shear`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：由 treatment_actual 及 cp_steel_sort_shear 得实测已完成投入；仅除原始产生 Q 一次

仅在处理商证据确认干式分选和冷剪切时适用，不含熔炼、运输、其他材料及受污染或放射性废物。兼容供应商 S 为已完成处理的钢投入，不是仅接收量。无假定产率或避免钢材信用。

- 选定流：未污染碳钢测试废物干式分选及冷剪切服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_steel_sort_shear`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_sort_shear)
  - 上限：max(H_steel_sort_shear)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_sort_shear
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 碳钢测试试片新指定废物 (`steel_coupon_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_steel_coupon_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：碳钢测试试片新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_steel_coupon_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_coupon_waste)
  - 上限：max(H_steel_coupon_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_coupon_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚甲基丙烯酸甲酯测试试片新指定废物 (`pmma_coupon_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_pmma_coupon_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：聚甲基丙烯酸甲酯测试试片新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pmma_coupon_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pmma_coupon_waste)
  - 上限：max(H_pmma_coupon_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pmma_coupon_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 棉织物测试试样新指定废物 (`cotton_specimen_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_cotton_specimen_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：棉织物测试试样新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_cotton_specimen_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cotton_specimen_waste)
  - 上限：max(H_cotton_specimen_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cotton_specimen_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 松木测试试样新指定废物 (`pine_specimen_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_pine_specimen_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：松木测试试样新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pine_specimen_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pine_specimen_waste)
  - 上限：max(H_pine_specimen_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pine_specimen_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钠钙玻璃测试试样新指定废物 (`glass_specimen_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_glass_specimen_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：钠钙玻璃测试试样新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_glass_specimen_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_glass_specimen_waste)
  - 上限：max(H_glass_specimen_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 glass_specimen_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 混凝土测试试样新指定废物 (`concrete_specimen_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_concrete_specimen_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

仅计量新指定为废物的物料；保留或归还的非废物试样属于保管，不是废物产生。保留原始产生者及 Q。

- 选定流：混凝土测试试样新指定废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_concrete_specimen_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_concrete_specimen_waste)
  - 上限：max(H_concrete_specimen_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 concrete_specimen_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废含水乙醇清洗液 (`ethanol_waste`)

归一化适用限定：每参考流；实际原始批群 Q

强制数量确定规则：实际量来自 cp_ethanol_waste；应用 cohort_once，原生库存投入包含可展开的不可逆未使用损失；废物或基本流输出不调用供应商

记录总混合废液质量及实测乙醇比例和污染物身份；乙醇组分质量不能替代总废物质量。

- 选定流：废含水乙醇清洗液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`; 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：按本流卡强制数量确定规则确定的实际归属数量，按每个声明的参考流报告。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每个声明的参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_ethanol_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol_waste)
  - 上限：max(H_ethanol_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

- `a_pools`: 优先细分实际过程记录。任何正共享池使用覆盖所有受益者的有限非负因果驱动量，包括失败、返工及归属待机或空闲；分母必须有限正值。已知零在域检查后跳过除法；未知不是零。无法细分时说明分配、单位及敏感性。失败或零输出中间账户必须归至实际负责的验收输出批群，否则保留明确缺口，不作为最终零输出汇。GHG 指南支持一般层级及披露，不代表这些精确候选算法。

- `a_asset`: 对资产每个原始阶段，仍可展开的原生制造剩余量 R 与已展开的带符号向量 V 为互斥账户；已结算历史单列。每个分支前验证 N0、R、C、d 有限非负，0<=R<=N0、0<=d<=C，且原始阶段历史可核对；V 各分量必须为单位明确的有限带符号量。有效 d=0 时无需除法，保留 R、V、C 及历史，即使 C=0 且仍有负担。正 d 要求 C>0。原生分支 D=R*d/C，R_next=R-D；结转分支 D_V=V*d/C，V_next=V-D_V；均 C_next=C-d。已知零负担或向量在验证后跳过除法，但有效正使用仍减少 C。不得混用账户或从后续阶段复制 R。有证据的前瞻容量修订只改 C，守恒 N0、已结算历史、R 及 V 每个分量。禁止超容量正使用；C=0 且有剩余负担时，正使用前须有证据修订或负责地结算退役残余。退役将剩余 R 或 V 归给原始负责批群，不得删除。

- `a_stock`: 实物库存与制造账分开。按实际测量去向和内部成对转移核对期初 + 新接收 + 回收退入 = 已使用 + 对外归还 + 不可逆未使用损失 + 期末。每个批次份额互斥为制造已结算、原生尚可展开、或已展开结转向量。原生上游份额覆盖可展开的已使用量和不可逆未使用损失；已结算实物移动不作新供应商调用，结转份额只直接入账兼容向量一次，不再制造。回收物料不获得新原生制造。整件耗材组件须匹配整件产品基准并承担残余责任；组分损失本身不能证明整件产品份额。总混合物与组分平衡分开；未知损失去向不是空气。

- `a_once`: 先将原生量分配至负责批群。仅尚未展开且可用的上游产品或服务输入可按 q_native/S 展开，供应商参考 S 必须有限正值，属性和单位一致且边界兼容。加入直接基本流与结转批群向量后，仅除以有限正值的原始验收 Q 一次。供应商 S 与结转 V 不同。直接排放、废物产生输出、非交换义务、保管移动和固定参考输出均不调用供应商；实际已完成处理是独立路径投入。每参考量算式是等价展示，不是第二次归一化。测试结果不自动产生避免影响信用或客户产品改进；此类主张须单独论证反事实研究。

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

原始采集记录保留各原始批次的未归一总量。协议的汇总规则列声明最终报告基准；采集方法中的强制汇总计算及各数量、分配、库存、资产和事件规则仍全部适用。先分配批次原生数量，仅展开符合条件的供应商投入，加入直接及结转向量，再按该原始批次的有限正Q归一一次。每参考流显示值是同一归一化的报告形式，不能再次除以Q，也不能把采集批次总量当作每参考流数量。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prepare_electricity | prepare | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_mechanical_electricity | mechanical | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_electrical_electricity | electrical | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_thermal_electricity | thermal | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_radiometric_electricity | radiometric | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_report_electricity | report | 交流电 | 前景日志 | 电表序列号; 期初 kWh; 期末 kWh; 区间; 回路; 待机; 失败运行; 批群驱动量; Q; 供应商 S | 使用校准回路电表或分表读数；若记录功率，积分 W*h/1000 得 kWh，再乘 3.6 得 MJ；核对结算电表及互不重叠回路。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | MJ | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_saw | prepare | 金相试样切割锯 | 前景日志 | 切割次数; 刀片配置; 冷却或干式路径; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_load_frame | mechanical | 带指定夹具和引伸计的万能材料试验机 | 前景日志 | 载荷范围; 夹具; 引伸计; 试样几何; 力和时间历程; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_hardness_tester | mechanical | 指定配置的压痕硬度计 | 前景日志 | 压头身份; 力; 保持时间; 压痕测量; 标尺; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_impact_tester | mechanical | 摆锤冲击试验机 | 前景日志 | 缺口几何; 支承几何; 冲击能; 温度; 碎片; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_fatigue_rig | mechanical | 电液伺服疲劳试验机 | 前景日志 | 波形; 频率; 载荷或应变限值; 周次; 运行时长; 未断试验终点; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_conductivity_meter | electrical | 四端电阻测量仪 | 前景日志 | 探针间距; 试样截面; 电流; 电势; 温度; 校准; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_furnace | thermal | 电高温试验炉 | 前景日志 | 温度曲线; 升温; 保温; 气氛; 装载; 冷却; 试样去向; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_gamma_spectrometer | radiometric | 带屏蔽的伽马能谱仪 | 前景日志 | 探测器; 几何; 计数时间; 本底; 效率; 活度基准; 不确定度; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_cs137_reference | radiometric | 封装铯137校准参考组件 | 前景日志 | 密封组件标识; 证书活度日期; 衰变校正; 保管; 泄漏检查状态; 归还; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_desktop | report | 含显示器的台式计算机 | 前景日志 | 处理器; 内存; 存储容量; 显示器; 包含组件; 活跃小时; 原始阶段 N0; 已结算历史; 剩余原生量 R 或带符号向量 V; 剩余容量 C; 实际使用 d; 修订; 退役责任 | 读取供应商物料清单、配置及固定资产账；从仪器日志记录本过程实际任务，核对全部历史分摊、失败和空闲使用以及原始受益批群。不假定寿命或单机质量。 强制汇总计算说明：本过程原生 D 归属原始批群；结转 D_V 单独入账；仅除原始 Q 一次 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_steel_coupon | prepare | 碳钢测试试片 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_pmma_coupon | prepare | 聚甲基丙烯酸甲酯测试试片 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_cotton_specimen | prepare | 棉织物测试试样 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_pine_specimen | prepare | 松木测试试样 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_glass_specimen | prepare | 钠钙玻璃测试试样 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_concrete_specimen | prepare | 混凝土测试试样 | 前景日志 | 试样标识; 材料牌号; 供应批号; 接收净质量; 切片; 客户或供应商所有权; 期初库存; 已使用; 未使用丢弃; 已归还; 期末库存; 制造状态; 批群 Q | 使用校准天平按明确牌号和批次在制备前后称量；核对保留或归还试片、切屑及实测损失。实物库存与原生、结转及已结算制造份额分开。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_sic_paper | prepare | 碳化硅砂纸 | 前景日志 | 砂纸身份; 磨料和背基组成; 期初; 领用; 退回; 未使用损失; 丢弃整张质量 | 按批次测量整张领用、退回和丢弃质量；不以磨料损失推断整件产品制造量。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_ethanol | prepare | 乙醇清洗溶剂 | 前景日志 | 等级; 纯度; 溶液总质量; 乙醇比例; 期初; 新料领用; 回收转移; 未使用损失; 蒸发; 废液; 未知去向 | 称量明确溶剂混合物；使用实测比例分别核对总混合物与乙醇组分平衡；区分成对回收转移和实际大气测量。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_distilled_water | prepare | 蒸馏水 | 前景日志 | 水等级; 供应批次; 校准水表期初; 期末; 清洗; 残留水; 排出; Q | 使用校准水表或批次重量法；体积转 kg 时记录实测密度；保留供水等级。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_argon | thermal | 氩气 | 前景日志 | 气瓶序列号; 气体纯度; 期初; 新供应; 退回; 吹扫流量; 时长; 残留; 排气; 未知损失 | 使用校准气瓶称重或校准气体流量积分，并记录实际温压换算；无默认吹扫速率。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_liquid_nitrogen | thermal | 液氮 | 前景日志 | 杜瓦瓶序列号; 接收质量; 期初; 冷却使用; 未使用蒸发损失; 期末; 氮去向 | 按归属作业前后称量杜瓦瓶皮重与总重；上游量包含可展开的已使用量和不可逆损失的未使用库存；去向不自动认定为空气。 强制汇总计算说明：原生可展开量归批群；结转向量单列；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_output | report | 符合合同限定的物理性能测试服务 | 前景日志 | 合同标识; 试样集; 性能和方法矩阵; 交付物; 实际质量; 验收; Q; 归档终点; 后续义务版本 | 读取签署范围、原始验收账和实际报告；仅计数限定信息一致的可比已完成参考服务。后续版本保留原始批群 Q。 | Item(s) | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 记录原始有限正值验收 Q；每参考输出1 Item(s) | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_steel_coupon_waste | waste | 碳钢测试试片新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_pmma_coupon_waste | waste | 聚甲基丙烯酸甲酯测试试片新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_cotton_specimen_waste | waste | 棉织物测试试样新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_pine_specimen_waste | waste | 松木测试试样新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_glass_specimen_waste | waste | 钠钙玻璃测试试样新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_concrete_specimen_waste | waste | 混凝土测试试样新指定废物 | 前景日志 | 材料或牌号; 试样标识; 指定废物日期; 新产生量; 场内期初; 发出; 在途期初; 接收; 处理商期初; 完成; 退回; 各区室期末; 原始 Q | 分开称量化学身份明确的新废物；按原始批群核对三个保管区室及完成证据，包含期初旧废物且不再次产生旧废物。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_ethanol_waste | waste | 废含水乙醇清洗液 | 前景日志 | 容器皮重; 总质量; 乙醇比例; 污染物; 新产生量; 三个保管区室期初; 发出; 接收; 完成; 原始 Q | 称量密闭标识废液容器并按实际方法采集组分；分别核对溶剂组分平衡及保管区室；未知下游处理保持为缺口。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_steel_sort_shear | waste | 未污染碳钢测试废物干式分选及冷剪切服务 | 前景日志 | 处理商; 技术; 已完成钢投入; 完成日期; 原始产生者 Q; 分选输出; 细屑; 待处理量; 供应商 S; 实际与情景匹配键 | 读取完成证明及地磅或处理质量平衡；按批群核对适用碳钢。下游熔炼及细屑去向在有证据前保留为未解决，不设默认路径。 强制汇总计算说明：已完成兼容投入归原始产生批群；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_ethanol_air | prepare | 乙醇排入空气 | 前景日志 | 乙醇物种; 空气区室; 实测浓度; 采样气体体积; 回收; 液体残余; 期初; 期末; 不确定度; 原始 Q | 使用经验证的物种特异空气测量，或带实测混合比例、单独论证的区室模型；核对溶剂平衡并披露未知物理去向。 强制汇总计算说明：实际产生或排放量归原始批群；不展开供应商；仅除原始 Q 一次 | kg | 每次实际事件或区间 | 合同及有界义务时段，包含期初历史 | 实际实验室或现场及执行过程 | 每个声明的参考流 | 可追溯原始记录; 校准测量; 身份或配置; 已核对账目; 不确定度; 签署合同及供应商边界 |
| cp_duties | report | 有限内部义务登记 | 非交换事件记录 | 原始合同; 原始 Q; 事件标识; 有限终点 T; 实际执行过程; 资源行标识; 电表区间; 资产阶段 N0/R/V/C/d; 实际或情景版本; 匹配键; 待结算资源; 最终结算 | 读取合同和事件工时日志，关联实际 report_electricity 及 desktop 协议和所有其他实际资源；按原始 Q 核对有限待结算与实际替换 | 事件; 原生资源单位 | 每个义务事件或版本 | 原始合同至有限终点 | 实际内部执行过程 | 无交换量；原始批群资源或向量结算一次 | 签署义务及事件日志; 关联资源电表及历史; 版本闭合 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_once | 所有清单行 | 先将原生量分配至负责批群。仅尚未展开且可用的上游产品或服务输入可按 q_native/S 展开，供应商参考 S 必须有限正值，属性和单位一致且边界兼容。加入直接基本流与结转批群向量后，仅除以有限正值的原始验收 Q 一次。供应商 S 与结转 V 不同。直接排放、废物产生输出、非交换义务、保管移动和固定参考输出均不调用供应商；实际已完成处理是独立路径投入。每参考量算式是等价展示，不是第二次归一化。测试结果不自动产生避免影响信用或客户产品改进；此类主张须单独论证反事实研究。 | 批群原生量; 兼容供应商 S; 供应商向量; 直接基本流向量; 结转 V; 原始 Q | 每个限定参考的一次归一化向量 | ghg-product-2011 |
| asset_native | saw, load_frame, hardness_tester, impact_tester, fatigue_rig, conductivity_meter, furnace, gamma_spectrometer, cs137_reference, desktop | 对资产每个原始阶段，仍可展开的原生制造剩余量 R 与已展开的带符号向量 V 为互斥账户；已结算历史单列。每个分支前验证 N0、R、C、d 有限非负，0<=R<=N0、0<=d<=C，且原始阶段历史可核对；V 各分量必须为单位明确的有限带符号量。有效 d=0 时无需除法，保留 R、V、C 及历史，即使 C=0 且仍有负担。正 d 要求 C>0。原生分支 D=R*d/C，R_next=R-D；结转分支 D_V=V*d/C，V_next=V-D_V；均 C_next=C-d。已知零负担或向量在验证后跳过除法，但有效正使用仍减少 C。不得混用账户或从后续阶段复制 R。有证据的前瞻容量修订只改 C，守恒 N0、已结算历史、R 及 V 每个分量。禁止超容量正使用；C=0 且有剩余负担时，正使用前须有证据修订或负责地结算退役残余。退役将剩余 R 或 V 归给原始负责批群，不得删除。 | N0; 原始已结算历史; R 或 V; C; d; 前瞻修订; 原始受益者 | D 或 D_V; 守恒剩余状态 | ghg-product-2011 |
| stock_native | steel_coupon, pmma_coupon, cotton_specimen, pine_specimen, glass_specimen, concrete_specimen, sic_paper, ethanol, distilled_water, argon, liquid_nitrogen | 实物库存与制造账分开。按实际测量去向和内部成对转移核对期初 + 新接收 + 回收退入 = 已使用 + 对外归还 + 不可逆未使用损失 + 期末。每个批次份额互斥为制造已结算、原生尚可展开、或已展开结转向量。原生上游份额覆盖可展开的已使用量和不可逆未使用损失；已结算实物移动不作新供应商调用，结转份额只直接入账兼容向量一次，不再制造。回收物料不获得新原生制造。整件耗材组件须匹配整件产品基准并承担残余责任；组分损失本身不能证明整件产品份额。总混合物与组分平衡分开；未知损失去向不是空气。 | 期初库存; 新接收; 回收退入; 已使用; 对外归还; 未使用损失; 期末; 原生或结转或已结算份额; 实测组分比例 | 可展开原生已使用量及不可逆未使用损失和单独结转向量 | ghg-product-2011 |
| energy_units | prepare_electricity, mechanical_electricity, electrical_electricity, thermal_electricity, radiometric_electricity, report_electricity | MJ=3.6*kWh；kWh=积分(W*小时)/1000；在展开前保留互不重叠电表区间及池分配 | 期初 kWh; 期末 kWh; 校准 W; 实际小时; 共享因果驱动量 | 原生归属 MJ | ghg-product-2011 |
| waste_custody | steel_coupon_waste, pmma_coupon_waste, cotton_specimen_waste, pine_specimen_waste, glass_specimen_waste, concrete_specimen_waste, ethanol_waste | 区分非废物试样保管与新指定废物量。对每个实际废物种类或牌号及原始 Q，场内期末 = 场内期初 + 新产生 - 发出；在途期末 = 在途期初 + 发出 - 接收；处理商待处理期末 = 处理商期初 + 接收 - 已完成处理。实际退回、转移和损失另记，包含成对记录及已知去向。接收不等于完成。既有贮存废物保留原始产生 Q；不再次产生期初库存，也不再发出已经接收的废物。实际处理是单独的可展开路径投入。 | 场内期初; 新产生; 发出; 在途期初; 接收; 处理商期初; 完成; 其他实际转移; 原始 Q | 三个独立实物期末区室 | ghg-product-2011 |
| treatment_actual | steel_sort_shear | 仅使用有证据的已完成兼容碳钢投入；供应商展开仅除匹配的已完成投入 S 一次，报告仅除原始 Q 一次。待结算或情景单列并替换匹配版本一次；实际历史废物保留原始产生 Q。 | 已完成钢投入; 兼容已完成投入 S; 处理商技术; 原始产生 Q; 匹配情景版本 | 实际处理向量及单列待结算情景 | ghg-product-2011 |
| duty_settlement | report_electricity, desktop | 归档、解释、复测及处理后续为有限的非交换事件义务，绑定原始合同和批群 Q、明确执行过程、实际资源行、责任终点、情景或实际版本及结算键。内部工作使用实际电力、仪器或计算机使用和具体其他物料；购买支持次数不能替代内部工作。待履行或待结算义务及情景单列；匹配估计替换一次或入账一次版本差额。合同完成不产生通用的耐用品全寿命废物义务，也不向无限未来服务转移责任。 | cp_duties; 原始 Q; 执行资源行; 实际原生量; 兼容 S; 结转向量; 待结算或情景匹配键; 有限 T | 一次性实际义务向量及有限剩余范围 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_method | output | 实际试样、性能、方法或版本、几何或调节、质量和验收必须匹配参考；跨材料适用性须证明，不从金属综述推断 | 签署合同、测试记录、实际方法原件及校准或不确定度文件 |
| dq_history | 所有清单行 | 核对原始历史、每个有限操作数以及实际供应商边界和单位；空 UUID 保持未支持 | 库存、资产或事件账、原始负担凭证、完整身份对象及兼容供应商 |
| dq_fates | 所有清单行 | 区分实测空气、非空气、未知、新废物及三个保管区室；放射性测量不默认消耗放射源或产生排放 | 物种特异测量、试样保管及处理商完成记录 |

### 合成账目示例

合成示例仅用于算术检验，不是实测清单或默认值。U_a 和 U_b 明确为抽象环境分量单位，有限且带符号，不代表已知物种或区室；实际数据集必须明确这些信息。

例 A：验收批群 Q=4 个可比服务包。共享力学用电为60 MJ；有限驱动量 A=6、B=3、失败或返工=2、空闲=1。池分母12 得 A30、B15、失败10、空闲5 MJ。已记录责任将失败6及空闲3 归 A，失败4及空闲2 归 B，故最终 A39、B21 MJ，总计60。A 使用兼容电力供应商 S=5 MJ，向量为(10 U_a,-5 U_b)：39/5=7.8 次调用得(78,-39)。仅除 Q=4 一次后每参考向量为(19.5,-9.75)。零输出账户不保留失败或空闲残余。

例 B 原生资产阶段：N0=2 Item(s)，原生已结算历史0.5，R=1.5，C=30 h，d=6 h，均有效。D=0.3 Item(s)，R_next=1.2，C_next=24 h，已结算历史0.8。匹配制造供应商 S=2 Item(s)，向量(80,-8)，得0.15 次调用及(12,-1.2)；Q=4 得(3,-0.3)。替代结转阶段原始 N0 同为2，但全部2 已展开；可展开原生 R=0，已分配向量历史(20,-2)，剩余 V=(60,-6)，C=30 h。d=6 得 D_V=(12,-1.2)、V_next=(48,-4.8)、C_next=24，供应商调用为零。不得复制替代原生账户的 R。随后有证据的仅 C 修订24→12 保留 R=0、V=(48,-4.8)、历史(32,-3.2)；再 d=3 得(12,-1.2)、C_next9、V_next(36,-3.6)、历史(44,-4.4)。退役将残余(36,-3.6) 归原始受益者，以 Q=4 得(9,-0.9)，总历史闭合(80,-8)。有效 d=0、C=0、V=(3,-1) 时无需除法且保留全部；C=0 的正 d 被阻断。已知零 V=(0,0)、C=2、d=1 时 C_next1 且向量为零；负或非有限无效状态在任何跳过分支前即被阻断。

例 C 乙醇库存采用兼容的纯乙醇质量基准：期初10 kg 包含4 kg 历史上实物尚未使用、制造已结算的库存，3 kg 结转 V=(6,-3)，3 kg 原生尚可展开；无新接收或回收。各份额领出后已使用(1,1,1) kg、不可逆未使用损失(1,0.5,0.5)、期末(2,1.5,1.5)，故10=3+2+5。已结算2 kg 移动不调用供应商；结转按 V 的1.5/3 入账(3,-1.5)，剩余(3,-1.5)；原生可展开1.5 kg 使用 S=5 kg、向量(20,-5) 的供应商，0.3 次调用得(6,-1.5)。新入账批群制造向量合计(9,-3)，每 Q=4 为(2.25,-0.75)，不重复展开已结算份额。3 kg 已使用量的去向证据为1 kg 乙醇排入空气、1.5 kg 乙醇进入废液、0.5 kg 未知；2 kg 未使用损失为0.5 kg 实测空气、1 kg 废液、0.5 kg 未知。因此实际空气1.5 kg、废液乙醇组分2.5 kg、未知1 kg；5=1.5+2.5+1。另计量的蒸馏水投入1.5 kg 进入该废液；兼容供应商 S=3 kg、向量(6,-3)，得0.5 次调用及(3,-1.5)，因此包含水的原生或结转上游合计(12,-4.5)，每 Q=4 为(3,-1.125)。总去向平衡为乙醇5+水1.5=空气1.5+废液4+未知1=6.5 kg。实际废液总质量4 kg，实测乙醇比例0.625；其2.5 kg 组分不是总质量处理参考。未知1 kg 为明确去向缺口，不能作为假闭合排放平衡。

例 D 碳钢废物原始 Q=4：场内期初2 kg、在途期初1、处理商期初3；新产生6、发出5、接收4、完成2。部分期末为场内3、在途2、处理商5；合计10=期初6+新产生6-完成2。实际干式分选及冷剪切供应商 S=4 kg 已完成投入，向量(8,-4)；完成2 得0.5 次调用、(4,-2)，每 Q 为(1,-0.5)。产生或接收不调用供应商。剩余10 kg 另列0.25 U_a/kg 情景，合计2.5 U_a。随后最终状态仅发出场内3（不重复发出已接收物料），接收5（在途2+新发出3），完成10（处理商期初5+接收5）；各期末为0，累计完成12。该最终10 得另2.5 次调用、(20,-10)，每 Q 为(5,-2.5)；累计实际(24,-12)，每 Q 为(6,-3)。匹配的2.5 U_a 情景删除一次，不能叠加最终实际。分选钢和细屑数量或产率、下游熔炼及细屑去向仍需证据；保管完成不等于下游环境闭合。

例 E 原始 Q=4 的有限内部报告解释义务在合同日期 T 终止。实际事件1 使用 report_electricity6 MJ，供应商 S=3 MJ、向量(9,-3)，得(18,-6)；desktop 原生阶段 N0=1 Item(s)、已结算历史0.68、R=0.32、C=16 h、d=1 h，故 D=0.02 Item(s)、R_next0.30、C_next15 h、已结算历史0.70；供应商 S=2 Item(s)、向量(100,-20)，得(1,-0.2)。实际部分向量(19,-6.2)，每 Q(4.75,-1.55)。单独标识的待履行事件2 情景预计 report_electricity3 MJ 及 desktop D=0.01，向量(9.5,-3.1)，每 Q(2.375,-0.775)，单独保留。事件2 前，有证据的前瞻容量修订15→20 h 守恒 N0=1、已结算历史0.70 及 R=0.30。最终事件2 实际用电4 MJ、desktop0.015，资产记录 N0=1、R=0.30、C=20 h、d=1 h，故 D=0.015、R_next0.285、C_next19；电力得(12,-4)，desktop 得(0.75,-0.15)，最终事件2 为(12.75,-4.15)。其情景替换一次；实际合计(31.75,-10.35)，每 Q(7.9375,-2.5875)，T 时待履行量0。不使用新服务输出 Q、虚构购入支持次数或资产全寿命份额。

## 9. 校验规则

- `v_reference`: 要求全部有序限定信息、可比验收 Q>0、实际方法、几何、调节及质量证据和唯一输出参考；没有明确换算，不得以试样数或测试小时总量替代限定服务。不得凭标准标题或历史综述宣称标准符合性。

- `v_ledgers`: 核对原生、结转及已结算历史、所有分支前容量、库存或组分平衡、失败和空闲最终责任、三个废物区室期初期末、已完成投入处理参考及待结算与实际的一次性结算。未知物理去向、缺卡、身份、原始 Q 或供应商边界均保持明确阻断。

- `v_coverage`: 报告纳入与排除过程、数据缺口、不确定度及情景敏感性。卡是要求实际路径证据的条件性示例；结构检查不代表全类别、多影响、科学、翻译、法规或方法学批准。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 作为兼容边界的声明材料或产品研究的限定服务投入 |
| allowed_use | 仅使用已披露合同、性能、方法、质量及时长范围 |
| excluded_use | 未限定服务平均值、自动符合性、整机系统测试、避免失效信用或完整多影响主张 |
| required_metadata | 全部参考限定信息、原始 Q、原始库存或资产状态、供应商参考及有限义务 |
| required_quality_disclosure | 路径或身份缺口、不确定度、来源角色、未解决去向、情景及边界 |
| update_trigger | 合同、方法、配置或边界变化，实际完成替换情景，容量修订或新证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅身份、父类及邻类，完整 PDF426–429；无数量或 LCA 公式 |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般原则：PDF30、33 功能服务；38–40、44 边界或排除；64–66 分配或披露。精确守恒或义务算法为候选作者规则；不宣称完整 GHG 或多影响符合性 |
| nist-metal-mechanical-2012 | official_guidance | Slotwinski, Cooke and Moylan. NISTIR 7847 (March 2012), Mechanical Properties Testing for Metal Parts Made via Additive Manufacturing: A Review of the State of the Art of Mechanical Property Testing. https://nvlpubs.nist.gov/nistpubs/ir/2012/NIST.IR.7847.pdf | 历史块体金属方法背景：PDF1、3、5–15 范围、变形及失效限制。仅支持测试及试样背景区分，不支持非金属、当前标准、仪器寿命、默认配方或强度 |
